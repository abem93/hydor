import type {AdblockStats, BlockedKind} from '../shared/browser.ts';
export interface StatsBlock {kind: BlockedKind; host: string; site: string; type: string; private?: boolean}
export function createStats(options: {file: string; log?: (...values: unknown[]) => void; now?: () => number; timers?: boolean}): {
 record(block: StatsBlock): void; summary(lists?: AdblockStats['lists']): AdblockStats; siteTotal(site: string): number; reset(): void; forgetSites(): void; flush(): void;
};
