/** Only project-relative filenames on the wire. Opening a file goes through the normal file permission checks. */
export type GameAsset = 'Image' | 'Model' | 'Audio' | 'Video' | 'Shader' | 'Scene' | 'Map' | 'Animation' | 'Replay' | 'Build';
export interface GameProject {
  engines: { name: string; file: string; version?: string }[];
  assets: { file: string; kind: GameAsset }[];
  partial: boolean;
  canEdit: boolean;
  hasDesign: boolean;
}
export const STARTERS = { phaser: 'phaser-game.html', three: 'three-game.html' } as const;
export type Starter = keyof typeof STARTERS;
export interface GameObjectInfo {
  name: string;
  properties: Record<string, number | string>;
}
export interface GameParameter {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
}
export interface GameState {
  frame: number;
  fps: number;
  paused: boolean;
  objects: GameObjectInfo[];
  params: GameParameter[];
  recordingActive: boolean;
  recording?: unknown;
  error?: string;
  capture?: string;
}
