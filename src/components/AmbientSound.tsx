import { useEffect } from 'react';

const AUDIO_SRC = '/video/loswin23-morning-birds-chirping-499430.mp3';
const GESTURE_EVENTS = ['pointerdown', 'touchend', 'click', 'keydown'] as const;

/**
 * Soft looping birdsong that plays site-wide, with no visible control.
 * Browsers block unmuted audio autoplay until the visitor interacts with the
 * page, so this tries to play immediately and, if blocked, starts silently on
 * the very first click/tap/keypress anywhere on the site.
 */
export default function AmbientSound() {
  useEffect(() => {
    let cancelled = false;
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = 'auto';

    const startOnInteract = () => {
      if (cancelled) return;
      audio.play().catch(() => {});
    };

    const armFallback = () => {
      if (cancelled) return;
      GESTURE_EVENTS.forEach((evt) => window.addEventListener(evt, startOnInteract, { once: true }));
    };

    audio.play().catch(armFallback);

    return () => {
      cancelled = true;
      GESTURE_EVENTS.forEach((evt) => window.removeEventListener(evt, startOnInteract));
      audio.pause();
    };
  }, []);

  return null;
}
