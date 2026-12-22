// Le Téléporteur à loyer · ép. 13 « La dimension des charges » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 27.4;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.84, ['380 € de charges ?']], [1.84, 2.95, ['Pas de problème :']], [2.95, 4.8, ['je file dans la dimension', 'des CHARGES !']]] },
  { id: 'v1', who: 'VASK', t: 5.6, subs: [[0, 1.5, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 8.3, subs: [[0, 1.85, ['L’ascenseur :', '90 € !']], [1.85, 3.82, ['La plante du hall :', '40 € !']], [3.82, 5.6, ['Le pigeon du toit…', '250 € !']]] },
  { id: 'v2', who: 'VASK', t: 14.8, subs: [[0, .75, ['Gary.']], [.75, 2.1, ['On a pas d’ascenseur.']]] },
  { id: 'g3', who: 'GARY', t: 17.8, subs: [[0, .9, ['Pas d’ascenseur ?!']], [.9, 2.0, ['Mais… pourquoi', 'on le paie ?!']]] },
  { id: 'v4', who: 'VASK', t: 20.7, subs: [[0, .8, ['Ou alors…']], [.8, 2.1, ['on se fixe', 'un repère Charges.']], [2.1, 3.7, ['Sur BudgetLoyer.com.']]] },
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
// CHARGE-O-SCOPE: the machine that dives into the world of service charges
function scope(x, y, s = 1, t = 0, { on = 0 } = {}) {
  push(); translate(x, y); scale(s);
  const tq = q(t); translate(on ? Math.sin(tq * 30) * 3 : 0, 0);
  for (const sx of [-1, 1]) { stroke([[sx * 70, -300], [sx * 100, -372]], 7); shape(ell(sx * 100, -380, 17, 17, 14), { fill: on && Math.floor(tq * 8) % 2 ? '#ffe066' : '#ff8a3c', lw: 5 }); }
  shape(rr(-170, -300, 340, 300, 22), { fill: '#ffd7a8', lw: 7, shade: () => fillOnly(rect(70, -310, 120, 320), '#f2b878', { boil: .3 }) });
  shape(rr(-120, -262, 120, 150, 8), { fill: '#fffdf6', lw: 5 });
  for (let k = 0; k < 4; k++) stroke([[-102, -228 + k * 28], [-18 - (k % 2) * 26, -228 + k * 28]], 5, { line: '#8a7f99' });
  stroke(ell(52, -200, 52, 52, 24), 9); stroke([[90, -162], [140, -116]], 16); shape(ell(52, -200, 44, 44, 20), { fill: 'rgba(160,220,255,.55)', lw: 0, stroke: false });
  shape(rr(-150, -96, 300, 78, 10), { fill: '#1f2a33', lw: 5 });
  text(on ? '380 €' : 'CHARGES ?', 0, -55, { font: '400 60px VT323', fill: on ? '#ffb070' : '#ffd36e' });
  pop();
}
// the receipt that pours out of the machine
function receipt(x, y, t, t0, len = 230) {
  const u = eo(seg(t, t0, t0 + .9)); if (u <= 0) return;
  const h = len * u;
  shape(rect(x - 70, y, 140, h), { fill: '#fffdf6', lw: 5, shade: () => { for (let k = 0; k * 28 + 30 < h; k++) stroke([[x - 50, y + 24 + k * 28], [x + 30 - (k % 3) * 20, y + 24 + k * 28]], 4, { line: '#8a7f99' }); } });
  if (h > 170) text('380 €', x, y + h - 30, { font: '400 40px Bungee', fill: '#e8392b' });
}
// —— the world of charges ——
function lift(x, y, t, fall = 0) {   // a lift that turns out to be painted cardboard: it spins and shows its back
  const w = 240, h = 470, back_ = fall > .5;
  push(); translate(x, y); scale(Math.max(.04, Math.abs(Math.cos(fall * Math.PI))), 1);
  if (!back_) {
    shape(rect(-w / 2 - 20, -h - 30, w + 40, h + 30), { fill: '#9aa3b5', lw: 8 });
    shape(rect(-w / 2, -h, w / 2 - 3, h), { fill: '#c8d0dc', lw: 6 }); shape(rect(3, -h, w / 2 - 3, h), { fill: '#c8d0dc', lw: 6 });
    shape(rr(-50, -h + 14, 100, 40, 12), { fill: '#1f2a33', lw: 5 }); text('▲▼', 0, -h + 34, { font: '700 30px "Baloo 2"', fill: '#ff6a3c' });
    text('ASCENSEUR', 0, -h + 92, { font: '800 30px "Baloo 2"', fill: INK });
  } else {
    shape(rect(-w / 2 - 20, -h - 30, w + 40, h + 30), { fill: '#c9955a', lw: 8, shade: () => { for (let k = 0; k < 9; k++) stroke([[-w / 2 - 10, -h + k * 55], [w / 2 + 10, -h + k * 55 + 6]], 3, { line: '#b07d45' }); } });
    shape(rect(-w / 2 - 20, -h / 2 - 22, w + 40, 44), { fill: '#e9e1c8', lw: 4 });
    push(); rotate(-.12); text('CARTON', 0, -h / 2 - 90, { font: '800 48px "Baloo 2"', fill: '#6e4a22' }); pop();
    stroke([[-30, -50], [0, -20], [30, -50]], 6, { line: '#6e4a22' });
  }
  pop();
}
function plant(x, y, t) {
  const tq = q(t), sw = Math.sin(tq * 2.4) * .06;
  for (let k = 0; k < 7; k++) { const a = -1.9 + k * .46 + sw; push(); translate(x, y - 150); rotate(a + Math.PI / 2); shape(spline([[0, 0], [-26, -80], [0, -190], [26, -80]]), { fill: k % 2 ? '#3fa66a' : '#58c07f', lw: 5 }); pop(); }
  shape(spline([[x - 85, y - 160], [x + 85, y - 160], [x + 65, y], [x - 65, y]]), { fill: '#d4673f', lw: 7, shade: () => fillOnly(rect(x + 20, y - 170, 80, 180), '#b3523b', { boil: .3 }) });
}
function pigeon(x, y, s, t, { fly = 0 } = {}) {
  const tq = q(t), bob = Math.abs(Math.sin(tq * 5)) * 6, fl = Math.sin(tq * 40) * fly;
  push(); translate(x, y - bob); scale(s);
  for (const lx of [-14, 14]) stroke([[lx, -10], [lx, 18], [lx + 10, 22]], 5, { line: '#e8912a' });
  shape(spline([[-70, -40], [-40, -78], [20, -80], [60, -46], [40, -8], [-30, -6]]), { fill: '#9aa0b4', lw: 6, shade: () => fillOnly(rect(-10, -60, 80, 60), '#7f869c', { boil: .3 }) });
  shape(spline([[-30, -52], [10, -64 - fl * 40], [30, -40]]), { fill: '#80879e', lw: 5 });
  shape(ell(58, -96, 30, 28, 16), { fill: '#a9afc2', lw: 6 }); shape(ell(48, -78, 14, 8, 10), { fill: '#6fbf9e', lw: 0, stroke: false });
  shape([[84, -100], [110, -92], [84, -86]], { fill: '#e8912a', lw: 4 });
  eye(64, -104, 9, 9, { look: [.6, 0], lid: .05, pupil: 4, skin: '#a9afc2', lw: 4 });
  pop();
}
function priceTag(x, y, label, t, t0) {
  if (t < t0) return;
  const k = back(seg(q(t), t0, t0 + .22), 2.4), sw = Math.sin((t - t0) * 6) * .12 * Math.exp(-(t - t0) * 1.5);
  push(); translate(x, y); rotate(sw); scale(k || .001);
  stroke([[0, -70], [0, -30]], 4);
  shape(spline([[-80, -30], [80, -30], [100, 10], [80, 50], [-80, 50], [-100, 10]]), { fill: '#ffe066', lw: 6 });
  dot(-70, 10, 8, INK);
  text(label, 8, 12, { font: '400 46px Bungee', fill: '#e8392b' });
  pop();
}
const TAGS = [[9.25, 90], [11.5, 40], [13.2, 250]];
const TOTAL = t => TAGS.filter(v => t >= v[0]).reduce((a, v) => a + v[1], 0);
function board(t, x = 610, y = 470, s = .84) {
  push(); translate(x, y); scale(s);
  for (const px of [-200, 200]) stroke([[px, -500], [px, -180]], 8);
  shape(rr(-350, -190, 700, 356, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-350, -190, 700, 92, 26), { fill: '#e8792b', lw: 8 });
  text('TOUT EST EN CHARGES', 0, -143, { font: '800 46px "Baloo 2"', fill: '#fff' });
  const n = TOTAL(t), tj = [...TAGS].filter(v => v[0] <= t).map(v => v[0]).pop() ?? 0, kk = n ? 1 + .22 * Math.max(0, 1 - (t - tj) * 5) : 1;
  push(); scale(kk); text(`${n} €`, 0, 4, { font: '400 140px Bungee', fill: n >= 380 ? '#e8392b' : n ? '#e8912a' : '#9a8fa8' }); pop();
  text('total des charges', 0, 96, { font: '800 50px "Baloo 2"', fill: INK });
  text('montants d’exemple', 0, 140, { font: '700 26px "Baloo 2"', fill: '#6b5f7a' });
  pop();
}
function phone(x, y, s = 1, a = 0, k = 1) {   // « Repère Charges »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Repère', 0, -92, { font: '800 34px "Baloo 2"', fill: INK }); text('Charges', 0, -54, { font: '800 34px "Baloo 2"', fill: INK });
      text(`${Math.round(32 * k)} €`, 0, 12, { font: '400 66px Bungee', fill: '#2a9d8f' });
      text('par mois', 0, 62, { font: '800 28px "Baloo 2"', fill: '#6b5f7a' });
      fillOnly(rr(-92, 94, 184, 13, 6), '#e6e0d4', { boil: .1 }); fillOnly(rr(-92, 94, Math.max(13, 184 * .6 * k), 13, 6), '#2a9d8f', { boil: .1 });
      text('380 € ÷ 12 mois ≈ 32 €', 0, 134, { font: '700 19px "Baloo 2"', fill: '#6b5f7a' });
      text("montants d'exemple", 0, 168, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.4, 7.4, 14.6, 17.6, 20.4, 25.0];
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
  const out = t > 5.0 ? eo(seg(t, 5.0, 5.35)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 13', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Il paie 380 € de charges…', 0, 0, { font: '800 74px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('mais pour QUOI ?', 0, 92, { font: '800 88px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-410, -32, 820, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au coloc qui paie sans lire', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(2.4, 'zap'); ev(2.5, 'printer', { d: .9 }); ev(4.0, 'ding2'); ev(5.4, 'cut_silence'); ev(7.45, 'grab'); ev(7.5, 'suck'); ev(8.0, 'wipe');
TAGS.forEach(([t0], i) => { ev(t0, 'pop'); ev(t0 + .05, i === 2 ? 'ding2' : 'ding'); });
ev(13.3, 'coo'); ev(13.25, 'logo');
ev(15.55, 'squeeze'); ev(15.95, 'land', { who: 'VASK' }); ev(16.1, 'paper', { d: .7 });
ev(17.6, 'grab'); ev(18.3, 'gulp'); ev(19.9, 'pop');
ev(20.2, 'suck'); ev(20.4, 'wipe'); ev(21.6, 'cloth'); ev(22.0, 'ding'); ev(22.3, 'count', { d: .8 }); ev(23.2, 'ding2');
ev(25.0, 'portal_open'); ev(25.3, 'logo'); ev(25.8, 'pop'); ev(26.1, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 5.4: the machine prints the charges
  const [cx, cy, z] = lerpCam(t, 0, 5.4, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 265, t * 3.1, { open: 1, sx: .95 });
  pedestal(PX, 1110);
  scope(PX, 1110, .62, t, { on: t > 2.4 || t < .1 ? 1 : 0 });
  receipt(PX, 1120, t, 2.5, 200);
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
}
function shotB(t) {   // 5.4 – 7.4: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 5.4, 7.4, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.4 – 8.0: the portal swells
  const u = seg(t, 7.4, 8.0);
  cam(560, lerp(990, 940, u), lerp(1.2, 1.05, u), Math.sin(t * 34) * .018, 8 + 14 * u, t); flat(t);
  portal(PX, PY, 250 * (1 + 1.1 * ei(u)), t * 5, { open: 1, sx: .95 });
  pedestal(PX, 1110); scope(PX, 1110, .62, t, { on: 1 });
  const tq = q(t);
  vask(V(t, { x: 860, look: [-.4, -.6], lid: .25, mouth: { o: .4, w: .7, sm: -.8 }, lean: -.1 * Math.sin(tq * 14), holdR: 'mug', armR: { h: [40, 100], bend: 44 } }));
  gary(G(t, { x: 250, look: [.6, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [80, -170 + Math.sin(tq * 20) * 16], bend: 30 }, armL: { h: [-60, -170], bend: -30 }, nerv: 1 }));
}
// the stairwell of the dimension of charges
function hall(t) {
  fillOnly(rect(X0, -1400, X1 - X0, 2800), '#e7b25a', { boil: 0 });
  for (let x = -1500; x < 2800; x += 140) fillOnly(rect(x, -1400, 60, 2740), '#dca54d', { boil: 0 });
  for (let i = 0; i < 14; i++) { const x = hash(i + 3) * 1300 - 110, y = -60 + hash(i + 40) * 900, tw = .5 + .5 * Math.sin(t * 4 + i * 2); text('€', x, y, { font: `800 ${Math.round(30 + 20 * tw)}px "Baloo 2"`, fill: '#c98e36' }); }
  shape(rect(X0, 1320, X1 - X0, 900), { fill: '#8c8f99', lw: 7 });
  for (let k = 0; k < 5; k++) stroke([[X0, 1370 + k * 70 + k * k * 10], [X1, 1370 + k * 70 + k * k * 10]], 4, { line: '#757884' });
}
function world(t, gopt = {}, vopt = {}, { fall = 0 } = {}) {
  hall(t);
  board(t);
  lift(150, 1325, t, fall);
  pigeon(160, 822 - (fall > .5 ? 0 : 0), .95, t, {});
  plant(545, 1325, t);
  TAGS.forEach(([t0, v], i) => priceTag([165, 545, 160][i], [1185, 1100, 650][i], `${v} €`, t, t0));
  gary(G(t, { x: 360, y: 1340, s: .9, ...gopt }));
  vask(V(t, { x: 780, y: 1340, s: .80, face: -1, ...vopt }));
}
const jolt = t => TAGS.some(([j]) => t > j && t < j + .16) ? 10 : 0;
function shotC(t) {   // 8.0 – 14.6: the lift, the plant, the pigeon; the total climbs
  const c = lerpCam(t, 8.0, 14.6, [540, 925, 1.0], [540, 915, 1.04]);
  cam(...c, 0, jolt(t), t);
  const tq = q(t), win = t > 13.2;
  world(t, { look: [-.4, -.7], bob: -Math.abs(Math.sin(tq * 7)) * (win ? 26 : 10), mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [90, -150 - Math.sin(tq * 9) * 18], bend: 30 }, armL: { h: [-70, -160 + Math.sin(tq * 9) * 18], bend: -30 }, nerv: .5 },
    { look: [-.4, -.5], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.5 } });
  if (t < 10.3) tag(t, 8.25, 'DIMENSION CH-380', 'TOUT SE PAIE EN CHARGES', '#241339', '#ffb070');
}
function shotD(t) {   // 14.6 – 17.6: « On a pas d'ascenseur. » — the lift was cardboard
  const c = lerpCam(t, 14.6, 17.6, [420, 1000, 1.18], [400, 1010, 1.24]);
  const fall = ei(seg(t, 15.55, 15.95));
  cam(...c, 0, t > 15.95 && t < 16.15 ? 9 : 0, t);
  const tq = q(t);
  world(t, { look: fall > .5 ? [-.9, .3] : [.6, -.4], pupil: fall > .5 ? 2.4 : undefined, nerv: fall > .5 ? 1 : .5, mouth: { o: fall > .5 ? .6 : 0, w: 1, sm: -.6 } },
    { look: t < 15.4 ? [-.8, -.1] : [-.9, .2], lid: .62, brow: -.3, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.45 } }, { fall });
}
function shotCG(t) {   // 17.6 – 20.4: Gary, close-up, outraged
  const c = lerpCam(t, 17.6, 20.4, [440, 1010, 1.75], [440, 1005, 1.95]);
  cam(...c, 0, t < 18.2 ? 6 : 0, t); hall(t);
  const tq = q(t), u = back(seg(tq, 18.7, 19.0), 2);
  gary(G(t, { x: 440, y: 1340, s: 1.15, look: t < 18.5 ? [-.6, -.2] : [.3, -.6], pupil: 2.2, nerv: 1, sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -1 }, armR: { h: [80, -140 + Math.sin(tq * 12) * 14], bend: 30 }, armL: { h: [-80, -140 - Math.sin(tq * 12) * 14], bend: -30 } }));
  if (u > 0) priceTag(560, 800, '380 €', t, 18.7);
}
function shotE(t) {   // 20.4 – 25.0: the deadpan payoff
  let c = lerpCam(t, 20.4, 22.0, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 22.0) c = lerpCam(t, 22.0, 23.1, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); flat(t);
  const up = eo(seg(t, 21.6, 22.0));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: t > 23.8 ? .3 : -.7 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 21.6 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 24.0 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 22.3, 23.1));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 25.0 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 25.0), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 25.2, 25.5), 2.2);
  if (s > 0) {
    reset(); translate(540, 400); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 25.6, 25.9), 2);
  if (ps > 0) { reset(); phone(540, 930, 1.25 * ps, .04 + Math.sin(t * 2) * .02, 1); }
  const ts = back(seg(q(t), 25.85, 26.1), 2);
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, tes charges :', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('combien par an ?', 0, 38, { font: '800 64px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.4) shotA(t); else if (t < 7.4) shotB(t); else if (t < 8.0) shotC1(t); else if (t < 14.6) shotC(t);
  else if (t < 17.6) shotD(t); else if (t < 20.4) shotCG(t); else if (t < 25.0) shotE(t); else shotF(t);
  wipe(t, 8.0); wipe(t, 20.4, .2);
  if (t < 5.4) banner(t);
  if (t < 25.0) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
