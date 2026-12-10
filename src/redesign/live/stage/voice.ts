import type { Voice } from './stage';

/**
 * Narration for the stage, read by the browser's own speech engine.
 * Returns null where the browser has none, and the Narrate button then stays hidden.
 */
export function browserVoice(): Voice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    return null;
  }
  const synth = window.speechSynthesis;
  let current: SpeechSynthesisUtterance | null = null;

  const pick = () => {
    const voices = synth.getVoices();
    return (
      voices.find((v) => /^en[-_](IN|GB|US)$/i.test(v.lang) && v.localService) ||
      voices.find((v) => v.lang?.toLowerCase().startsWith('en')) ||
      null
    );
  };
  // Some browsers fill the voice list late; asking once makes them start.
  synth.getVoices();

  return {
    speak(text) {
      return new Promise<void>((resolve, reject) => {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const voice = pick();
        if (voice) u.voice = voice;
        u.lang = voice?.lang || 'en-US';
        u.onend = () => {
          if (current === u) current = null;
          resolve();
        };
        u.onerror = (e) => {
          if (current === u) current = null;
          if (e.error === 'interrupted' || e.error === 'canceled') resolve();
          else reject(Object.assign(new Error(e.error), { code: e.error === 'not-allowed' ? 'not_granted' : e.error }));
        };
        current = u;
        synth.speak(u);
      });
    },
    stop() {
      current = null;
      synth.cancel();
    },
    pause() {
      synth.pause();
    },
    resume() {
      synth.resume();
    },
  };
}
