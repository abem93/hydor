export interface AdblockBuildInput {
  lists: {id: string; file: string; trusted: boolean; privacy: boolean}[];
  resources: string | null;
  env: [string, boolean][];
  config: Record<string, boolean>;
}
export interface AdblockBuildResult {
  bytes: Uint8Array;
  rules: number;
  trackerIds: number[];
  trackerHosts: string[];
  ms: number;
}
export const workerSource: string;
export const ENV: [string, boolean][];
export const CONFIG: Record<string, boolean>;
