// Le Téléporteur à loyer · ép. 16 « Le Nouvel An 24 fois » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 30.2;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.6, ['Cette année, le Nouvel An…']], [1.6, 3.25, ['je le fête 24 fois !']], [3.25, 4.45, ['Un fuseau horaire', 'à la fois !']]] },
  { id: 'v1', who: 'VASK', t: 5.6, subs: [[0, 1.8, ['… Et l’entrée,', 'c’est combien ?']]] },
  { id: 'g2', who: 'GARY', t: 7.9, subs: [[0, .95, ['Et hop !']], [.95, 1.9, ['Bonne année !']], [1.9, 2.86, ['Bonne année !']], [2.86, 3.6, ['Bonne année !']]] },
  { id: 'v2', who: 'VASK', t: 12.6, subs: [[0, .66, ['Gary.']], [.66, 1.55, ['24 soirées.']], [1.55, 2.3, ['24 entrées.']]] },
  { id: 'g4', who: 'GARY', t: 15.1, subs: [[0, 1.38, ['720 euros ?!']], [1.38, 3.55, ['Pour 24 fois…', 'le même décompte ?!']]] },
  { id: 'g3', who: 'GARY', t: 19.6, subs: [[0, .66, ['Attends…']], [.66, 1.8, ['et le loyer de janvier,']], [1.8, 3.1, ['je le paie…', 'avec quoi ?!']]] },
  { id: 'v3', who: 'VASK', t: 23.1, subs: [[0, .78, ['Ou alors…']], [.78, 2.3, ['on se fixe', 'un repère Réveillon.']], [2.3, 3.5, ['Sur BudgetLoyer.com.']]] },
];
function talk(who, t) {
  for (const v of VO) {
    if (v.who !== who) continue;
    const d = DURS[v.id] ?? 2; if (t < v.t || t >= v.t + d) continue;
    const k = Math.floor(q(t - v.t) * 24), lp = LIPS[v.id];
    const o = lp ? (lp[k] ?? 0) : .4;
    return { o: o * .85, w: .85 + .3 * o, talking: true };
  }
  return { o: 0, w: 1, talking: false };
}

// —— camera ——
function cam(cx, cy, z, rot = 0, shake = 0, t = 0) {
  reset(); translate(W / 2, H / 2);
  if (shake) { const f = Math.floor(t * 24); translate((hash(f) - .5) * shake * 2, (hash(f + 77) - .5) * shake * 2); }
  scale(z); if (rot) rotate(rot); translate(-cx, -cy);
}
const lerpCam = (t, a, b, A, B) => { const u = eio(seg(t, a, b)); return [lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(A[2], B[2], u)]; };

// —— worlds (from the storyboard) ——
function flat(t) {
  fillOnly(rect(X0, -1400, X1 - X0, 2800), '#b7a6c9', { boil: 0 });
  for (let x = -1500; x < 2800; x += 140) fillOnly(rect(x, -1400, 46, 2740), '#a996bd', { boil: 0 });
  shape(spline([[820, 120], [930, 90], [1010, 160], [990, 260], [900, 300], [830, 240]]), { fill: '#8f9a7c', lw: 5, alpha: .8 });
  shape(rr(-40, 300, 300, 380, 10), { fill: '#5d6b8a', lw: 8, shade: () => { for (let i = 0; i < 10; i++) { const y = ((t * 900 + hash(i) * 380) % 380); stroke([[-20 + i * 32, 300 + y], [-26 + i * 32, 340 + y]], 3, { line: '#a9b9d8' }); } } });
  stroke([[110, 300], [110, 680]], 7); stroke([[-40, 490], [260, 490]], 7);
  shape(rr(760, 380, 220, 260, 8), { fill: '#f6efe0', lw: 7, shade: () => fillOnly(rect(750, 370, 240, 70), '#e8392b', { boil: .3 }) });
  text('LOYER', 870, 410, { font: '800 40px "Baloo 2"', fill: '#fff' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) text(String(r * 5 + c + 1), 800 + c * 38, 480 + r * 42, { font: '700 24px "Baloo 2"', fill: INK });
  stroke(ell(800, 480, 24, 20, 20), 5, { line: '#e8392b' });
  shape(rect(X0, FLOOR - 40, X1 - X0, 900), { fill: '#a0784e', lw: 7 });
  for (let k = 0; k < 5; k++) stroke([[X0, FLOOR + 10 + k * 70 + k * k * 10], [X1, FLOOR + 10 + k * 70 + k * k * 10]], 4, { line: '#85613d' });
  shape(rect(X0, FLOOR - 70, X1 - X0, 32), { fill: '#7c6a8f', lw: 6 });
  shape(rr(620, 1060, 460, 230, 40), { fill: '#d46a4f', lw: 7, shade: () => fillOnly(rect(600, 1200, 520, 120), '#b3523b', { boil: .3 }) });
  shape(rr(640, 1150, 420, 70, 24), { fill: '#e78367', lw: 6 });
  shape(rect(700, 1130, 60, 20), { fill: '#f2d36b', lw: 4 });
}
function pedestal(x, y) {
  shape(rr(x - 130, y, 260, 150, 12), { fill: '#f6efe0', lw: 7, shade: () => fillOnly(rect(x + 50, y - 5, 90, 160), '#e2d6bd', { boil: .3 }) });
}

// —— props of the episode ——
// fairy lights along the top of the wall
function lights(t) {
  const pts = []; for (let x = -200; x <= 1300; x += 20) pts.push([x, 110 + Math.sin(x / 120) * 26 + 30]);
  stroke(pts, 4, { line: '#3d3150' });
  const cols = ['#ff5a5a', '#ffe066', '#5ad1ff', '#7be07b', '#ff9de2'];
  for (let i = 0, x = -180; x <= 1300; x += 80, i++) {
    const y = 110 + Math.sin(x / 120) * 26 + 46, on = (Math.floor(t * 3) + i) % 3 !== 0;
    shape(ell(x, y, 11, 15, 10), { fill: on ? cols[i % 5] : '#6d607e', lw: 4 });
  }
}
const HATC = [['#ff4fa3', '#ffe066'], ['#5ad1ff', '#fff3d6'], ['#7be07b', '#ff5a5a'], ['#ffe066', '#7a4ad6'], ['#ff9a3c', '#5ad1ff']];
// party hat (cone with stripes + pompom), drawn with its base centred at (x, y)
function partyHat(x, y, s = 1, a = 0, k = 0) {
  const [c1, c2] = HATC[k % HATC.length];
  push(); translate(x, y); rotate(a); scale(s);
  shape([[-48, 0], [48, 0], [0, -118]], { fill: c1, lw: 6, shade: () => { for (let i = 0; i < 3; i++) fillOnly([[-44 + i * 10, -14 - i * 34], [44 - i * 10, -14 - i * 34], [38 - i * 10, -30 - i * 34], [-38 + i * 10, -30 - i * 34]], c2, { boil: .3 }); } });
  shape(ell(0, -122, 15, 15, 12), { fill: c2, lw: 5 });
  pop();
}
// n hats stacked on Gary's helmet (P = Gary's params). Stack sways, topples when `fall` goes 0 → 1
function hatStack(P, n, t, fall = 0) {
  const s = (P.s ?? 1), f = P.face ?? 1, bx = P.x + (P.lean || 0) * -300 * s, by = P.y + (P.bob || 0) - 400 * s * (P.sq ?? 1);
  const shown = Math.min(n, 13);
  for (let k = 0; k < shown; k++) {
    const sway = Math.sin(t * 3 + k * .5) * .03 + (P.headTilt || 0) * .3;
    const fx = fall > 0 ? (k + 1) * 26 * fall * fall : 0, fy = fall > 0 ? (k + 1) * 30 * fall * fall * (k / 4) : 0;
    const x = bx + sway * k * 22 * s + fx * s * f, y = by - k * 40 * s + fy * s;
    partyHat(x, y, .9 * s, sway * 2 + fall * (k + 1) * .18 * f, k);
  }
}
// confetti burst (screen-space after cam), seeded
function confetti(t, t0, x, y, n = 26, spread = 420) {
  const u = t - t0; if (u < 0 || u > 1.6) return;
  const cols = ['#ff4fa3', '#ffe066', '#5ad1ff', '#7be07b', '#ff9a3c'];
  for (let i = 0; i < n; i++) {
    const a = hash(i * 7.1 + t0) * TAU, v = (.5 + hash(i * 3.3 + t0)) * spread;
    const px = x + Math.cos(a) * v * Math.min(u, .4) * 2.5, py = y + Math.sin(a) * v * Math.min(u, .4) * 1.6 + u * u * 420;
    push(); translate(px, py); rotate(u * 8 + i); fillOnly(rect(-9, -5, 18, 10), cols[i % 5], { boil: 0 }); pop();
  }
}
// the machine: a ring on legs with its clock display
function machine(x, y, t, n = '31/12 23:59') {
  shape(rr(x - 230, y + 300, 460, 70, 16), { fill: '#6b5f7a', lw: 7 });
  stroke([[x - 160, y + 300], [x - 120, y + 200]], 14); stroke([[x + 160, y + 300], [x + 120, y + 200]], 14);
  stroke(ell(x, y, 250, 275, 40), 30, { line: '#3a3340' }); stroke(ell(x, y, 250, 275, 40), 16, { line: '#8e86a0' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; shape(ell(x + Math.cos(a) * 250, y + Math.sin(a) * 275, 14, 14, 10), { fill: (Math.floor(t * 4) + i) % 2 ? '#9dffb0' : '#ffe066', lw: 4 }); }
  shape(rr(x - 150, y + 315, 300, 40, 8), { fill: '#241339', lw: 5 });
  text(n, x, y + 337, { font: '400 36px VT323', fill: '#9dffb0' });
}
// big counter « BONNE ANNÉE ×n » (screen space)
function counter(t, n, t0) {
  if (t < t0) return;
  const p = back(seg(q(t), t0, t0 + .2), 2), bump = 1 + .08 * Math.max(0, 1 - ((t - t0) % .14) / .14);
  reset(); push(); translate(540, 410); scale(p * bump); rotate(-.04);
  shape(rr(-330, -62, 660, 124, 30), { fill: '#241339', lw: 7 });
  text('BONNE ANNÉE', -70, 2, { font: '400 50px Bungee', fill: '#fff3d6' });
  text('×' + n, 225, 2, { font: '400 64px Bungee', fill: '#ffe066' });
  pop();
}
// the receipt of the night: 24 entries at 30 € (example amounts)
function receipt(t, x, y, t0, tTot) {
  push(); translate(x, y); rotate(-.03);
  shape(rect(-330, 0, 660, 540), { fill: '#fffdf6', lw: 8 });
  text('ENTRÉES DU 31', 0, 56, { font: '400 50px Bungee', fill: '#7a4ad6' });
  const rows = [['Soirée 1', '30 €'], ['Soirée 2', '30 €'], ['Soirée 3', '30 €'], ['…', ''], ['Soirée 24', '30 €']];
  rows.forEach(([a, b], i) => {
    if (t < t0 + i * .16) return;
    const yy = 130 + i * 58;
    text(a, -280, yy, { font: '800 44px "Baloo 2"', fill: INK, align: 'left' });
    if (b) text(b, 280, yy, { font: '800 44px "Baloo 2"', fill: INK, align: 'right' });
  });
  if (t >= tTot) {
    const k = back(seg(q(t), tTot, tTot + .2), 2.4);
    push(); translate(0, 478); rotate(-.04); scale(k);
    shape(rr(-300, -46, 600, 92, 14), { fill: '#fff0f0', lw: 7, line: '#e8392b' });
    text('24 × 30 € = 720 €', 0, 2, { font: '400 48px Bungee', fill: '#e8392b' });
    pop();
  }
  text("montants d'exemple", 0, 572, { font: '700 24px "Baloo 2"', fill: '#fff', outlineW: 6 });
  pop();
}
// a long receipt tail unrolling from Vask's hand down to the floor
function tail(x, y0, len) {
  if (len <= 0) return;
  shape(rect(x - 55, y0, 110, len), { fill: '#fffdf6', lw: 6, shade: () => { for (let yy = y0 + 30; yy < y0 + len - 10; yy += 34) stroke([[x - 38, yy], [x + 30, yy]], 3, { line: '#bcb3a4' }); } });
}
function phone(x, y, s = 1, a = 0, k = 1) {   // repère Réveillon
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Repère', 0, -92, { font: '800 34px "Baloo 2"', fill: INK }); text('Réveillon', 0, -54, { font: '800 38px "Baloo 2"', fill: '#7a4ad6' });
      text(`${Math.round(60 * k)} €`, 0, 10, { font: '400 66px Bungee', fill: '#2a9d8f' });
      text('pour le 31', 0, 62, { font: '800 28px "Baloo 2"', fill: '#6b5f7a' });
      fillOnly(rr(-92, 94, 184, 13, 6), '#e6e0d4', { boil: .1 });
      text("montants d'exemple", 0, 150, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
    }
  });
  pop();
}
// —— overlays ——
function tag(t, t0, code, desc, bg, fg) {
  if (t < t0) return;
  const pop_ = back(seg(q(t), t0, t0 + .2), 2), n1 = Math.floor((t - t0 - .15) * 30), n2 = Math.floor((t - t0 - .5) * 30);
  reset(); push(); translate(56, 150); scale(1, pop_);
  shape(rr(0, 0, 640, 140, 14), { fill: bg, lw: 6 });
  const s1 = '> ' + code, s2 = desc;
  text(s1.slice(0, clamp(n1, 0, s1.length)) + (n1 < s1.length && Math.floor(t * 4) % 2 ? '_' : ''), 26, 40, { font: '400 50px VT323', fill: fg, align: 'left' });
  if (n2 > 0) text(s2.slice(0, clamp(n2, 0, s2.length)), 26, 98, { font: '400 54px VT323', fill: fg, align: 'left' });
  pop();
}
const WHO = { GARY: '#ef5b3f', VASK: '#2a9d8f' };
const CUTS = [5.4, 7.6, 12.4, 14.9, 19.4, 22.9, 27.6];
function subs(t) {
  for (const v of VO) for (const [a, b, lines] of v.subs) {
    const t0 = v.t + a; let t1 = v.t + b; const c = CUTS.find(x => x > t0 + .1); if (c && t1 > c) t1 = c;
    if (t < t0 || t >= t1) continue;
    const pop_ = back(seg(q(t), t0, t0 + .12), 2), y = 1470;
    reset(); g.setTransform(1, 0, 0, 1, 0, 0); g.font = '800 26px "Baloo 2"';
    const nw = g.measureText(v.who).width + 34;
    push(); translate(W / 2, y - 70 - (lines.length - 1) * 66); scale(pop_); translate(-nw / 2, 0);
    shape(rr(0, -22, nw, 44, 14), { fill: WHO[v.who], lw: 5 });
    text(v.who, nw / 2, 2, { font: '800 26px "Baloo 2"', fill: '#fff' });
    pop();
    lines.forEach((l, k) => text(l, W / 2, y - (lines.length - 1 - k) * 66, { font: '800 50px "Baloo 2"', fill: '#fff', outlineW: 11 }));
  }
}
window.TEXTS = t => {   // for readcheck
  const out = [];
  for (const v of VO) for (const [a, b, lines] of v.subs) { const t0 = v.t + a; let t1 = v.t + b; const c = CUTS.find(x => x > t0 + .1); if (c && t1 > c) t1 = c; if (t >= t0 && t < t1) out.push({ id: v.id + a, text: lines.join(' '), x0: 60, y0: 1300, x1: 1020, y1: 1500 }); }
  return out;
};

// —— cast ——
const blinkAt = (t, list, d = .12) => list.some(b => t >= b && t < b + d);
function G(t, o = {}) {
  const m = talk('GARY', t), tq = q(t);
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 11.4, 18.2, 25.6]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 10.0, 21.2, 27.6]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
}
const popOpen = x => x <= 0 ? 0 : back(clamp(x / .32), 1.7);
function sucked(P, t, t0, t1, px, py) {
  const u = ei(seg(t, t0, t1)); if (u <= 0) return P;
  return { ...P, x: lerp(P.x, px, u), y: lerp(P.y, py + 200, u), s: (P.s ?? 1) * (1 - u * .95), sq: 1 + u * .6, lean: (P.lean || 0) + u * .4 };
}
const landSq = (t, tl) => { const u = t - tl; if (u < 0 || u > .5) return 1; return 1 - .22 * Math.exp(-u * 9) * Math.cos(u * 30); };
function spit(P, t, t0, tl, from, h = 260) {
  if (t < t0) return null;
  if (t < tl) { const u = seg(t, t0, tl); return { ...P, x: lerp(from[0], P.x, u), y: lerp(from[1], P.y, u) - Math.sin(u * Math.PI) * h, sq: 1.25 - u * .25, lean: (P.lean || 0) + (1 - u) * .5 * (P.face || 1), s: (P.s ?? 1) * lerp(.4, 1, eo(u * 2)), armR: { h: [60, -150], bend: 30 }, armL: { h: [-60, -150], bend: -30 } }; }
  return { ...P, sq: landSq(t, tl) };
}
// full-screen vortex wipe: covers the frame at tc
function wipe(t, tc, hw = .22) {
  const u = 1 - Math.abs(t - tc) / hw; if (u <= 0) return;
  reset(); portal(W / 2, H / 2, 1500 * ei(u) + 1, t * 1.5, { open: 1, sx: 1 });
}

// —— series banner + hook (visible from frame 0) ——
function banner(t) {
  const out = t > 5.05 ? eo(seg(t, 5.05, 5.4)) : 0; if (out >= 1) return;
  reset(); translate(0, -360 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 16', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Il fête le Nouvel An 24 fois…', 0, 0, { font: '800 68px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('devine combien ça coûte', 0, 86, { font: '800 62px "Baloo 2"', fill: '#ffe066', outlineW: 14 });
  pop();
  push(); translate(540, 470); shape(rr(-440, -34, 880, 68, 34), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui fait 3 soirées le 31', 0, 2, { font: '800 34px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.15, 'pop'); ev(2.6, 'squeeze');
ev(5.4, 'wipe'); ev(7.6, 'portal_open'); ev(8.05, 'suck');
const HOPS = []; for (let k = 0; k < 8; k++) HOPS.push(+(8.85 + k * .4).toFixed(2));
HOPS.forEach(h => { ev(h, 'spit'); ev(h + .02, 'pop'); });
ev(12.05, 'land', { who: 'GARY' }); ev(12.4, 'cut_silence'); ev(14.9, 'wipe');
ev(15.2, 'printer', { d: .9 }); ev(15.7, 'ding2'); ev(16.0, 'paper', { d: 1.6 });
ev(19.4, 'cut_silence'); ev(22.35, 'rip'); ev(22.55, 'gulp');
ev(22.9, 'wipe'); ev(24.0, 'cloth'); ev(24.4, 'ding'); ev(24.6, 'count', { d: .8 }); ev(25.5, 'ding2');
ev(27.6, 'portal_open'); ev(27.9, 'logo'); ev(28.4, 'pop'); ev(28.7, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
function room(t) { flat(t); lights(t); }
const PX = 650, PY = 760;
const nHats = t => t < 8.85 ? 1 : Math.min(24, 1 + Math.floor(23 * seg(t, 8.85, 11.95)));
function shotA(t) {   // 0 – 5.4: Gary in a party hat, the machine set to 31/12 23:59
  const [cx, cy, z] = lerpCam(t, 0, 5.4, [560, 1020, 1.08], [540, 980, 1.16]);
  cam(cx, cy, z); room(t);
  machine(PX, PY, t);
  portal(PX, PY, 150, t * 2, { open: .35 + .1 * Math.sin(t * 4), sx: .9 });
  const tq = q(t), hop = Math.abs(Math.sin(tq * 5)) * 12;
  const P = G(t, { x: 230, bob: -hop, look: [.4, -.5], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [70, -150], bend: 20 }, armL: { h: [-40, 100], bend: -20 }, nerv: .4 });
  gary(P); hatStack(P, 1, t);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .1], lid: .62, mouth: { ...V(t).mouth, sm: -.2 } }));
}
function shotB(t) {   // 5.4 – 7.6: Vask, flat question
  const [cx, cy, z] = lerpCam(t, 5.4, 7.6, [860, 830, 2.2], [860, 825, 2.35]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.8, .3], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.5 } }));
}
function shotC(t) {   // 7.6 – 12.4: in, out, in, out… 24 midnights; hats pile up
  const [cx, cy, z] = lerpCam(t, 7.6, 12.4, [560, 960, 1.0], [560, 940, 1.04]);
  cam(cx, cy, z, 0, t > 12.05 && t < 12.25 ? 9 : 0, t); room(t);
  machine(PX, PY, t, t < 8.85 ? '31/12 23:59' : '00:00 ×' + nHats(t));
  const op = popOpen(t - 7.6);
  portal(PX, PY, 250, t * 3.1, { open: t < 11.95 ? op : Math.max(0, 1 - seg(t, 11.95, 12.3)), sx: .9 });
  vask(V(t, { x: 985, s: .85, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .6 }));
  const base = G(t, { x: 300, look: [.6, -.6], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [60, -150], bend: 20 }, armL: { h: [-60, -150], bend: -20 } });
  let P = null;
  if (t < 8.85) P = sucked(base, t, 7.95, 8.3, PX, PY);
  else if (t < 11.95) {
    const k = Math.floor((t - 8.85) / .4), u = (t - 8.85) - k * .4, x = k % 2 ? 420 : 280;
    const L = { ...base, x, look: k % 2 ? [-.5, -.4] : [.5, -.6], sweat: k > 4 ? 1 + (t * 1.7) % 1 : undefined };
    if (u < .17) P = spit(L, t, 8.85 + k * .4, 8.85 + k * .4 + .17, [PX, PY - 100], 160);
    else if (u < .3) P = L; else P = sucked(L, t, 8.85 + k * .4 + .3, 8.85 + k * .4 + .4, PX, PY);
  } else P = spit({ ...base, x: 330, s: 1.15, look: [.2, .3], lid: .5, nerv: .5, sweat: 1 + (t * 1.7) % 1, mouth: { o: .3, w: .8, sm: -.4 }, armR: { h: [40, 90], bend: 20 }, armL: { h: [-40, 90], bend: -20 } }, t, 11.95, 12.1, [PX, PY - 100], 120);
  if (P) { gary(P); hatStack(P, nHats(t), t); }
  if (t > 7.9) tag(t, 7.9, 'TOURNÉE_DES_MINUITS', '24 fuseaux · 24 soirées', '#241339', '#9dffb0');
  for (const h of HOPS) { reset(); confetti(t, h + .1, h * 97 % 2 ? 380 : 300, 820, 18, 360); }
  if (t >= 8.85) counter(t, nHats(t), 8.85);
}
function shotC2(t) {   // 12.4 – 14.9: Vask, deadpan
  const [cx, cy, z] = lerpCam(t, 12.4, 14.9, [880, 830, 1.9], [880, 825, 2.05]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.9, .4], lid: .64, brow: -.2, mouth: { ...V(t).mouth, sm: -.4 } }));
}
function shotD(t) {   // 14.9 – 19.4: the receipt of the night, its tail unrolls to the floor
  const [cx, cy, z] = lerpCam(t, 14.9, 19.4, [560, 900, 1.0], [560, 900, 1.06]);
  cam(cx, cy, z); room(t);
  push(); translate(640, 230); scale(.8); receipt(t, 0, 0, 15.0, 15.75); pop();
  const len = 900 * eo(seg(t, 16.0, 17.6));
  vask(V(t, { x: 860, look: [-.6, .2], lid: .6, armR: { h: [-60, 60], bend: 30 } }));
  tail(760, 1180, Math.min(len, FLOOR - 1180 + 10)); if (len > FLOOR - 1170) shape(rect(760 - 55 - (len - (FLOOR - 1170)), FLOOR - 10, len - (FLOOR - 1170), 22), { fill: '#fffdf6', lw: 5 });
  const P = G(t, { x: 170, lid: .45, look: t < 15.6 ? [.3, .1] : [.5, -.9], pupil: t > 15.9 ? 2.4 : undefined, nerv: .3 + .5 * seg(t, 15.8, 16.3), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -.7 }, armR: { h: [40, -130], bend: 20 }, armL: { h: [-40, -130], bend: -20 } });
  gary(P); hatStack(P, 24, t);
}
function shotE(t) {   // 19.4 – 22.9: Gary's realisation; the hat stack topples (end of the no-brand cut)
  const [cx, cy, z] = lerpCam(t, 19.4, 22.9, [380, 950, 1.2], [380, 940, 1.3]);
  cam(cx, cy, z, 0, t > 22.3 && t < 22.5 ? 7 : 0, t); room(t);
  const P = G(t, { x: 380, look: t < 21.4 ? [.4, -.8] : [.2, -.2], pupil: 2.3, nerv: .5 + .5 * seg(t, 20.3, 22.2), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -1 }, armR: { h: [30, -140], bend: 20 }, armL: { h: [-30, -140], bend: -20 } });
  gary(P); hatStack(P, 24, t, ei(seg(t, 22.3, 22.85)));
}
function shotF(t) {   // 22.9 – 27.6: Vask, the BudgetLoyer line + phone
  let c = lerpCam(t, 22.9, 24.2, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 24.2) c = lerpCam(t, 24.2, 25.4, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); room(t);
  const up = eo(seg(t, 23.9, 24.3));
  for (let k = 0; k < 6; k++) partyHat(200 + k * 70, FLOOR + 5, .9, 1.4 + k * .3, k);
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: t > 26.2 ? .3 : -.7 }, nerv: .5, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 23.9 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 26.6 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 24.6, 25.6));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotG(t) {   // 27.6 – end: end card through the portal
  const T = 27.6;
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - T), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), T + .2, T + .5), 2.2);
  if (s > 0) {
    reset(); translate(540, 400); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), T + .5, T + .8), 2);
  if (ps > 0) { reset(); phone(540, 930, 1.25 * ps, .04 + Math.sin(t * 2) * .02, 1); }
  const ts = back(seg(q(t), T + .7, T + .95), 2);
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, ton réveillon du 31,', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('il coûte combien ?', 0, 38, { font: '800 64px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.4) shotA(t); else if (t < 7.6) shotB(t); else if (t < 12.4) shotC(t); else if (t < 14.9) shotC2(t); else if (t < 19.4) shotD(t); else if (t < 22.9) shotE(t); else if (t < 27.6) shotF(t); else shotG(t);
  wipe(t, 5.4, .2); wipe(t, 14.9, .2); wipe(t, 22.9, .2);
  if (t < 5.4) banner(t);
  if (t < 27.6) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
