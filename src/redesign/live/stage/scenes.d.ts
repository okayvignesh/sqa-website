/* Types for scenes.js, the scripts the stage plays. */
export type SceneGroup = 'flagship' | 'mcp' | 'platform' | 'leaders';
export type SceneBeat = { k: string; label: string; d?: number; cap?: string; [key: string]: unknown };
export type Scene = {
  /** Position in the demo list, 1 to 21. The short technology clips have none. */
  n?: number;
  title: string;
  group: SceneGroup;
  /** The demo company the scene is set in. */
  co: string;
  tech?: string[];
  color: string;
  sum: string;
  /** The prompt typed in the scene, when it starts from one. */
  prompt?: string;
  beats: SceneBeat[];
};
export declare const SCENES: Record<string, Scene>;
/** The 21 demos, in the order they are listed. */
export declare const SCENE_ORDER: string[];
export declare const SCENE_GROUPS: Record<SceneGroup, string>;
/** Technology key -> [label, colour, the words used in the headline]. Each has a clip named `t_<key>`. */
export declare const TECH: Record<string, [label: string, color: string, words: string]>;
