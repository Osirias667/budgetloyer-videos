// Le Téléporteur à loyer · ép. 6 « Le cloneur de caution » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 28.6;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .4, subs: [[0, 1.6, ['Le proprio veut', 'une caution ?']], [1.6, 2.6, ['Pas de problème :']], [2.6, 3.84, ['je CLONE mes billets !']]] },
  { id: 'v1', who: 'VASK', t: 5.2, subs: [[0, 1.47, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 8.0, subs: [[0, 1.1, ['Et hop !']], [1.1, 2.4, ['650 euros…']], [2.4, 4.23, ['fois deux…', 'fois quatre !']]] },
  { id: 'v2', who: 'VASK', t: 12.6, subs: [[0, .9, ['Gary.']], [.9, 3.45, ['Ta machine a aussi', 'cloné… le proprio.']]] },
  { id: 'g3', who: 'GARY', t: 16.4, subs: [[0, 1.2, ['Quatre proprios !']], [1.2, 2.85, ['Et chacun veut', 'SA caution !']]] },
  { id: 'v3', who: 'VASK', t: 20.1, subs: [[0, .9, ['Ou alors…']], [.9, 2.9, ['on mettait un peu de', 'côté chaque mois.']], [2.9, 5.57, ['Objectif d’épargne,', 'sur BudgetLoyer.com.']]] },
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
function cloner(x, y, s = 1, t = 0, { on = 0, lid = 0 } = {}) {   // CLONEUR-2 : a photocopier for banknotes
  push(); translate(x, y); scale(s);
  const tq = q(t), hum = on ? Math.sin(tq * 30) * 3 : 0;
  translate(hum, 0);
  shape(rr(-170, -260, 340, 260, 22), { fill: '#e8e1f2', lw: 7, shade: () => fillOnly(rect(70, -270, 120, 280), '#cfc5e0', { boil: .3 }) });
  push(); translate(-160, -262); rotate(-lid * .5); shape(rr(0, -34, 320, 40, 12), { fill: '#bdb2d3', lw: 6 }); pop();
  shape(rr(-120, -210, 240, 70, 10), { fill: '#1f2a33', lw: 5 });
  text('CLONEUR-2', 0, -174, { font: '400 46px VT323', fill: on ? '#7dffb0' : '#5f7d6e' });
  for (let k = 0; k < 4; k++) shape(ell(-75 + k * 50, -100, 14, 14, 10), { fill: on && Math.floor(t * 6 + k) % 2 ? ['#e8392b', '#ffe066', '#2a9d8f', '#ff4fa3'][k] : '#8a8199', lw: 4 });
  shape(rr(120, -70, 90, 24, 8), { fill: '#bdb2d3', lw: 5 });   // output tray
  if (on) { g.globalAlpha = .35 + .25 * Math.sin(tq * 20); fillOnly(rr(-150, -258, 300, 10, 4), '#b8fff0', { boil: .4 }); g.globalAlpha = 1; }
  pop();
}
function bill(x, y, rot = 0, s = 1) {
  push(); translate(x, y); rotate(rot); scale(s);
  shape(rr(-70, -36, 140, 72, 8), { fill: '#9fd8a7', lw: 5, shade: () => fillOnly(rect(20, -40, 60, 80), '#86c48f', { boil: .2 }) });
  stroke(ell(0, 0, 22, 22, 16), 4, { line: '#3e7a4a' });
  text('€', 0, 2, { font: '800 34px "Baloo 2"', fill: '#3e7a4a' });
  pop();
}
function proprio(x, y, s = 1, t = 0, { sign = true, k = 0, sq = 1 } = {}) {   // generic landlord (original): grey suit, round glasses, flat cap, sign "CAUTION"
  push(); translate(x, y); scale(s, s * sq);
  const tq = q(t), bob = Math.sin(tq * 6 + k) * 5;
  shape(ell(0, 0, 70, 12, 16), { fill: 'rgba(0,0,0,.18)', lw: 0, stroke: false });
  shape(rr(-34, -120, 26, 120, 8), { fill: '#4a4458', lw: 5 }); shape(rr(8, -120, 26, 120, 8), { fill: '#4a4458', lw: 5 });
  shape(rr(-80, -320 + bob, 160, 220, 50), { fill: '#8d8aa0', lw: 7, shade: () => fillOnly(rect(30, -330 + bob, 70, 240), '#77748a', { boil: .3 }) });
  shape([[-16, -316 + bob], [0, -250 + bob], [16, -316 + bob]], { fill: '#e8392b', lw: 4 });
  shape(ell(0, -380 + bob, 62, 64, 28), { fill: '#f1c9a5', lw: 7 });
  shape(rr(-66, -446 + bob, 132, 40, 16), { fill: '#5b5570', lw: 6 }); shape(rr(-40, -470 + bob, 90, 36, 14), { fill: '#5b5570', lw: 6 });
  stroke(ell(-22, -384 + bob, 16, 16, 14), 5); stroke(ell(22, -384 + bob, 16, 16, 14), 5); stroke([[-6, -384 + bob], [6, -384 + bob]], 4);
  dot(-22, -384 + bob, 5, INK); dot(22, -384 + bob, 5, INK);
  stroke(arc(0, -350 + bob, 18, 8, .3, Math.PI - .3), 5);
  if (sign) {
    stroke([[60, -250 + bob], [60, -440 + bob]], 9, { line: '#7a5a3a' });
    shape(rr(-30, -560 + bob, 200, 130, 14), { fill: '#fff6e0', lw: 6 });
    text('CAUTION', 70, -522 + bob, { font: '800 36px "Baloo 2"', fill: '#e8392b' });
    text('650 €', 70, -470 + bob, { font: '400 46px Bungee', fill: INK });
  }
  pop();
}
function cloneWorld(t) {   // dimension C-2: copy-paste green
  bands(['#1f4a3f', '#25594b', '#2c6a58'], -1400, 1300);
  for (let k = 0; k < 14; k++) text('€', -300 + (k % 7) * 260 + (k > 6 ? 130 : 0), -100 + Math.floor(k / 7) * 300 + ((t * 40) % 300), { font: '800 90px "Baloo 2"', fill: 'rgba(255,255,255,.06)' });
  shape(rect(X0, 1330, X1 - X0, 900), { fill: '#3d7d5e', lw: 7 });
  for (let x = -1500; x < 2800; x += 300) stroke([[x, 1330], [x - 80, 2200]], 5, { line: '#306a4f' });
}
// counter board: billets clonés, then cautions demandées
const COUNT = [[0, '650 €'], [10.6, '1 300 €'], [11.6, '2 600 €']];
function board(t, x = 540, y = 560, s = 1) {
  push(); translate(x, y); scale(s);
  const prop = t > 15.4;
  shape(rr(-310, -200, 620, 400, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-310, -200, 620, 100, 26), { fill: prop ? '#e8392b' : '#2a9d8f', lw: 8 });
  text(prop ? 'CAUTIONS DEMANDÉES' : 'BILLETS CLONÉS', 0, -150, { font: '800 50px "Baloo 2"', fill: '#fff' });
  let v = '650 €', t0 = 0; for (const [a, r] of COUNT) if (t >= a) { v = r; t0 = a; }
  if (prop) { const n = t < 16.4 ? 1 : t < 16.8 ? 2 : 4; v = n === 1 ? '1 × 650 €' : n === 2 ? '2 × 650 €' : '4 × 650 €'; t0 = n === 1 ? 15.4 : n === 2 ? 16.4 : 16.8; }
  const fl = t0 > 0 ? seg(t, t0, t0 + .25) : 1;
  push(); translate(0, 30); scale(1, fl < 1 ? Math.abs(Math.cos(fl * Math.PI)) * .9 + .1 : 1);
  text(v, 0, 0, { font: `400 ${prop ? 104 : 130}px Bungee`, fill: prop ? '#e8392b' : '#2a9d8f' });
  pop();
  text(prop ? (t > 16.8 ? '= 2 600 € à trouver' : 'à trouver') : 'dans la machine', 0, 150, { font: '700 40px "Baloo 2"', fill: '#6b5f7a' });
  pop();
}
function phone(x, y, s = 1, a = 0, amount = 260, bar = .4) {   // objectif d'épargne
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Objectif d’épargne', 0, -84, { font: '700 20px "Baloo 2"', fill: INK });
      text('Caution', 0, -50, { font: '800 30px "Baloo 2"', fill: '#6b5f7a' });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, 14, { font: '800 58px "Baloo 2"', fill: '#2a9d8f' });
      shape(rr(-70, 60, 140, 22, 10), { fill: '#e6e0d4', lw: 4, shade: () => fillOnly(rect(-75, 55, 140 * bar, 30), '#ffb020', { boil: .2 }) });
      text('sur 650 €', 0, 104, { font: '700 22px "Baloo 2"', fill: INK });
      text("montants d'exemple", 0, 142, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.0, 6.9, 12.4, 16.2, 19.8, 25.9];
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
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 12.9, 18.8, 24.4]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 9.4, 21.6, 27.3]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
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
  const out = t > 4.6 ? eo(seg(t, 4.6, 4.95)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 6', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Cloner ses billets', 0, 0, { font: '800 84px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('pour la caution ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-250, -32, 500, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça à ton coloc', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(3.4, 'zap'); ev(3.5, 'printer', { d: 1.0 }); ev(5.0, 'cut_silence'); ev(6.95, 'grab'); ev(7.05, 'suck'); ev(7.5, 'wipe'); ev(7.6, 'spit');
ev(7.85, 'land', { who: 'GARY' }); ev(8.0, 'land', { who: 'VASK' }); ev(8.1, 'portal_close');
ev(9.3, 'printer', { d: 1.2 }); ev(9.35, 'ding'); ev(10.6, 'ding'); ev(10.65, 'printer', { d: .9 }); ev(11.6, 'ding2'); ev(11.65, 'paper', { d: 1.0 });
ev(15.4, 'pop'); ev(15.5, 'squeeze'); ev(16.4, 'pop'); ev(16.8, 'pop'); ev(16.9, 'pop'); ev(16.85, 'ding2'); ev(19.3, 'gulp');
ev(19.6, 'portal_open'); ev(19.8, 'wipe'); ev(19.9, 'spit'); ev(20.15, 'land', { who: 'GARY' });
ev(21.2, 'cloth'); ev(21.5, 'ding'); ev(22.6, 'count', { d: .8 }); ev(23.5, 'ding2');
ev(25.9, 'portal_open'); ev(26.2, 'logo'); ev(26.8, 'pop'); ev(27.2, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 5.0: the cloner on its pedestal
  const [cx, cy, z] = lerpCam(t, 0, 5.0, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1110);
  const on = t > 3.4;
  cloner(PX, 1110, .62, t, { on: on ? 1 : 0, lid: on ? .3 : 0 });
  if (on) for (let i = 0; i < Math.min(6, Math.floor((t - 3.4) * 6)); i++) bill(PX + 90 + i * 14, 1040 - i * 10, -.2 + i * .07, .55);
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 5.0 – 6.9: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 5.0, 6.9, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 6.9 – 7.5: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 6.9, 7.4)), t * 4, { open: 1, sx: .9 });
  pedestal(PX, 1110); cloner(PX, 1110, .62, t, { on: 1, lid: .3 });
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 7.0, 7.4, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 7.05, 7.45, PX, PY);
  vask(vp); gary(gp);
}
const PP = [540, 230];
const nBills = t => t < 9.3 ? 0 : t < 10.6 ? 6 : t < 11.6 ? 12 : 26;
function bills(t) {
  const n = nBills(t);
  for (let i = 0; i < n; i++) {
    const t0 = i < 6 ? 9.3 : i < 12 ? 10.6 : 11.6, u = clamp((t - t0 - (i % 6) * .05) / .9);
    const x = 120 + hash(i, 3) * 840, yEnd = 1290 - hash(i, 7) * 60 - Math.floor(i / 6) * 18;
    const y = lerp(-80, yEnd, eo(u));
    bill(x, y, (hash(i, 5) - .5) * 1.2 + (1 - u) * Math.sin(t * 6 + i), .8);
  }
}
const PROPS = [[15.4, 470], [16.4, 610], [16.8, 330], [16.9, 750]];
function proprios(t, s = .55) {
  PROPS.forEach(([t0, x], k) => {
    if (t < t0) return;
    const u = back(seg(q(t), t0, t0 + .3), 2.2);
    proprio(x, 1330, s * u, t, { k, sq: 1 + .15 * Math.max(0, 1 - (t - t0) * 4) });
  });
}
function world(t, gopt = {}, vopt = {}, copt = {}) {
  cloneWorld(t);
  const open = t < 8.1 ? 1 - seg(t, 7.9, 8.1) : (t > 19.4 ? popOpen(t - 19.4) : 0);
  portal(PP[0], PP[1], 150, t * 3.1, { open, sx: .9 });
  bills(t);
  board(t, 540, 560, .95);
  cloner(540, 1330, .8, t, { on: t > 9.2 && t < 12.4 ? 1 : (t > 15.2 && t < 17.2 ? 1 : 0), lid: t > 9.2 ? .35 : 0, ...copt });
  proprios(t);
  let gp = G(t, { x: 130, y: 1330, s: .9, ...gopt });
  let vp = V(t, { x: 950, y: 1330, s: .82, face: -1, ...vopt });
  if (t > 19.45) { gp = sucked(gp, t, 19.5, 19.8, PP[0], PP[1] - 200); vp = sucked(vp, t, 19.55, 19.8, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 7.6, 7.85, PP, 160); vp = spit(vp, t, 7.65, 8.0, PP, 120);
  if (vp) vask(vp); if (gp) gary(gp);
}
function shotC(t) {   // 7.5 – 12.4: the bills multiply
  const c = lerpCam(t, 7.5, 12.4, [540, 930, 1.04], [540, 900, 1.1]);
  cam(...c, 0, t > 11.6 && t < 11.85 ? 7 : 0, t);
  const tq = q(t), cheer = t > 8.1;
  world(t, { look: [.6, -.5], mouth: { ...G(t).mouth, sm: 1 }, armR: cheer ? { h: [90, -170 - Math.sin(tq * 9) * 18], bend: 30 } : { h: [60, 60], bend: 20 }, armL: cheer ? { h: [-70, -170 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, bob: cheer ? -Math.abs(Math.sin(tq * 7)) * 26 : 0, nerv: .2 },
    { look: [-.5, -.4], lid: .62, mouth: { ...V(t).mouth, sm: -.6 } });
  if (t < 11.0) tag(t, 8.3, 'DIMENSION C-2', 'COPIER-COLLER', '#ff4fa3', '#fff');
}
function shotCV(t) {   // 12.4 – 16.2: Vask, deadpan; the first landlord pops out of the cloner
  const c = lerpCam(t, 12.4, 16.2, [620, 920, 1.32], [590, 940, 1.26]);
  cam(...c);
  world(t, { look: [.6, -.5], nerv: .9 }, { look: [-.8, 0], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.6 } });
}
function shotCR(t) {   // 16.2 – 19.8: four landlords, four deposits
  let c = lerpCam(t, 16.2, 17.2, [540, 960, 1.2], [540, 930, 1.04]);
  cam(...c, 0, t > 16.8 && t < 17.1 ? 8 : 0, t);
  world(t, { look: [.5, -.8], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -130], bend: 30 }, armL: { h: [-60, -120], bend: -20 } },
    { look: [-.6, -.3], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 } });
  if (t > 17.4) { reset(); push(); translate(540, 1580); rotate(.03); scale(back(seg(q(t), 17.4, 17.65), 2)); shape(rr(-170, -36, 340, 72, 14), { fill: '#fff6e0', lw: 5 }); text('montants d’exemple', 0, 2, { font: '700 30px "Baloo 2"', fill: '#6b5f7a' }); pop(); }
}
function shotE(t) {   // 19.8 – 25.9: the deadpan payoff back home
  let c = lerpCam(t, 19.8, 22.2, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 22.2) c = lerpCam(t, 22.2, 23.6, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 21.2, 21.6));
  let gp = G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 });
  gp = spit(gp, t, 19.9, 20.15, [PX, PY], 120); if (gp) gary(gp);
  vask(V(t, { x: 840, look: t < 21.2 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 23.6 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 22.6 ? null : 260 * seg(t, 22.6, 23.4), bar = .4 * seg(t, 22.6, 23.4);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 25.9 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 25.9), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 26.2, 26.5), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 26.8, 27.1), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 260, .4); }
  const ts = back(seg(q(t), 27.2, 27.45), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Ta caution, tu as mis', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('combien de mois à la réunir ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.0) shotA(t); else if (t < 6.9) shotB(t); else if (t < 7.5) shotC1(t); else if (t < 12.4) shotC(t);
  else if (t < 16.2) shotCV(t); else if (t < 19.8) shotCR(t); else if (t < 25.9) shotE(t); else shotF(t);
  wipe(t, 7.5); wipe(t, 19.8);
  if (t < 5.0) banner(t);
  if (t < 25.9) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
