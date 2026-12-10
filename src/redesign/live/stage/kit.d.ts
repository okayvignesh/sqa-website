/* Types for kit.js, the builders that draw the screens of a scene as HTML strings. */
export type Step = string[];

export declare function esc(s: unknown): string;
export declare function fmt(s: unknown): string;
/** An inline SVG icon from the kit's own set (the same icons the scenes use). */
export declare function ic(name: string, cls?: string): string;
export declare function chip(value: string, cls?: string): string;
export declare function stepCard(step: Step, o?: { n?: number; cls?: string; [key: string]: unknown }): string;
export declare function stepHead(count: number, o?: { btns?: string[]; [key: string]: unknown }): string;
export declare function sqWin(
  o: { noside?: boolean; project?: string; crumb?: string; title?: string; pill?: string; cls?: string; [key: string]: unknown },
  body: string,
): string;
export declare function buildBeat(beat: unknown, ctx: { client: string }): string;
export declare function blocks(list: unknown[], T: unknown): string;
export declare const TECHNAME: Record<string, string>;
export declare const KIT: {
  esc: typeof esc; fmt: typeof fmt; ic: typeof ic; chip: typeof chip; buildBeat: typeof buildBeat;
  sqWin: typeof sqWin; blocks: typeof blocks; stepCard: typeof stepCard; stepHead: typeof stepHead;
  TECHNAME: typeof TECHNAME; [key: string]: unknown;
};
