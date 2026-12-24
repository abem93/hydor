// Public AppKit default handlers. Only an explicit native make request changes a preference.
#import <AppKit/AppKit.h>
#import <dispatch/dispatch.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdatomic.h>
static _Atomic(uint64_t) Reads = 0, Requests = 0;
static _Atomic(bool) Pending = false;
uint64_t hydor_default_browser_reads(void) { return atomic_load(&Reads); }
uint64_t hydor_default_browser_requests(void) { return atomic_load(&Requests); }
static bool eligible(void) {
    if (![NSThread isMainThread] || ![NSBundle.mainBundle.bundleURL.pathExtension.lowercaseString isEqualToString:@"app"]) return false;
    bool http = false, https = false;
    id types = [NSBundle.mainBundle objectForInfoDictionaryKey:@"CFBundleURLTypes"];
    if (![types isKindOfClass:NSArray.class]) return false;
    for (id type in types) {
        if (![type isKindOfClass:NSDictionary.class]) continue;
        id schemes = type[@"CFBundleURLSchemes"];
        if (![schemes isKindOfClass:NSArray.class]) continue;
        http |= [schemes containsObject:@"http"];
        https |= [schemes containsObject:@"https"];
    }
    return http && https;
}
// 0 unknown, 1 another browser, 2 this exact app bundle handles both schemes.
int32_t hydor_default_browser_state(bool *can) {
    bool available = eligible();
    if (can) *can = available;
    if (!available) return 0;
    atomic_fetch_add(&Reads, 1);
    @autoreleasepool {
        NSURL *ours = NSBundle.mainBundle.bundleURL.URLByResolvingSymlinksInPath;
        NSURL *http = [NSWorkspace.sharedWorkspace URLForApplicationToOpenURL:[NSURL URLWithString:@"http://example.invalid/"]];
        NSURL *https = [NSWorkspace.sharedWorkspace URLForApplicationToOpenURL:[NSURL URLWithString:@"https://example.invalid/"]];
        if (!http || !https) return 0;
        return [http.URLByResolvingSymlinksInPath isEqual:ours] && [https.URLByResolvingSymlinksInPath isEqual:ours] ? 2 : 1;
    }
}
typedef void (*HydorDefaultReply)(void *context, bool ok, int32_t state);
// A false return does not retain context or call reply. A true return calls reply exactly once.
bool hydor_default_browser_make(void *context, HydorDefaultReply reply) {
    if (!context || !reply || !eligible()) return false;
    if (hydor_default_browser_state(NULL) == 2) { reply(context, true, 2); return true; }
    if (atomic_exchange(&Pending, true)) return false;
    NSURL *application = NSBundle.mainBundle.bundleURL;
    void (^finish)(bool) = ^(bool ok) {
        atomic_store(&Pending, false);
        reply(context, ok, hydor_default_browser_state(NULL));
    };
    atomic_fetch_add(&Requests, 1);
    [NSWorkspace.sharedWorkspace setDefaultApplicationAtURL:application toOpenURLsWithScheme:@"https" completionHandler:^(NSError *error) {
        dispatch_async(dispatch_get_main_queue(), ^{
            if (error) { finish(false); return; }
            atomic_fetch_add(&Requests, 1);
            [NSWorkspace.sharedWorkspace setDefaultApplicationAtURL:application toOpenURLsWithScheme:@"http" completionHandler:^(NSError *secondError) {
                dispatch_async(dispatch_get_main_queue(), ^{ finish(secondError == nil); });
            }];
        });
    }];
    return true;
}
