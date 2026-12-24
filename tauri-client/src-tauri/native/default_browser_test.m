// Exercise the production wrapper with fake AppKit objects, never the system's browser handlers.
#import <AppKit/AppKit.h>
#import <dispatch/dispatch.h>
#include <assert.h>
static NSURL *Own, *Other;
static NSMutableDictionary<NSString *,NSURL *> *Handlers;
static NSMutableArray<NSDictionary *> *Completions;
static NSInteger FakeReads, FakeRequests;
static BOOL Registered = YES;
@interface HydorFakeBundle : NSObject
+ (instancetype)mainBundle;
- (NSURL *)bundleURL;
- (id)objectForInfoDictionaryKey:(NSString *)key;
@end
@implementation HydorFakeBundle
+ (instancetype)mainBundle { static HydorFakeBundle *value; if (!value) value = [self new]; return value; }
- (NSURL *)bundleURL { return Own; }
- (id)objectForInfoDictionaryKey:(NSString *)key { (void)key; return Registered ? @[@{@"CFBundleURLSchemes":@[@"http",@"https"]}] : @"not a registration"; }
@end
@interface HydorFakeWorkspace : NSObject
+ (instancetype)sharedWorkspace;
- (NSURL *)URLForApplicationToOpenURL:(NSURL *)url;
- (void)setDefaultApplicationAtURL:(NSURL *)application toOpenURLsWithScheme:(NSString *)scheme completionHandler:(void (^)(NSError *))completion;
@end
@implementation HydorFakeWorkspace
+ (instancetype)sharedWorkspace { static HydorFakeWorkspace *value; if (!value) value = [self new]; return value; }
- (NSURL *)URLForApplicationToOpenURL:(NSURL *)url { FakeReads++; return Handlers[url.scheme]; }
- (void)setDefaultApplicationAtURL:(NSURL *)application toOpenURLsWithScheme:(NSString *)scheme completionHandler:(void (^)(NSError *))completion {
    FakeRequests++; [Completions addObject:@{@"application":application,@"scheme":scheme,@"reply":[completion copy]}];
}
@end
#define NSBundle HydorFakeBundle
#define NSWorkspace HydorFakeWorkspace
#include "default_browser.m"
#undef NSBundle
#undef NSWorkspace
static void reset(void) { assert(!atomic_load(&Pending)); Own=[NSURL fileURLWithPath:@"/tmp/hydor-generated/Current.app"];Other=[NSURL fileURLWithPath:@"/tmp/hydor-generated/Other.app"];Handlers=[@{@"http":Other,@"https":Other} mutableCopy];Completions=[NSMutableArray new];FakeReads=FakeRequests=0;Registered=YES;atomic_store(&Reads,0);atomic_store(&Requests,0); }
static void complete(NSError *error) { assert(Completions.count==1);NSDictionary *entry=Completions.firstObject;[Completions removeObjectAtIndex:0];if(!error)Handlers[entry[@"scheme"]]=entry[@"application"];void (^reply)(NSError *)=entry[@"reply"];reply(error); }
static void pump(BOOL (^done)(void)) { NSDate *until=[NSDate dateWithTimeIntervalSinceNow:2];while(!done() && until.timeIntervalSinceNow>0)[NSRunLoop.currentRunLoop runMode:NSDefaultRunLoopMode beforeDate:[NSDate dateWithTimeIntervalSinceNow:0.01]];assert(done()); }
typedef struct { int replies; bool ok; int32_t state; } Answer;
static void received(void *context,bool ok,int32_t state) { Answer *answer=context;answer->replies++;answer->ok=ok;answer->state=state; }
static void awaitAnswer(Answer *answer) { pump(^BOOL{return answer->replies==1;}); }
int main(void) { @autoreleasepool {
    reset();bool can=false;assert(hydor_default_browser_state(&can)==1 && can);assert(FakeReads==2 && hydor_default_browser_reads()==1);
    Registered=NO;Answer ignored={0};assert(!hydor_default_browser_make(&ignored,received));assert(ignored.replies==0 && FakeRequests==0);assert(hydor_default_browser_state(&can)==0 && !can);
    reset();Handlers[@"http"]=Own;Handlers[@"https"]=Own;Answer already={0};assert(hydor_default_browser_make(&already,received));assert(already.replies==1 && already.ok && already.state==2 && FakeRequests==0);
    reset();Answer success={0},duplicate={0};assert(hydor_default_browser_make(&success,received));assert(FakeRequests==1 && Completions.count==1 && [Completions.firstObject[@"scheme"] isEqual:@"https"]);assert(!hydor_default_browser_make(&duplicate,received));assert(duplicate.replies==0);
    complete(nil);pump(^BOOL{return Completions.count==1;});assert(FakeRequests==2 && [Completions.firstObject[@"scheme"] isEqual:@"http"]);complete(nil);awaitAnswer(&success);assert(success.ok && success.state==2 && !atomic_load(&Pending));assert(hydor_default_browser_requests()==2);
    reset();Answer denied={0};assert(hydor_default_browser_make(&denied,received));complete([NSError errorWithDomain:@"Generated denial" code:1 userInfo:nil]);awaitAnswer(&denied);assert(!denied.ok && denied.state==1 && FakeRequests==1 && Completions.count==0 && !atomic_load(&Pending));
    reset();Answer second={0};assert(hydor_default_browser_make(&second,received));complete(nil);pump(^BOOL{return Completions.count==1;});complete([NSError errorWithDomain:@"Generated cancellation" code:2 userInfo:nil]);awaitAnswer(&second);assert(!second.ok && second.state==1 && FakeRequests==2 && !atomic_load(&Pending));
    reset();Handlers[@"https"]=[NSURL fileURLWithPath:@"/tmp/hydor-generated/Archive/Current.app"];assert(hydor_default_browser_state(&can)==1 && can);
    puts("PASS production AppKit wrapper with generated handlers: exact bundle, registration, completed two-scheme choice, cancellation, rejection, one reply, duplicate refusal and no real OS calls.");
} return 0; }
