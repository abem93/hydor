// Load shared desktop-independent helpers only when the owned download feature is used.
import {createRequire} from 'node:module';
import type {RawProbe} from './grab-routes.ts';
import type {TransferOptions} from './owned-resource-transfer.ts';
type Request = TransferOptions['request'];
interface GrabHelpers {
  createProber(): {
    probe(request: Request, items: {id: number; url: string; picture: boolean}[], page: string): Promise<RawProbe[]>;
    recheck(request: Request, url: string, page: string): Promise<RawProbe>;
  };
  preview(request: Request, url: string, page: string): Promise<{type: string; data: string} | null>;
  refererFor(page: string, url: string): string;
  dispositionName(value: string): string;
}
const require_ = createRequire(import.meta.url);
let helpers: GrabHelpers | undefined;
export const ownedGrabHelpers = (): GrabHelpers => helpers ??= require_('../../desktop/grab.cjs') as GrabHelpers;
export const ownedGrabScanSource = (most?: number): string => (require_('../../desktop/grab-page.cjs') as {scanSource(most?: number): string}).scanSource(most);
