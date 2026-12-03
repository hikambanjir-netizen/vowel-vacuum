// input.js — keyboard and mouse wiring.
// The whole game is five keys (A E I O U) plus three meta keys: ENTER or
// a click starts, R restarts after game over, P pauses. Everything else
// is ignored on purpose — there is nothing else to learn.

import { pressVowel, startRun } from './state.js';
import { sfx } from './audio.js';

export function wireInput(canvas, state) {
  window.addEventListener('keydown', (ev) => {
    if (ev.repeat) return;
    const key = ev.key.toUpperCase();
    sfx.unlock();

    if (state.phase === 'menu' && (key === 'ENTER' || key === ' ')) {
      startRun(state);
      return;
    }
    if (state.phase === 'over' && key === 'R') {
      startRun(state);
      return;
    }
    if ((state.phase === 'playing' || state.phase === 'paused') && key === 'P') {
      state.phase = state.phase === 'playing' ? 'paused' : 'playing';
      return;
    }
    if (key.length === 1 && 'AEIOU'.includes(key)) pressVowel(state, key);
  });

  canvas.addEventListener('pointerdown', () => {
    sfx.unlock();
    if (state.phase === 'menu' || state.phase === 'over') startRun(state);
  });
}
