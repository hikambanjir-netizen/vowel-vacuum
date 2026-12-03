// random.js — a tiny seeded random number generator (mulberry32).
// The game seeds it once per run so a screenshot scene (?seed=) always
// deals the same words in the same places, while real play reseeds from
// the clock for a fresh deal every game.

export function makeRandom(seed) {
  let a = (seed >>> 0) || 1;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function between(rng, lo, hi) {
  return lo + rng() * (hi - lo);
}
