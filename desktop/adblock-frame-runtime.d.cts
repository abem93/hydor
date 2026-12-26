import type {CosmeticResult} from './adblock-cosmetics.cjs' with {'resolution-mode': 'import'};
export interface FrameFeatures {classes: string[]; ids: string[]; hrefs: string[]}
export interface FrameRuntimeOptions {
  first: {extended?: CosmeticResult['extended']; observe?: boolean};
  selectors: {querySelectorAll(root: Element, ast: unknown): Iterable<Element>; handlePseudoDirective(element: Element, directive: unknown): void} | null;
  insertCSS(text: string): void;
  /** Private host transport bounds; omitted for the existing desktop IPC. */
  featureBatch?: {items: number; characters: number; stringCharacters: number};
  features(values: FrameFeatures): Promise<{styles?: string; extended?: CosmeticResult['extended']} | null>;
}
export function startFrameRuntime(options: FrameRuntimeOptions): {stop(): void};
