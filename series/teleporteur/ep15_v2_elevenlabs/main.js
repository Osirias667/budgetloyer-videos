// Le Téléporteur à loyer · ép. 15 « Le Gary de 2027 » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 29.9;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [ // voix ElevenLabs (flow J57520Z1UaO4w2RvtcHU, refait le 28 déc. 2026 : Julien pour Gary et Gary 2027, Léon pour Vask)
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 2.1, ['2027, c’est MON année !']], [2.1, 5.13, ['Pour vérifier…', 'je vais voir le Gary de 2027 !']]] },
  { id: 'v1', who: 'VASK', t: 5.8, subs: [[0, .93, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 7.55, subs: [[0, .78, ['Et hop !']], [.78, 1.96, ['… Attends.', 'C’est moi, ça ?']]] },
  { id: 'h1', who: 'GARY 2027', t: 9.6, subs: [[0, .9, ['Salut, moi.']], [.9, 2.36, ['T’as encore construit', 'une machine ?']]] },
  { id: 'v2', who: 'VASK', t: 12.2, subs: [[0, .55, ['Gary.']], [.55, 1.57, ['Il habite', 'dans un carton.']]] },
  { id: 'h2', who: 'GARY 2027', t: 14.6, subs: [[0, 1.04, ['Mes résolutions ?']], [1.04, 1.7, ['Toutes ratées.']], [1.7, 3.88, ['Et je viens chercher…', 'le loyer de janvier.']]] },
  { id: 'g3', who: 'GARY', t: 18.72, subs: [[0, .65, ['Attends…']], [.65, 2.3, ['s’il est fauché', 'en 2027…']], [2.3, 3.05, ['alors moi aussi ?!']]] },
  { id: 'v3', who: 'VASK', t: 22.1, subs: [[0, .8, ['Ou alors…']], [.8, 3.2, ['on se fixe un objectif', 'd’épargne pour 2027.']], [3.2, 4.37, ['Sur BudgetLoyer.com.']]] },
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
// fairy lights along the top of the wall + a small Christmas tree (Christmas Day)
function lights(t) {
  const pts = []; for (let x = -200; x <= 1300; x += 20) pts.push([x, 110 + Math.sin(x / 120) * 26 + 30]);
  stroke(pts, 4, { line: '#3d3150' });
  const cols = ['#ff5a5a', '#ffe066', '#5ad1ff', '#7be07b', '#ff9de2'];
  for (let i = 0, x = -180; x <= 1300; x += 80, i++) {
    const y = 110 + Math.sin(x / 120) * 26 + 46, on = (Math.floor(t * 3) + i) % 3 !== 0;
    shape(ell(x, y, 11, 15, 10), { fill: on ? cols[i % 5] : '#6d607e', lw: 4 });
  }
}
function tree(x, y, t) {
  shape(rr(x - 26, y - 70, 52, 70, 6), { fill: '#8a5a32', lw: 6 });
  shape(rr(x - 60, y - 40, 120, 50, 8), { fill: '#d94b3b', lw: 6 });
  for (let k = 0; k < 3; k++) { const w = 200 - k * 50, yy = y - 60 - k * 120; shape([[x - w, yy], [x + w, yy], [x, yy - 200]], { fill: k % 2 ? '#3fa66a' : '#2f8f59', lw: 7 }); }
  const cols = ['#ff5a5a', '#ffe066', '#5ad1ff'];
  for (let i = 0; i < 9; i++) { const yy = y - 90 - (i % 3) * 120 - Math.floor(i / 3) * 18, xx = x + (hash(i + 5) - .5) * (220 - (i % 3) * 90); shape(ell(xx, yy, 13, 13, 10), { fill: cols[(i + Math.floor(t * 2)) % 3], lw: 4 }); }
  push(); translate(x, y - 470); rotate(Math.sin(t * 2) * .05);
  shape([[0, -40], [11, -12], [40, -12], [16, 6], [26, 36], [0, 18], [-26, 36], [-16, 6], [-40, -12], [-11, -12]], { fill: '#ffe066', lw: 5 });
  pop();
}
// Gary's cardboard sign « 2027 = MON ANNÉE »
function sign2027(x, y, a = 0, s = 1) {
  push(); translate(x, y); rotate(a); scale(s);
  stroke([[0, 40], [0, 260]], 12, { line: '#8a5a32' });
  shape(rr(-170, -90, 340, 150, 10), { fill: '#e2c08f', lw: 7, shade: () => fillOnly(rect(80, -95, 100, 160), '#cfa874', { boil: .3 }) });
  text('2027', 0, -38, { font: '400 64px Bungee', fill: '#e8392b' });
  text('= MON ANNÉE', 0, 26, { font: '800 40px "Baloo 2"', fill: INK });
  pop();
}
// the time machine: a ring on legs with a date counter
function machine(x, y, t, n = '2026') {
  shape(rr(x - 230, y + 300, 460, 70, 16), { fill: '#6b5f7a', lw: 7 });
  stroke([[x - 160, y + 300], [x - 120, y + 200]], 14); stroke([[x + 160, y + 300], [x + 120, y + 200]], 14);
  stroke(ell(x, y, 250, 275, 40), 30, { line: '#3a3340' }); stroke(ell(x, y, 250, 275, 40), 16, { line: '#8e86a0' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; shape(ell(x + Math.cos(a) * 250, y + Math.sin(a) * 275, 14, 14, 10), { fill: (Math.floor(t * 4) + i) % 2 ? '#9dffb0' : '#ffe066', lw: 4 }); }
  shape(rr(x - 120, y + 315, 240, 40, 8), { fill: '#241339', lw: 5 });
  text(n, x, y + 337, { font: '400 36px VT323', fill: '#9dffb0' });
}
// the cardboard box Gary 2027 lives in (callback to ép. 1 : « C'est un carton. »)
function carton(x, y, s = 1, front = true) {
  push(); translate(x, y); scale(s);
  if (!front) { shape([[-150, -180], [150, -180], [190, -240], [-110, -240]], { fill: '#c9955c', lw: 6 }); pop(); return; }
  shape(rect(-150, -180, 300, 180), { fill: '#d9a86c', lw: 7, shade: () => fillOnly(rect(60, -185, 100, 190), '#c08f55', { boil: .3 }) });
  shape([[-150, -180], [-200, -250], [-90, -250], [-40, -180]], { fill: '#e7bd86', lw: 6 });
  shape([[150, -180], [200, -250], [90, -250], [40, -180]], { fill: '#e7bd86', lw: 6 });
  text('MAISON', 0, -100, { font: '800 44px "Baloo 2"', fill: '#7a4a22' });
  text('2027', 0, -52, { font: '400 32px Bungee', fill: '#7a4a22' });
  pop();
}
// faded palette for Gary 2027 (same Gary, one year later, broke)
const P27 = { helm: '#9b8f86', helmS: '#7a6f66', vest: '#8f8778', vestS: '#706959', shorts: '#8d8a80', shortsS: '#6e6b62', shoe: '#6f6a66', shoeS: '#55504c', shirt: '#d8d2c4' };
function withPal(P, fn) { const old = {}; for (const k in P) { old[k] = PAL[k]; PAL[k] = P[k]; } fn(); Object.assign(PAL, old); }
function bandage(x, y, s) { push(); translate(x, y); scale(s); rotate(-.4); shape(rr(-46, -13, 92, 26, 6), { fill: '#fff0d8', lw: 5 }); stroke([[-12, -13], [-12, 13]], 3, { line: '#c9b393' }); stroke([[12, -13], [12, 13]], 3, { line: '#c9b393' }); pop(); }
// list of resolutions, crossed out one by one
const RES = [[15.05, 'Économiser'], [15.5, 'Plus de machines'], [15.95, 'Faire un budget']];
function resolutions(t, x, y) {
  push(); translate(x, y); rotate(-.04);
  shape(rect(-330, 0, 660, 440), { fill: '#fffdf6', lw: 8, shade: () => { for (let k = 0; k < 6; k++) stroke([[-300, 150 + k * 60], [300, 150 + k * 60]], 2, { line: '#bcd4f0' }); } });
  text('RÉSOLUTIONS 2027', 0, 58, { font: '400 48px Bungee', fill: '#2a52a8' });
  RES.forEach(([t0, txt], i) => {
    const yy = 160 + i * 92;
    text('• ' + txt, -280, yy, { font: '800 50px "Baloo 2"', fill: INK, align: 'left' });
    const u = seg(t, t0, t0 + .18);
    if (u > 0) { stroke([[-290, yy - 4], [-290 + 560 * u, yy + 6]], 9, { line: '#e8392b' }); if (u >= 1) text('RATÉ', 250, yy - 2, { font: '400 36px Bungee', fill: '#e8392b' }); }
  });
  pop();
}
// the rent bill Gary 2027 hands over
function rentBill(x, y, a = 0, s = 1) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rect(-210, -150, 420, 300), { fill: '#fffdf6', lw: 7 });
  fillOnly(rect(-205, -145, 410, 70), '#e8392b', { boil: .2 });
  text('LOYER', 0, -108, { font: '400 50px Bungee', fill: '#fff' });
  text('Janvier 2027', 0, -24, { font: '800 46px "Baloo 2"', fill: INK });
  text('À PAYER', 0, 50, { font: '400 54px Bungee', fill: '#e8392b' });
  text('par : Gary 2026', 0, 112, { font: '800 32px "Baloo 2"', fill: '#6b5f7a' });
  pop();
}
function phone(x, y, s = 1, a = 0, k = 1) {   // objectif d'épargne 2027
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Objectif', 0, -92, { font: '800 34px "Baloo 2"', fill: INK }); text('d’épargne', 0, -54, { font: '800 34px "Baloo 2"', fill: INK });
      text('2027', 0, 10, { font: '400 66px Bungee', fill: '#2a9d8f' });
      text(`${Math.round(10 * k)} %`, 0, 62, { font: '800 30px "Baloo 2"', fill: '#6b5f7a' });
      fillOnly(rr(-92, 94, 184, 13, 6), '#e6e0d4', { boil: .1 }); fillOnly(rr(-92, 94, Math.max(13, 184 * .1 * k), 13, 6), '#2a9d8f', { boil: .1 });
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
const WHO = { GARY: '#ef5b3f', 'GARY 2027': '#8f8778', VASK: '#2a9d8f' };
const CUTS = [5.6, 7.4, 12.0, 14.4, 18.6, 21.9, 27.5];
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
  const out = t > 5.25 ? eo(seg(t, 5.25, 5.6)) : 0; if (out >= 1) return;
  reset(); translate(0, -360 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 15', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Il va voir le Gary de 2027…', 0, 0, { font: '800 70px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('pour savoir s’il est riche', 0, 86, { font: '800 60px "Baloo 2"', fill: '#ffe066', outlineW: 14 });
  pop();
  push(); translate(540, 470); shape(rr(-460, -34, 920, 68, 34), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui dit « 2027, c’est mon année »', 0, 2, { font: '800 32px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who === 'GARY 2027' ? 'GARY' : v.who });
ev(.15, 'pop'); ev(2.3, 'squeeze');
ev(5.6, 'wipe'); ev(7.4, 'portal_open'); ev(7.7, 'pop'); ev(8.25, 'pop'); ev(8.45, 'grab');
ev(12.0, 'cut_silence'); ev(14.4, 'wipe');
RES.forEach(([t0]) => { ev(t0, 'pop'); ev(t0 + .05, 'ding'); });
ev(17.4, 'paper', { d: .6 }); ev(17.6, 'ding2'); ev(18.6, 'cut_silence'); ev(21.2, 'gulp');
ev(21.9, 'wipe'); ev(23.4, 'cloth'); ev(23.8, 'ding'); ev(24.1, 'count', { d: .8 }); ev(25.0, 'ding2');
ev(27.5, 'portal_open'); ev(27.8, 'logo'); ev(28.3, 'pop'); ev(28.6, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
function room(t) { flat(t); lights(t); }
function G27(t, o = {}) {
  const m = talk('GARY 2027', t), tq = q(t);
  return { x: 760, y: FLOOR, s: 1.0, face: -1, t, nerv: .1, look: [-.5, -.2], blink: blinkAt(tq, [10.9, 16.6, 20.2]), mouth: { o: m.o * 1.1, w: m.w, sm: -.5 }, armR: { h: [-30, 80], bend: 16 }, armL: { h: [30, 80], bend: -16 }, sq: 1, headTilt: m.talking ? (m.o - .3) * .1 : -.06, ...o };
}
function gary27(P) {
  withPal(P27, () => gary(P));
  const s = P.s ?? 1, f = P.face ?? 1;
  bandage(P.x + (-40 * f) * s, P.y - 395 * s, .8 * s);
}
const PX = 650, PY = 760;
function shotA(t) {   // 0 – 5.6: Gary, sign « 2027 = MON ANNÉE », the machine
  const [cx, cy, z] = lerpCam(t, 0, 5.6, [560, 1020, 1.08], [540, 980, 1.16]);
  cam(cx, cy, z); room(t);
  machine(PX, PY, t, '2026');
  portal(PX, PY, 150, t * 2, { open: .35 + .1 * Math.sin(t * 4), sx: .9 });
  const tq = q(t), hop = Math.abs(Math.sin(tq * 5)) * 12;
  gary(G(t, { x: 190, bob: -hop, look: [.4, -.5], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [70, -150], bend: 20 }, armL: { h: [-40, 100], bend: -20 }, nerv: .4 }));
  sign2027(335, 700 - hop, -.06 + Math.sin(tq * 5) * .03, .9);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .1], lid: .62, mouth: { ...V(t).mouth, sm: -.2 } }));
}
function shotB(t) {   // 5.6 – 7.4: Vask, flat question
  const [cx, cy, z] = lerpCam(t, 5.6, 7.4, [860, 830, 2.2], [860, 825, 2.35]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.8, .3], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.5 } }));
}
function shotC(t) {   // 7.4 – 12.0: the portal opens, Gary 2027 comes out, in his box
  const [cx, cy, z] = lerpCam(t, 7.4, 12.0, [560, 960, 1.0], [600, 980, 1.1]);
  cam(cx, cy, z, 0, t > 8.4 && t < 8.6 ? 9 : 0, t); room(t);
  machine(PX, PY, t, t < 7.7 ? '2026' : '2027');
  const op = popOpen(t - 7.4);
  portal(PX, PY, 250, t * 3.1, { open: t < 9.2 ? op : Math.max(0, 1 - seg(t, 9.2, 9.6)), sx: .9 });
  const P27_ = spit(G27(t, { x: 660, y: FLOOR - 95 }), t, 8.0, 8.4, [PX, PY - 100], 220);
  if (P27_) { carton(660, FLOOR, 1.0, false); gary27(P27_); carton(660, FLOOR + 10, 1.0); }
  const shock = t > 8.4;
  gary(G(t, { x: 230, look: shock ? [.9, -.2] : [.6, -.6], pupil: shock ? 2.4 : undefined, nerv: shock ? .7 : .3, mouth: { ...G(t).mouth, sm: shock ? -.6 : 1 }, armR: { h: shock ? [30, -130] : [60, 100], bend: 20 }, armL: { h: [-30, 100], bend: -20 } }));
  vask(V(t, { x: 980, s: .85, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .6 }));
  if (t > 7.7) tag(t, 7.7, 'SAUT_TEMPOREL', '1er janvier 2027', '#241339', '#9dffb0');
}
function shotC2(t) {   // 12.0 – 14.4: Vask, deadpan « Il habite dans un carton. »
  const [cx, cy, z] = lerpCam(t, 12.0, 14.4, [880, 830, 1.9], [880, 825, 2.05]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.9, .4], lid: .64, brow: -.2, mouth: { ...V(t).mouth, sm: -.4 } }));
}
function shotD(t) {   // 14.4 – 18.6: Gary 2027 and his resolutions, then the rent bill
  const [cx, cy, z] = lerpCam(t, 14.4, 18.6, [560, 900, 1.0], [560, 900, 1.06]);
  cam(cx, cy, z); room(t);
  resolutions(t, 540, 230);
  const give = eo(seg(t, 17.3, 17.7));
  carton(700, FLOOR, 1.0, false);
  gary27(G27(t, { x: 700, y: FLOOR - 95, armR: { h: [lerp(-30, 150, give), lerp(80, -60, give)], bend: 16 } }));
  carton(700, FLOOR + 10, 1.0);
  gary(G(t, { x: 250, look: give > 0 ? [.6, .1] : [.5, -.9], nerv: .4 + .4 * give, sweat: t > 16 ? 1 + (t * 1.7) % 1 : undefined, mouth: { o: 0, w: .7, sm: -.7 } }));
  if (give > 0) rentBill(lerp(620, 475, give), lerp(1000, 740, give), -.1, .5 + .25 * give);
}
function shotE(t) {   // 18.6 – 21.9: Gary's realisation (end of the no-brand cut)
  const [cx, cy, z] = lerpCam(t, 18.6, 21.9, [380, 900, 1.7], [380, 880, 1.95]);
  cam(cx, cy, z, 0, t > 21.0 && t < 21.2 ? 7 : 0, t); room(t);
  gary(G(t, { x: 380, look: t < 20.6 ? [.4, -.8] : [.2, -.2], pupil: 2.3, nerv: .5 + .5 * seg(t, 19.5, 21.2), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -1 }, armR: { h: [30, -140], bend: 20 }, armL: { h: [-30, -140], bend: -20 } }));
}
function shotF(t) {   // 21.9 – 27.5: Vask, the BudgetLoyer line + phone
  let c = lerpCam(t, 21.9, 23.2, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 23.2) c = lerpCam(t, 23.2, 24.4, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); room(t);
  const up = eo(seg(t, 22.9, 23.3));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: t > 26 ? .3 : -.7 }, nerv: .5, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 22.9 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 26.6 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 23.6, 24.6));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotG(t) {   // 27.5 – end: end card through the portal
  const T = 27.5;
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
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, ta résolution', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('argent pour 2027 ?', 0, 38, { font: '800 64px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.6) shotA(t); else if (t < 7.4) shotB(t); else if (t < 12.0) shotC(t); else if (t < 14.4) shotC2(t); else if (t < 18.6) shotD(t); else if (t < 21.9) shotE(t); else if (t < 27.5) shotF(t); else shotG(t);
  wipe(t, 5.6, .2); wipe(t, 14.4, .2); wipe(t, 21.9, .2);
  if (t < 5.6) banner(t);
  if (t < 27.5) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
