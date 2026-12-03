// main.js — boots Vowel Vacuum: canvas, state, input, and the loop.
// A plain requestAnimationFrame loop with a clamped delta, so the fall
// speed is the same on a fast or slow machine. When the URL carries a
// ?shot= scene (see shots.js), the state is frozen and the loop only
// draws — that is how the screenshots in screenshots/ were taken.

import { createGame, update, VIEW_W } from './state.js';
import { draw } from './render.js';
import { wireInput } from './input.js';
import { applyShot } from './shots.js';
import { newCard } from './state.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const seedParam = Number(params.get('seed'));
const seed = Number.isInteger(seedParam) && seedParam > 0 ? seedParam : (Date.now() % 2147483647) >>> 0;

const state = createGame(seed);

// The menu's demo card: one half-rescued word hovering over the shredder,
// so the first screen already shows how a card reads.
state.demo = newCard(state, { word: 'BANANA', clue: 'Curved yellow fruit' }, 0, 500);
state.demo.x = (VIEW_W - state.demo.w) / 2;
state.demo.filled = 1;

if (params.has('shot')) applyShot(state, params.get('shot'), seed);

wireInput(canvas, state);

let last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (state.phase !== 'paused') update(state, dt);
  draw(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
