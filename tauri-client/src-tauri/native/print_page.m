// Public PDFKit/AppKit printing. Scratch validates PDF bytes without creating a print operation.
#import <AppKit/AppKit.h>
#import <PDFKit/PDFKit.h>
#include <stdint.h>
#include <stdatomic.h>
static _Atomic(uint64_t) PrintRequests = 0;
uint64_t hydor_print_os_requests(void) { return atomic_load(&PrintRequests); }
// 2: scratch validation, 1: printed, 0: cancelled, negative: rejected/error.
int32_t hydor_print_pdf(const uint8_t *bytes, size_t length, const uint8_t *title, size_t titleLength, bool fixture) {
    if (![NSThread isMainThread] || !bytes || length < 8 || length > 32 * 1024 * 1024 || titleLength > 2048 || (titleLength && !title)) return -1;
    @autoreleasepool {
        @try {
            NSData *data = [NSData dataWithBytes:bytes length:length];
            PDFDocument *document = [[PDFDocument alloc] initWithData:data];
            if (!document || document.isLocked || document.pageCount < 1 || document.pageCount > 10000) return -1;
            if (fixture) return 2;
            atomic_fetch_add(&PrintRequests, 1);
            NSPrintInfo *info = [NSPrintInfo.sharedPrintInfo copy];
            NSPrintOperation *operation = [document printOperationForPrintInfo:info scalingMode:kPDFPrintPageScaleToFit autoRotate:YES];
            if (!operation) return -2;
            operation.showsPrintPanel = YES;
            operation.showsProgressPanel = YES;
            operation.jobTitle = [[NSString alloc] initWithBytes:title length:titleLength encoding:NSUTF8StringEncoding] ?: @"Page";
            return [operation runOperation] ? 1 : 0;
        } @catch (NSException *exception) { (void)exception; return -2; }
    }
}
