'use client';

/**
 * <Stage scene="idea" /> plays one scene from stage/scenes.js.
 *
 * Nothing here is recorded video. The player draws SimplifyQA screens and the
 * application under test as HTML and drives them from one clock, so a visitor
 * can pause, replay, open any chapter and, where the browser has a voice,
 * have the captions read aloud.
 *
 * The player is plain JavaScript (stage/stage.js). This wrapper mounts it,
 * loads a new scene when the `scene` prop changes, and releases it on unmount.
 */

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { IBM_Plex_Mono } from 'next/font/google';
import StageEngine from './stage/stage';
import { SCENES } from './stage/scenes';
import { esc } from './stage/kit';
import { browserVoice } from './stage/voice';
import { cn } from '../../design';
import './stage/stage.css';

// The green screen and its status line are set in IBM Plex Mono.
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

/** Add to any element that shows stills built with the scene kit (class `lv-kit`). */
export const stageFontClass = plexMono.variable;

export type StageHandle = {
  /** Play the current scene again from the start. */
  restart: () => void;
  /** Load a scene by id and play it from the start. */
  play: (id: string) => void;
  /** How far the scene has played, from 0 to 1. */
  progress: () => number;
};

type Props = {
  /** A key of SCENES. */
  scene: string;
  /** The AI assistant named in assistant windows. */
  client?: string;
  /** Milliseconds to rest on the last frame before looping. */
  hold?: number;
  /** Called at the end of a scene. Return true when you change `scene` in response. */
  onEnd?: () => boolean | void;
  /** Called after a scene is loaded. */
  onLoad?: (id: string) => void;
  className?: string;
};

let voiceReady = false;
function ensureVoice() {
  if (voiceReady) return;
  voiceReady = true;
  const voice = browserVoice();
  if (voice) StageEngine.setVoice(voice);
}

// What the server sends, and what shows until the player starts: the same shell
// at the same height, so the page does not jump, with the scene's summary as text.
function shell(id: string) {
  const sc = SCENES[id];
  return (
    '<div class="st-top" style="min-height:59px"></div><div class="st-view"></div>' +
    `<div class="st-cap"><span>${sc ? esc(sc.sum || sc.title) : ''}</span></div>`
  );
}

const Stage = forwardRef<StageHandle, Props>(function Stage(
  { scene, client = 'Claude', hold, onEnd, onLoad, className },
  ref,
) {
  const el = useRef<HTMLDivElement>(null);
  const engine = useRef<StageEngine | null>(null);
  const latest = useRef({ scene, client, onEnd, onLoad });
  latest.current = { scene, client, onEnd, onLoad };
  const firstLoad = useRef(true);
  // The player draws inside this element, so React must never write to it again after the first
  // paint. React rewrites innerHTML whenever it is handed a new { __html } object, even one holding
  // the same text, so the very same object is passed on every render.
  const [initial] = useState(() => ({ __html: shell(scene) }));

  useEffect(() => {
    if (!el.current) return;
    ensureVoice();
    const s = new StageEngine(el.current, {
      client: latest.current.client,
      hold,
      onEnd: () => latest.current.onEnd?.(),
      onLoad: (id) => latest.current.onLoad?.(id),
    });
    engine.current = s;
    firstLoad.current = true;
    s.load(latest.current.scene);
    return () => {
      s.destroy();
      engine.current = null;
    };
    // The player is created once; later changes reach it through the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    engine.current?.load(scene, { play: true, t: 0 });
  }, [scene]);

  useEffect(() => {
    engine.current?.setClient(client);
  }, [client]);

  useImperativeHandle(
    ref,
    () => ({
      restart: () => {
        const s = engine.current;
        if (s?.id) s.load(s.id, { play: true, t: 0 });
      },
      play: (id: string) => engine.current?.load(id, { play: true, t: 0 }),
      progress: () => {
        const s = engine.current;
        return s && s.total ? Math.max(0, Math.min(1, s.t / s.total)) : 0;
      },
    }),
    [],
  );

  return (
    <div
      ref={el}
      className={cn('stage', stageFontClass, className)}
      dangerouslySetInnerHTML={initial}
      suppressHydrationWarning
    />
  );
});

export default Stage;
