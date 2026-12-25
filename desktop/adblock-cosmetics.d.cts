import type {CosmeticFilter, FiltersEngine} from '@ghostery/adblocker' with {'resolution-mode': 'import'};
export type CosmeticInput = Parameters<FiltersEngine['matchCosmeticFilters']>[0] & {getBaseRules?: boolean};
export type CosmeticResult = ReturnType<FiltersEngine['injectCosmeticFilters']> & {active: boolean};
export function scriptOf(engine: FiltersEngine, filter: CosmeticFilter): string | undefined;
export function cosmeticsFor(engine: FiltersEngine, input: CosmeticInput): CosmeticResult;
