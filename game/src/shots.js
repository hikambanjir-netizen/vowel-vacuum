// shots.js — deterministic screenshot scenes.
// The maker's screenshots are taken with ?shot=start|play|end&seed=1 in
// the URL (see shots.json at the repo root). Each scene builds a frozen,
// representative frame of the real game — the same state the renderer
// draws in play — so the pictures in screenshots/ are honest renders of
// this code, never mock-ups.

import { createGame, newCard, VIEW_W, cardWidth } from './state.js';

function centered(state, entry, y, filled) {
  const card = newCard(state, entry, 0, y);
  card.x = (VIEW_W - cardWidth(entry.word)) / 2;
  card.filled = filled;
  return card;
}

export function applyShot(state, kind, seed) {
  const fresh = createGame(seed);
  Object.assign(state, fresh, { frozen: true });

  if (kind === 'start') {
    state.phase = 'menu';
    state.demo = centered(state, { word: 'BANANA', clue: 'Curved yellow fruit' }, 500, 1);
    return;
  }

  if (kind === 'play') {
    state.phase = 'playing';
    state.score = 1250;
    state.streak = 4;
    state.bestStreak = 4;
    state.level = 2;
    state.hearts = 2;
    state.rescued = 9;
    state.presses = 31;
    state.hits = 29;
    const low = centered(state, { word: 'GUITAR', clue: 'Six-string music' }, 418, 1);
    low.golden = false;
    const mid = newCard(state, { word: 'MOON', clue: 'The night light' }, 140, 205);
    mid.golden = false;
    const high = newCard(state, { word: 'POPCORN', clue: 'Movie snack' }, 760, 84);
    high.golden = true;
    state.cards = [high, mid, low];
    state.popups.push({ x: low.x + low.w / 2, y: 378, text: '+130', age: 0.2, life: 0.9, golden: false });
    return;
  }

  if (kind === 'end') {
    state.phase = 'over';
    state.score = 2840;
    state.streak = 0;
    state.bestStreak = 7;
    state.level = 3;
    state.hearts = 0;
    state.rescued = 17;
    state.lost = 3;
    state.presses = 74;
    state.hits = 66;
    return;
  }
}
