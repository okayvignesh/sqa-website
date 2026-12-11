/* Types for stage.js, the player. */
export type Voice = {
  /** Resolves when the text has been spoken. */
  speak(text: string): Promise<unknown>;
  stop(): void;
  pause?(): void;
  resume?(): void;
};
export type StageOptions = {
  /** The AI assistant named in assistant windows. */
  client?: string;
  /** false: do not restart from the beginning the first time the stage scrolls into view. */
  autoplay?: boolean;
  /** Milliseconds to rest on the last frame before looping. */
  hold?: number;
  /** Called at the end of a scene. Return true when another scene is being loaded. */
  onEnd?: (stage: Stage) => boolean | void;
  onLoad?: (id: string, stage: Stage) => void;
};
export declare class Stage {
  constructor(root: HTMLElement, opt?: StageOptions);
  readonly root: HTMLElement;
  id?: string;
  client: string;
  seen: boolean;
  playing: boolean;
  t: number;
  total: number;
  load(id: string, o?: { t?: number; play?: boolean }): void;
  setClient(client: string): void;
  goto(beat: number): void;
  play(on: boolean): void;
  narrate(on: boolean): void;
  render(): void;
  destroy(): void;
  static setVoice(voice: Voice | null): void;
  static all: Set<Stage>;
}
export default Stage;

/** The timing hooks found inside one drawn screen (data-at, data-type, data-add, data-cur, data-w). */
export type BeatIndex = { el: HTMLElement; [key: string]: unknown };
/** Collect the timing hooks inside an element. Call again after its HTML changes. */
export declare function indexBeat(el: HTMLElement): BeatIndex;
/** Draw the screen as it is at moment u, from 0 (start) to 1 (end). */
export declare function applyBeat(beat: BeatIndex, u: number): void;
