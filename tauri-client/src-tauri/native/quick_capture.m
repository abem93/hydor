// Public macOS APIs, in the host process so recording permission belongs to
// Hydor. No private SPI, script execution, files, network, microphone or
// persistent recording.
#import <AppKit/AppKit.h>
#import <CoreGraphics/CoreGraphics.h>
#import <ScreenCaptureKit/ScreenCaptureKit.h>
#import <dlfcn.h>
#include <math.h>
#include <stdatomic.h>
#include <stdint.h>
typedef void (*HydorCaptureReply)(uint64_t, const uint8_t *, size_t);
static _Atomic(bool) SystemCaptureDisabled = false;
static _Atomic(uint64_t) SystemCaptureRequests = 0;
void hydor_capture_disable_os(void) {
  atomic_store(&SystemCaptureDisabled, true);
}
uint64_t hydor_capture_os_requests(void) {
  return atomic_load(&SystemCaptureRequests);
}
static const NSUInteger ReplyLimit = 24 * 1024 * 1024;
static NSLock *JobsLock;
static NSMutableDictionary<NSNumber *, id> *Jobs;
static void initialize_jobs(void) {
  static dispatch_once_t once;
  dispatch_once(&once, ^{
    JobsLock = [NSLock new];
    Jobs = [NSMutableDictionary new];
  });
}
static NSDictionary *failure(NSString *code) {
  return @{@"error" : code, @"choices" : @[]};
}
static NSString *short_text(NSString *value) {
  if (![value isKindOfClass:NSString.class])
    return @"";
  if (value.length > 160) {
    NSUInteger end = 160;
    unichar last = [value characterAtIndex:end - 1];
    if (last >= 0xD800 && last <= 0xDBFF)
      end--;
    value = [value substringToIndex:end];
  }
  return [[value
      componentsSeparatedByCharactersInSet:NSCharacterSet.controlCharacterSet]
      componentsJoinedByString:@" "];
}
static BOOL dimensions(double width, double height) {
  return isfinite(width) && isfinite(height) && width >= 1 && height >= 1 &&
         width <= 32768 && height <= 32768;
}
static CGSize fitted(double width, double height, NSUInteger limit) {
  double scale = fmin(1.0, (double)limit / fmax(width, height));
  return CGSizeMake(fmax(1, floor(width * scale)),
                    fmax(1, floor(height * scale)));
}
static NSDictionary *png_image(CGImageRef image, NSUInteger limit) {
  if (!image)
    return nil;
  size_t width = CGImageGetWidth(image), height = CGImageGetHeight(image);
  if (!dimensions(width, height) || (double)width * height > 64000000)
    return nil;
  CGSize size = fitted(width, height, limit);
  size_t w = (size_t)size.width, h = (size_t)size.height;
  CGColorSpaceRef color = CGColorSpaceCreateDeviceRGB();
  CGContextRef context = CGBitmapContextCreate(NULL, w, h, 8, w * 4, color,
                                               kCGImageAlphaPremultipliedLast |
                                                   kCGBitmapByteOrder32Big);
  CGColorSpaceRelease(color);
  if (!context)
    return nil;
  CGContextSetInterpolationQuality(context, kCGInterpolationHigh);
  CGContextDrawImage(context, CGRectMake(0, 0, w, h), image);
  CGImageRef scaled = CGBitmapContextCreateImage(context);
  CGContextRelease(context);
  if (!scaled)
    return nil;
  NSBitmapImageRep *rep = [[NSBitmapImageRep alloc] initWithCGImage:scaled];
  CGImageRelease(scaled);
  NSData *data = [rep representationUsingType:NSBitmapImageFileTypePNG
                                   properties:@{}];
  if (!data || data.length > 16 * 1024 * 1024)
    return nil;
  return @{
    @"data" : [data base64EncodedStringWithOptions:0],
    @"width" : @(w),
    @"height" : @(h)
  };
}
static NSString *display_uuid(uint32_t identifier) {
  CFUUIDRef value = CGDisplayCreateUUIDFromDisplayID(identifier);
  if (!value)
    return @"";
  CFStringRef text = CFUUIDCreateString(NULL, value);
  CFRelease(value);
  return CFBridgingRelease(text);
}
@interface HydorCaptureJob : NSObject
@property uint64_t identifier;
@property HydorCaptureReply reply;
@property(strong) NSLock *lock;
@property BOOL cancelled;
@property BOOL answered;
@property(strong) NSDictionary *request;
@property(strong) NSMutableArray *choices;
@property NSUInteger next;
- (BOOL)alive;
- (void)answer:(NSDictionary *)value final:(BOOL)final;
- (void)cancel;
@end
@implementation HydorCaptureJob
- (instancetype)init {
  self = [super init];
  if (self) {
    _lock = [NSLock new];
    _choices = [NSMutableArray new];
  }
  return self;
}
- (BOOL)alive {
  [self.lock lock];
  BOOL value = !self.cancelled && !atomic_load(&SystemCaptureDisabled);
  [self.lock unlock];
  return value;
}
- (void)answer:(NSDictionary *)value final:(BOOL)final {
  [self.lock lock];
  HydorCaptureReply callback = self.answered ? NULL : self.reply;
  self.answered = YES;
  self.reply = NULL;
  [self.lock unlock];
  if (callback) {
    NSData *data = [NSJSONSerialization dataWithJSONObject:value
                                                   options:0
                                                     error:NULL];
    if (!data || data.length > ReplyLimit)
      data = [NSJSONSerialization dataWithJSONObject:failure(@"failed")
                                             options:0
                                               error:NULL];
    callback(self.identifier, data.bytes, data.length);
  }
  // A cancelled operation keeps its bounded slot until the underlying OS
  // callback returns.
  if (final) {
    [JobsLock lock];
    if (Jobs[@(self.identifier)] == self)
      [Jobs removeObjectForKey:@(self.identifier)];
    [JobsLock unlock];
  }
}
- (void)cancel {
  [self.lock lock];
  self.cancelled = YES;
  [self.lock unlock];
  [self answer:failure(@"failed") final:NO];
}
@end
static NSArray<NSDictionary *> *legacy_sources(uint32_t exclude) {
  NSMutableArray *sources = [NSMutableArray new];
  uint32_t displays[16], count = 0;
  double maximumScale = 1;
  if (CGGetActiveDisplayList(16, displays, &count) == kCGErrorSuccess) {
    for (uint32_t i = 0; i < count && sources.count < 12; i++) {
      uint32_t key = displays[i];
      double w = CGDisplayPixelsWide(key), h = CGDisplayPixelsHigh(key);
      CGRect bounds = CGDisplayBounds(key);
      if (bounds.size.width > 0) {
        double scale = w / bounds.size.width;
        if (!isfinite(scale) || scale > 4)
          return @[];
        maximumScale = fmax(maximumScale, scale);
      }
      if (!dimensions(w, h) || w * h > 64000000)
        continue;
      [sources addObject:@{
        @"kind" : @"screen",
        @"key" : @(key),
        @"uuid" : display_uuid(key),
        @"name" : [NSString stringWithFormat:@"Screen %u", i + 1],
        @"width" : @(w),
        @"height" : @(h)
      }];
    }
  }
  NSArray *windows = CFBridgingRelease(CGWindowListCopyWindowInfo(
      kCGWindowListOptionOnScreenOnly | kCGWindowListExcludeDesktopElements,
      kCGNullWindowID));
  for (NSDictionary *window in windows) {
    if (sources.count >= 12)
      break;
    uint32_t key = [window[(id)kCGWindowNumber] unsignedIntValue];
    NSString *title = window[(id)kCGWindowName];
    CGRect frame = CGRectZero;
    NSDictionary *bounds = window[(id)kCGWindowBounds];
    if (![bounds isKindOfClass:NSDictionary.class] ||
        !CGRectMakeWithDictionaryRepresentation(
            (__bridge CFDictionaryRef)bounds, &frame))
      continue;
    if (!key || [window[(id)kCGWindowOwnerPID] intValue] <= 0 ||
        key == exclude || [window[(id)kCGWindowLayer] integerValue] != 0 ||
        !title.length || !dimensions(frame.size.width, frame.size.height) ||
        frame.size.width * frame.size.height * maximumScale * maximumScale >
            64000000)
      continue;
    [sources addObject:@{
      @"kind" : @"window",
      @"key" : @(key),
      @"pid" : window[(id)kCGWindowOwnerPID] ?: @0,
      @"title" : short_text(title),
      @"name" : short_text(title),
      @"width" : @(frame.size.width),
      @"height" : @(frame.size.height)
    }];
  }
  return sources;
}
static BOOL same_source(NSDictionary *a, NSDictionary *b) {
  if (![a[@"kind"] isEqual:b[@"kind"]] || ![a[@"key"] isEqual:b[@"key"]])
    return NO;
  if ([a[@"kind"] isEqual:@"screen"])
    return [a[@"uuid"] length] && [a[@"uuid"] isEqual:b[@"uuid"]];
  return [a[@"pid"] isEqual:b[@"pid"]] && [a[@"title"] isEqual:b[@"title"]];
}
static CGImageRef legacy_image(NSDictionary *source) {
  // These public APIs are used only before macOS 14. Newer SDKs no longer
  // declare them callable.
  if (@available(macOS 14.0, *))
    return NULL;
  uint32_t key = [source[@"key"] unsignedIntValue];
  if ([source[@"kind"] isEqual:@"screen"]) {
    typedef CGImageRef (*DisplayImage)(uint32_t);
    DisplayImage capture =
        (DisplayImage)dlsym(RTLD_DEFAULT, "CGDisplayCreateImage");
    return capture ? capture(key) : NULL;
  }
  typedef CGImageRef (*WindowImage)(CGRect, CGWindowListOption, CGWindowID,
                                    CGWindowImageOption);
  WindowImage capture =
      (WindowImage)dlsym(RTLD_DEFAULT, "CGWindowListCreateImage");
  return capture ? capture(CGRectNull, kCGWindowListOptionIncludingWindow, key,
                           kCGWindowImageBoundsIgnoreFraming)
                 : NULL;
}
static void legacy_run(HydorCaptureJob *job) {
  NSArray *sources = legacy_sources([job.request[@"exclude"] unsignedIntValue]);
  BOOL list = [job.request[@"op"] isEqual:@"list"];
  NSDictionary *wanted = job.request[@"source"];
  for (NSDictionary *source in sources) {
    if (![job alive]) {
      [job answer:failure(@"failed") final:YES];
      return;
    }
    if (!list && !same_source(source, wanted))
      continue;
    CGImageRef image = legacy_image(source);
    NSDictionary *png = png_image(image, list ? 320 : 2000);
    if (image)
      CGImageRelease(image);
    if (!list) {
      if (!png) {
        [job answer:failure(@"failed") final:YES];
        return;
      }
      NSMutableDictionary *answer = [png mutableCopy];
      answer[@"name"] =
          [NSString stringWithFormat:@"Screenshot of %@.png", source[@"name"]];
      [job answer:answer final:YES];
      return;
    }
    if (png)
      [job.choices addObject:@{
        @"source" : source,
        @"name" : source[@"name"],
        @"kind" : source[@"kind"],
        @"thumb" :
            [@"data:image/png;base64," stringByAppendingString:png[@"data"]]
      }];
  }
  [job answer:list ? @{@"choices" : job.choices} : failure(@"gone") final:YES];
}
API_AVAILABLE(macos(14.0))
static NSArray<NSDictionary *> *modern_sources(SCShareableContent *content,
                                               uint32_t exclude) {
  NSMutableArray *sources = [NSMutableArray new];
  NSUInteger ordinal = 0;
  for (SCDisplay *display in content.displays) {
    if (sources.count >= 12)
      break;
    ordinal++;
    if (!dimensions(display.width, display.height))
      continue;
    [sources addObject:@{
      @"kind" : @"screen",
      @"key" : @(display.displayID),
      @"uuid" : display_uuid(display.displayID),
      @"name" :
          [NSString stringWithFormat:@"Screen %lu", (unsigned long)ordinal],
      @"width" : @(display.width),
      @"height" : @(display.height)
    }];
  }
  for (SCWindow *window in content.windows) {
    if (sources.count >= 12)
      break;
    NSString *title = window.title;
    if (window.windowID == exclude || window.owningApplication.processID <= 0 ||
        !window.isOnScreen || window.windowLayer != 0 || !title.length ||
        !dimensions(window.frame.size.width, window.frame.size.height))
      continue;
    [sources addObject:@{
      @"kind" : @"window",
      @"key" : @(window.windowID),
      @"pid" : @(window.owningApplication.processID),
      @"title" : short_text(title),
      @"name" : short_text(title),
      @"width" : @(window.frame.size.width),
      @"height" : @(window.frame.size.height)
    }];
  }
  return sources;
}
API_AVAILABLE(macos(14.0))
static void modern_next(HydorCaptureJob *job, SCShareableContent *content,
                        NSArray<NSDictionary *> *sources) {
  if (![job alive]) {
    [job answer:failure(@"failed") final:YES];
    return;
  }
  BOOL list = [job.request[@"op"] isEqual:@"list"];
  NSDictionary *wanted = job.request[@"source"];
  NSDictionary *source = nil;
  while (job.next < sources.count) {
    NSDictionary *next = sources[job.next++];
    if (list || same_source(next, wanted)) {
      source = next;
      break;
    }
  }
  if (!source) {
    [job answer:list ? @{@"choices" : job.choices} : failure(@"gone")
          final:YES];
    return;
  }
  SCContentFilter *filter = nil;
  uint32_t key = [source[@"key"] unsignedIntValue];
  if ([source[@"kind"] isEqual:@"screen"]) {
    SCDisplay *display = nil;
    for (SCDisplay *value in content.displays)
      if (value.displayID == key) {
        display = value;
        break;
      }
    NSMutableArray *excluded = [NSMutableArray new];
    for (SCWindow *w in content.windows)
      if (w.windowID == [job.request[@"exclude"] unsignedIntValue])
        [excluded addObject:w];
    if (display)
      filter = [[SCContentFilter alloc] initWithDisplay:display
                                       excludingWindows:excluded];
  } else {
    for (SCWindow *window in content.windows)
      if (window.windowID == key) {
        filter =
            [[SCContentFilter alloc] initWithDesktopIndependentWindow:window];
        break;
      }
  }
  if (!filter) {
    [job answer:failure(@"gone") final:YES];
    return;
  }
  SCStreamConfiguration *config = [SCStreamConfiguration new];
  double scale = filter.pointPixelScale;
  if (!isfinite(scale) || scale < 1 || scale > 4)
    scale = 1;
  CGSize size =
      fitted([source[@"width"] doubleValue] * scale,
             [source[@"height"] doubleValue] * scale, list ? 320 : 2000);
  config.width = (size_t)size.width;
  config.height = (size_t)size.height;
  config.scalesToFit = YES;
  config.showsCursor = NO;
  config.ignoreShadowsDisplay = YES;
  config.ignoreShadowsSingleWindow = YES;
  [SCScreenshotManager
      captureImageWithFilter:filter
               configuration:config
           completionHandler:^(CGImageRef image, NSError *error) {
             @autoreleasepool {
               if (![job alive]) {
                 [job answer:failure(@"failed") final:YES];
                 return;
               }
               NSDictionary *png =
                   error ? nil : png_image(image, list ? 320 : 2000);
               if (!list) {
                 if (!png) {
                   [job answer:failure(@"failed") final:YES];
                   return;
                 }
                 NSMutableDictionary *answer = [png mutableCopy];
                 answer[@"name"] = [NSString
                     stringWithFormat:@"Screenshot of %@.png", source[@"name"]];
                 [job answer:answer final:YES];
                 return;
               }
               if (png)
                 [job.choices addObject:@{
                   @"source" : source,
                   @"name" : source[@"name"],
                   @"kind" : source[@"kind"],
                   @"thumb" : [@"data:image/png;base64,"
                       stringByAppendingString:png[@"data"]]
                 }];
               modern_next(job, content, sources);
             }
           }];
}
void hydor_capture_start(uint64_t identifier, const uint8_t *bytes,
                         size_t length, HydorCaptureReply callback) {
  @autoreleasepool {
    if (atomic_load(&SystemCaptureDisabled)) {
      if (callback) {
        NSData *data =
            [NSJSONSerialization dataWithJSONObject:failure(@"failed")
                                            options:0
                                              error:NULL];
        callback(identifier, data.bytes, data.length);
      }
      return;
    }
    initialize_jobs();
    if (!identifier || !callback || !bytes || length > 8192) {
      if (callback) {
        NSData *data =
            [NSJSONSerialization dataWithJSONObject:failure(@"failed")
                                            options:0
                                              error:NULL];
        callback(identifier, data.bytes, data.length);
      }
      return;
    }
    NSData *data = [NSData dataWithBytes:bytes length:length];
    id request = [NSJSONSerialization JSONObjectWithData:data
                                                 options:0
                                                   error:NULL];
    if (![request isKindOfClass:NSDictionary.class] ||
        ![@[ @"list", @"capture" ] containsObject:request[@"op"]] ||
        ![request[@"exclude"] isKindOfClass:NSNumber.class] ||
        ([request[@"op"] isEqual:@"capture"] &&
         ![request[@"source"] isKindOfClass:NSDictionary.class])) {
      NSData *error = [NSJSONSerialization dataWithJSONObject:failure(@"failed")
                                                      options:0
                                                        error:NULL];
      callback(identifier, error.bytes, error.length);
      return;
    }
    HydorCaptureJob *job = [HydorCaptureJob new];
    job.identifier = identifier;
    job.reply = callback;
    job.request = request;
    [JobsLock lock];
    BOOL full = Jobs.count >= 2 || Jobs[@(identifier)] != nil;
    if (!full)
      Jobs[@(identifier)] = job;
    [JobsLock unlock];
    if (full) {
      [job answer:failure(@"failed") final:NO];
      return;
    }
    dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{
      @autoreleasepool {
        if (![job alive]) {
          [job answer:failure(@"failed") final:YES];
          return;
        }
        atomic_fetch_add(&SystemCaptureRequests, 1);
        BOOL allowed = CGPreflightScreenCaptureAccess();
        if (!allowed && [job.request[@"op"] isEqual:@"list"])
          allowed = CGRequestScreenCaptureAccess();
        if (!allowed) {
          [job answer:failure(@"permission") final:YES];
          return;
        }
        if (![job alive]) {
          [job answer:failure(@"failed") final:YES];
          return;
        }
        if (@available(macOS 14.0, *)) {
          [SCShareableContent
              getShareableContentExcludingDesktopWindows:YES
                                     onScreenWindowsOnly:YES
                                       completionHandler:^(
                                           SCShareableContent *content,
                                           NSError *error) {
                                         @autoreleasepool {
                                           if (!content || error) {
                                             [job
                                                 answer:
                                                     failure(
                                                         CGPreflightScreenCaptureAccess()
                                                             ? @"failed"
                                                             : @"permission")
                                                  final:YES];
                                             return;
                                           }
                                           modern_next(
                                               job, content,
                                               modern_sources(
                                                   content,
                                                   [job.request[@"exclude"]
                                                       unsignedIntValue]));
                                         }
                                       }];
        } else
          legacy_run(job);
      }
    });
  }
}
void hydor_capture_cancel(uint64_t identifier) {
  @autoreleasepool {
    initialize_jobs();
    [JobsLock lock];
    HydorCaptureJob *job = Jobs[@(identifier)];
    [JobsLock unlock];
    [job cancel];
  }
}
// Generated bitmap only: this entry point never queries permissions, displays
// or windows.
void hydor_capture_bitmap_test(uint64_t identifier,
                               HydorCaptureReply callback) {
  @autoreleasepool {
    CGColorSpaceRef color = CGColorSpaceCreateDeviceRGB();
    CGContextRef context = CGBitmapContextCreate(
        NULL, 32, 16, 8, 32 * 4, color, kCGImageAlphaPremultipliedLast);
    CGColorSpaceRelease(color);
    CGContextSetRGBFillColor(context, 0.2, 0.4, 0.8, 1);
    CGContextFillRect(context, CGRectMake(0, 0, 32, 16));
    CGImageRef image = CGBitmapContextCreateImage(context);
    CGContextRelease(context);
    NSDictionary *png = png_image(image, 2000);
    CGImageRelease(image);
    NSData *data =
        [NSJSONSerialization dataWithJSONObject:png ?: failure(@"failed")
                                        options:0
                                          error:NULL];
    callback(identifier, data.bytes, data.length);
  }
}
