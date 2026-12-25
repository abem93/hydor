export interface AdblockList {id: string; urls: string[]}
export interface ListStamp {id?: string; hash: string; fetchedAt: number; expires: number}
export function createListStore(options: {
  dir: string;
  fetch?: typeof globalThis.fetch;
  now?: () => number;
  log?: (...values: unknown[]) => void;
}): {
  info(id: string): ListStamp | null;
  due(id: string): boolean;
  textFile(id: string): string;
  sync(lists: AdblockList[], options?: {force?: boolean}): Promise<{fetched: string[]; unchanged: string[]; failed: string[]}>;
  prune(ids: string[]): void;
  resources: {
    file: string;
    info(): ListStamp | null;
    due(): boolean;
    refresh(): Promise<'fetched' | 'unchanged' | 'failed'>;
  };
};
export const RESOURCES_URL: string;
