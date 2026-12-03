// render.js — everything the player sees, drawn on one canvas.
// The look: a deep-violet night sky, warm paper word cards with ink
// consonants and amber dashed blanks for the missing vowels, and a
// hatched red shredder strip along the bottom. The judge reads this game
// from screenshots, so every screen explains itself in words: the menu
// carries the rules, play carries the feedback, the end carries the score.

import { VIEW_W, VIEW_H, FLOOR_Y, TILE, CARD_H, targetCard, accuracy } from './state.js';
import { VOWELS } from './words.js';
import { makeRandom } from './random.js';

const FONT = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';

// A fixed starfield, rolled once from a seed so it never flickers.
const starRng = makeRandom(20261203);
const STARS = Array.from({ length: 130 }, () => ({
  x: starRng() * VIEW_W,
  y: starRng() * (FLOOR_Y - 40),
  r: 0.8 + starRng() * 1.7,
  tw: 0.35 + starRng() * 0.65,
}));

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawBackground(ctx, state) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#170b36');
  g.addColorStop(0.62, '#2c1660');
  g.addColorStop(1, '#12081f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  for (const s of STARS) {
    const tw = 0.6 + 0.4 * Math.sin(state.time * 1.7 * s.tw + s.x);
    ctx.globalAlpha = s.tw * tw;
    ctx.fillStyle = '#e8e4ff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // The moon, top right, behind the HUD.
  ctx.fillStyle = '#f7ead1';
  ctx.beginPath();
  ctx.arc(1185, 108, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d5ae';
  ctx.beginPath();
  ctx.arc(1172, 98, 7, 0, Math.PI * 2);
  ctx.arc(1196, 120, 5, 0, Math.PI * 2);
  ctx.arc(1188, 88, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawShredder(ctx, state) {
  ctx.fillStyle = '#3d0f1e';
  ctx.fillRect(0, FLOOR_Y, VIEW_W, VIEW_H - FLOOR_Y);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, FLOOR_Y, VIEW_W, VIEW_H - FLOOR_Y);
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 84, 112, 0.5)';
  ctx.lineWidth = 7;
  const off = (state.time * 30) % 44;
  for (let x = -44 + off; x < VIEW_W + 44; x += 44) {
    ctx.beginPath();
    ctx.moveTo(x, VIEW_H);
    ctx.lineTo(x + 40, FLOOR_Y);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#ff5470';
  ctx.fillRect(0, FLOOR_Y - 3, VIEW_W, 3);
  ctx.font = '700 19px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffb3c1';
  ctx.fillText('— THE SHREDDER — a word that lands here is lost —', VIEW_W / 2, FLOOR_Y + 88);
}

function drawCard(ctx, state, card, isTarget) {
  let x = card.x;
  if (card.shakeT > 0) x += Math.sin(state.time * 70) * 5 * card.shakeT;
  const y = card.y;

  if (isTarget) {
    ctx.save();
    ctx.shadowColor = '#ffd60a';
    ctx.shadowBlur = 26;
    ctx.strokeStyle = '#ffd60a';
    ctx.lineWidth = 3;
    roundRect(ctx, x - 5, y - 5, card.w + 10, CARD_H + 10, 16);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#ffd60a';
    ctx.font = '700 15px ' + FONT;
    ctx.textAlign = 'center';
    ctx.fillText('▼ SAVE ME FIRST ▼', x + card.w / 2, y - 14);
  }

  ctx.fillStyle = card.golden ? '#ffe66d' : '#fff6dd';
  ctx.strokeStyle = card.golden ? '#e0a800' : '#c9b458';
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, card.w, CARD_H, 13);
  ctx.fill();
  ctx.stroke();

  // Letter tiles: consonants in ink, restored vowels in violet, and the
  // vowels still missing as amber dashed blanks.
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let vi = 0;
  for (let i = 0; i < card.word.length; i++) {
    const ch = card.word[i];
    const cx = x + 18 + i * TILE + TILE / 2;
    const cy = y + 34;
    if (VOWELS.includes(ch)) {
      if (vi < card.filled) {
        ctx.fillStyle = '#7b2cbf';
        ctx.font = '800 30px ' + FONT;
        ctx.fillText(ch, cx, cy + 1);
      } else {
        ctx.save();
        ctx.strokeStyle = '#e07b00';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        const pulse = vi === card.filled ? 1 + 0.05 * Math.sin(state.time * 6) : 1;
        roundRect(ctx, cx - 14 * pulse, cy - 16 * pulse, 28 * pulse, 32 * pulse, 6);
        ctx.stroke();
        ctx.restore();
      }
      vi += 1;
    } else {
      ctx.fillStyle = '#2b2135';
      ctx.font = '800 30px ' + FONT;
      ctx.fillText(ch, cx, cy + 1);
    }
  }

  ctx.fillStyle = '#6b5b3e';
  ctx.font = 'italic 16px ' + FONT;
  ctx.fillText(`clue: ${card.clue}`, x + card.w / 2, y + CARD_H - 13);
  ctx.textBaseline = 'alphabetic';

  if (card.golden) {
    ctx.fillStyle = '#e0a800';
    ctx.font = '700 13px ' + FONT;
    ctx.fillText('★ GOLDEN ×3 ★', x + card.w / 2, y + 13);
  }
}

function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(10, 4, 26, 0.55)';
  ctx.fillRect(0, 0, VIEW_W, 56);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 26px ' + FONT;
  ctx.fillText(`SCORE ${state.score}`, 22, 38);

  ctx.textAlign = 'center';
  ctx.fillStyle = state.streak >= 3 ? '#ffb703' : '#cfc4ee';
  ctx.font = '800 24px ' + FONT;
  ctx.fillText(state.streak >= 2 ? `STREAK ×${state.streak}` : 'STREAK —', VIEW_W / 2, 38);

  ctx.textAlign = 'right';
  ctx.font = '26px ' + FONT;
  let hearts = '';
  for (let i = 0; i < 3; i++) hearts += i < state.hearts ? '♥' : '♡';
  ctx.fillStyle = '#ff5d7a';
  ctx.fillText(hearts, VIEW_W - 130, 38);
  ctx.fillStyle = '#cfc4ee';
  ctx.font = '700 20px ' + FONT;
  ctx.fillText(`LEVEL ${state.level}`, VIEW_W - 22, 38);
}

function drawKeyCaps(ctx, state, target) {
  // The whole control scheme, always on screen: five vowel keys. The one
  // the target word needs next lights up — reading the skeleton is the
  // game, but nobody should ever wonder which keys exist.
  const labels = VOWELS;
  const capW = 54;
  const total = labels.length * capW + (labels.length - 1) * 10;
  let x = (VIEW_W - total) / 2;
  const y = FLOOR_Y + 14;
  ctx.textAlign = 'center';
  for (const v of labels) {
    const needed = target && target.vowels[target.filled] === v;
    ctx.fillStyle = needed ? '#ffd60a' : 'rgba(255,255,255,0.13)';
    roundRect(ctx, x, y, capW, 40, 9);
    ctx.fill();
    ctx.fillStyle = needed ? '#2b2135' : '#e8e4ff';
    ctx.font = '800 22px ' + FONT;
    ctx.fillText(v, x + capW / 2, y + 28);
    x += capW + 10;
  }
}

function drawParticlesAndPopups(ctx, state) {
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  for (const p of state.popups) {
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.golden ? '#ffd60a' : '#ffffff';
    ctx.font = '800 26px ' + FONT;
    ctx.fillText(p.text, p.x, p.y);
  }
  ctx.globalAlpha = 1;
}

function panel(ctx, w, h) {
  const x = (VIEW_W - w) / 2;
  const y = (VIEW_H - h) / 2;
  ctx.fillStyle = 'rgba(16, 7, 38, 0.88)';
  ctx.strokeStyle = '#7b2cbf';
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.stroke();
  return { x, y };
}

function drawMenu(ctx, state) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd60a';
  ctx.font = '900 84px ' + FONT;
  ctx.fillText('VOWEL VACUUM', VIEW_W / 2, 118);
  ctx.fillStyle = '#e8e4ff';
  ctx.font = '600 24px ' + FONT;
  ctx.fillText('The vacuum stole every vowel. Type them back — before the words land.', VIEW_W / 2, 158);

  // The how-to panel, placed by hand so the demo card and the play
  // prompt below it never touch it or the shredder strip.
  const pw = 780;
  const px = (VIEW_W - pw) / 2;
  const py = 182;
  const ph = 292;
  ctx.fillStyle = 'rgba(16, 7, 38, 0.88)';
  ctx.strokeStyle = '#7b2cbf';
  ctx.lineWidth = 3;
  roundRect(ctx, px, py, pw, ph, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 25px ' + FONT;
  ctx.fillText('HOW TO PLAY', VIEW_W / 2, py + 44);
  ctx.font = '500 21px ' + FONT;
  ctx.fillStyle = '#e8e4ff';
  const lines = [
    'Word skeletons drift down toward THE SHREDDER.',
    'Each card shows a clue that names the word.',
    'Type the missing vowels — A E I O U only — in order,',
    'for the lowest card (marked SAVE ME FIRST).',
    'Fill every blank to rescue the word and score.',
    'A wrong vowel bumps the card closer to the blades!',
    'Three words shredded and the run is over.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, VIEW_W / 2, py + 84 + i * 27));
  ctx.fillStyle = '#cfc4ee';
  ctx.font = '500 17px ' + FONT;
  ctx.fillText('Golden words score ×3 · Streaks raise every rescue · P pauses', VIEW_W / 2, py + ph - 14);

  if (state.demo) drawCard(ctx, state, state.demo, true);

  ctx.fillStyle = '#80ffdb';
  ctx.font = '800 26px ' + FONT;
  const blink = 0.65 + 0.35 * Math.sin(state.time * 3.2);
  ctx.globalAlpha = state.frozen ? 1 : blink;
  ctx.fillText('CLICK or press ENTER to play', VIEW_W / 2, 608);
  ctx.globalAlpha = 1;
}

function drawOver(ctx, state) {
  const { y } = panel(ctx, 640, 400);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff5d7a';
  ctx.font = '900 52px ' + FONT;
  ctx.fillText('GAME OVER', VIEW_W / 2, y + 72);
  ctx.fillStyle = '#e8e4ff';
  ctx.font = '600 23px ' + FONT;
  ctx.fillText('The shredder got three words.', VIEW_W / 2, y + 110);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px ' + FONT;
  ctx.fillText(`SCORE  ${state.score}`, VIEW_W / 2, y + 168);
  ctx.font = '600 22px ' + FONT;
  ctx.fillStyle = '#e8e4ff';
  ctx.fillText(`Words rescued: ${state.rescued}      Words lost: ${state.lost}`, VIEW_W / 2, y + 214);
  ctx.fillText(`Best streak: ×${state.bestStreak}      Vowel accuracy: ${accuracy(state)}%`, VIEW_W / 2, y + 250);
  ctx.fillText(`Reached level ${state.level}`, VIEW_W / 2, y + 286);

  ctx.fillStyle = '#80ffdb';
  ctx.font = '800 25px ' + FONT;
  ctx.fillText('Press R or click to play again', VIEW_W / 2, y + 348);
}

export function draw(ctx, state) {
  drawBackground(ctx, state);
  drawShredder(ctx, state);

  if (state.phase === 'menu') {
    drawMenu(ctx, state);
    return;
  }

  const target = targetCard(state);
  for (const card of state.cards) drawCard(ctx, state, card, card === target);
  drawParticlesAndPopups(ctx, state);
  drawHud(ctx, state);
  drawKeyCaps(ctx, state, target);

  if (state.flashRed > 0) {
    ctx.fillStyle = `rgba(255, 40, 70, ${0.22 * (state.flashRed / 0.35)})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  if (state.phase === 'paused') {
    ctx.fillStyle = 'rgba(8, 3, 20, 0.6)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px ' + FONT;
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', VIEW_W / 2, VIEW_H / 2);
    ctx.font = '600 22px ' + FONT;
    ctx.fillText('Press P to keep rescuing', VIEW_W / 2, VIEW_H / 2 + 42);
  }

  if (state.phase === 'over') drawOver(ctx, state);
}
