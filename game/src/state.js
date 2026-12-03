// state.js — the whole game model for Vowel Vacuum: falling word cards,
// typing, scoring, streaks, hearts and levels. No drawing and no DOM in
// here; render.js draws what this file describes, input.js feeds it keys.
//
// The twist in one paragraph: a vacuum has sucked the vowels out of every
// word, and the skeletons drift down toward the shredder at the bottom of
// the screen. The player owns just five keys — A E I O U — and types the
// missing vowels, in order, of whichever card is lowest (the target) to
// rescue it before it lands. A clue on each card names the word, so the
// game is reading and reacting, never guessing blindly.

import { makeRandom, between } from './random.js';
import { dealWord, vowelsOf, VOWELS } from './words.js';
import { sfx } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const FLOOR_Y = 622; // the shredder line: a card that lands is lost
export const TILE = 36; // width of one letter tile on a card
export const CARD_H = 86;

export function cardWidth(word) {
  return word.length * TILE + 36;
}

export function createGame(seed) {
  return {
    phase: 'menu', // menu | playing | paused | over
    rng: makeRandom(seed),
    time: 0,
    cards: [],
    particles: [],
    popups: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    hearts: 3,
    level: 1,
    levelTime: 0,
    spawnIn: 0.6,
    rescued: 0,
    lost: 0,
    presses: 0,
    hits: 0,
    lastWord: '',
    shake: 0,
    flashRed: 0,
    frozen: false, // screenshot scenes set this: update() becomes a no-op
    demo: null, // menu demo card, set by newDemoCard
  };
}

export function newCard(state, entry, x, y) {
  const golden = state.rng() < 0.12;
  return {
    word: entry.word,
    clue: entry.clue,
    vowels: vowelsOf(entry.word),
    filled: 0, // how many vowels the player has restored so far
    x,
    y,
    w: cardWidth(entry.word),
    golden,
    shakeT: 0,
    born: state.time,
  };
}

function spawnCard(state) {
  const entry = dealWord(state.rng, state.level, state.lastWord);
  state.lastWord = entry.word;
  const w = cardWidth(entry.word);
  const x = between(state.rng, 24, VIEW_W - w - 24);
  state.cards.push(newCard(state, entry, x, -CARD_H - 8));
}

export function startRun(state) {
  const seed = (Date.now() % 2147483647) >>> 0;
  const fresh = createGame(seed);
  Object.assign(state, fresh, { phase: 'playing' });
  spawnCard(state);
  spawnCard(state);
}

// The target is the lowest card: the one closest to the shredder, and
// the only one the vowel keys act on. Saving in landing order is the
// whole skill of the game.
export function targetCard(state) {
  let best = null;
  for (const c of state.cards) if (!best || c.y > best.y) best = c;
  return best;
}

function fallSpeed(state) {
  return Math.min(30 + (state.level - 1) * 9, 118);
}

function spawnInterval(state) {
  return Math.max(2.4 - (state.level - 1) * 0.18, 1.15);
}

function burst(state, card, golden) {
  const colors = golden ? ['#ffd94d', '#fff3b0', '#ffb703'] : ['#c77dff', '#80ffdb', '#ffd6ff', '#ffffff'];
  for (let i = 0; i < 22; i++) {
    const a = state.rng() * Math.PI * 2;
    const sp = 60 + state.rng() * 190;
    state.particles.push({
      x: card.x + card.w / 2,
      y: card.y + CARD_H / 2,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 70,
      life: 0.55 + state.rng() * 0.4,
      age: 0,
      color: colors[i % colors.length],
      size: 2 + state.rng() * 3,
    });
  }
}

function rescueCard(state, card) {
  const altitude = Math.max(0, Math.min(1, 1 - card.y / FLOOR_Y));
  const streakMult = 1 + Math.min(state.streak, 10) * 0.1;
  let points = Math.round((card.word.length * 10 + altitude * 40) * streakMult);
  if (card.golden) points *= 3;
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.rescued += 1;
  state.popups.push({ x: card.x + card.w / 2, y: card.y, text: `+${points}`, age: 0, life: 0.9, golden: card.golden });
  burst(state, card, card.golden);
  sfx.rescued(card.golden);
  state.cards = state.cards.filter((c) => c !== card);
}

function loseCard(state, card) {
  state.cards = state.cards.filter((c) => c !== card);
  state.hearts -= 1;
  state.lost += 1;
  state.streak = 0;
  state.flashRed = 0.35;
  sfx.landed();
  if (state.hearts <= 0) {
    state.phase = 'over';
    sfx.gameOver();
  }
}

// One vowel key press. Returns nothing; all feedback lives in the state
// (shake timers, popups, sounds) for render.js to show.
export function pressVowel(state, letter) {
  if (state.phase !== 'playing') return;
  if (!VOWELS.includes(letter)) return;
  const card = targetCard(state);
  if (!card) return;
  state.presses += 1;
  if (card.vowels[card.filled] === letter) {
    card.filled += 1;
    state.hits += 1;
    sfx.fill(card.filled);
    if (card.filled >= card.vowels.length) rescueCard(state, card);
  } else {
    // A wrong vowel does not just buzz: it bumps the card closer to the
    // shredder, so a fumbled word gets urgent instead of just noisy.
    card.shakeT = 0.28;
    card.y += 14;
    state.score = Math.max(0, state.score - 5);
    sfx.wrong();
  }
}

export function update(state, dt) {
  if (state.frozen) return;
  state.time += dt;
  state.shake = Math.max(0, state.shake - dt);
  state.flashRed = Math.max(0, state.flashRed - dt);

  for (const p of state.particles) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
  }
  state.particles = state.particles.filter((p) => p.age < p.life);
  for (const p of state.popups) {
    p.age += dt;
    p.y -= 42 * dt;
  }
  state.popups = state.popups.filter((p) => p.age < p.life);

  if (state.phase !== 'playing') return;

  state.levelTime += dt;
  if (state.levelTime >= 20) {
    state.levelTime -= 20;
    state.level += 1;
    state.popups.push({ x: VIEW_W / 2, y: 150, text: `LEVEL ${state.level} — FASTER!`, age: 0, life: 1.2, golden: true });
  }

  state.spawnIn -= dt;
  if (state.spawnIn <= 0 && state.cards.length < 6) {
    spawnCard(state);
    state.spawnIn = spawnInterval(state);
  }

  const speed = fallSpeed(state);
  for (const card of [...state.cards]) {
    card.y += speed * (card.golden ? 1.35 : 1) * dt;
    card.shakeT = Math.max(0, card.shakeT - dt);
    if (card.y + CARD_H >= FLOOR_Y) loseCard(state, card);
  }
}

export function accuracy(state) {
  if (state.presses === 0) return 100;
  return Math.round((state.hits / state.presses) * 100);
}
