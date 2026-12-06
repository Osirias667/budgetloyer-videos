// Le Téléporteur à loyer · ép. 4 « L’avance rapide » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 32.4;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .4, subs: [[0, 1.7, ['Encore trois semaines', 'avant la paie ?']], [1.7, 3.78, ['Pas de problème :', "j'AVANCE le temps !"]]] },
  { id: 'v1', who: 'VASK', t: 4.8, subs: [[0, 1.47, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 7.9, subs: [[0, 1.1, ['Et hop !']], [1.1, 2.0, ['Jour de paie !']], [2.0, 3.24, ['Je suis RICHE !']]] },
  { id: 'v2', who: 'VASK', t: 11.5, subs: [[0, 2.3, ['Gary. T’as sauté', 'trois semaines.']], [2.3, 4.05, ['Les factures,', 'elles, non.']]] },
  { id: 'g3', who: 'GARY', t: 16.4, subs: [[0, 1.1, ['Le loyer…']], [1.1, 2.3, ["L'électricité…"]], [2.3, 3.3, ['Les courses…']], [3.3, 5.88, ['Et la télécommande :', '900 €.']]] },
  { id: 'v3', who: 'VASK', t: 23.4, subs: [[0, 1.7, ['Ou alors…']], [1.7, 4.6, ['on regardait combien', 'on peut dépenser', 'par jour jusqu’à la paie.']], [4.6, 5.82, ['Sur BudgetLoyer.com.']]] },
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
function remote(x, y, s = 1, a = 0, glow = 0, n = 21) {   // the fast-forward remote
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-90, -170, 180, 340, 40), { fill: '#7ad3c4', lw: 7, shade: () => fillOnly(rect(30, -180, 80, 360), '#4fb0a1', { boil: .3 }) });
  shape(rr(-66, -140, 132, 80, 12), { fill: '#2a2433', lw: 5 });
  text(`J-${n}`, 0, -98, { font: '400 52px VT323', fill: '#7dffb0' });
  shape(ell(0, 0, 50, 50, 28), { fill: '#e8392b', lw: 6 });
  shape([[-24, -18], [0, 0], [-24, 18]], { fill: '#fff', lw: 3 }); shape([[2, -18], [26, 0], [2, 18]], { fill: '#fff', lw: 3 });
  for (let k = 0; k < 6; k++) shape(rr(-60 + (k % 3) * 44, 70 + Math.floor(k / 3) * 44, 32, 30, 8), { fill: '#ffe066', lw: 4 });
  shape(rr(-12, -200, 24, 40, 8), { fill: '#2a2433', lw: 5 });
  if (glow > 0) { g.globalAlpha = glow; fillOnly(ell(0, -210, 90 * glow, 90 * glow, 24), '#b8fff0', { boil: .5 }); g.globalAlpha = 1; }
  pop();
}
function pedestal(x, y) {
  shape(rr(x - 130, y, 260, 150, 12), { fill: '#f6efe0', lw: 7, shade: () => fillOnly(rect(x + 50, y - 5, 90, 160), '#e2d6bd', { boil: .3 }) });
}
function paydayWorld(t) {   // dimension J-0: payday
  bands(['#ffd66b', '#ffe49a', '#fff1c9'], -1400, 1300);
  for (let k = 0; k < 14; k++) { const a = k / 14 * TAU + t * .15; stroke([[540, 520], [540 + Math.cos(a) * 1400, 520 + Math.sin(a) * 1400]], 26, { line: 'rgba(255,255,255,.25)' }); }
  shape(rect(X0, 1330, X1 - X0, 900), { fill: '#c08a55', lw: 7 });
  for (let x = -1500; x < 2800; x += 420) stroke([[x, 1330], [x - 60, 2200]], 6, { line: '#9a6a3c' });
  const n = t < 7.3 ? 21 : t < 7.9 ? Math.max(0, Math.round(21 * (1 - seg(t, 7.3, 7.85)))) : 0;
  shape(rr(300, 560, 480, 470, 22), { fill: '#fbf8f1', lw: 9 });
  shape(rr(300, 560, 480, 110, 22), { fill: '#e8392b', lw: 8 });
  text('CALENDRIER', 540, 616, { font: '800 44px "Baloo 2"', fill: '#fff' });
  text(`J-${n}`, 540, 800, { font: '400 170px Bungee', fill: n === 0 ? '#2a9d8f' : INK });
  if (n === 0) text('JOUR DE PAIE !', 540, 950, { font: '800 52px "Baloo 2"', fill: '#e8392b' });
  for (let i = 0; i < 26; i++) { if (t < 7.9) break; const u = (t - 7.9) * (120 + hash(i) * 80), x = 60 + hash(i + 9) * 960, y = 300 + (u + hash(i + 4) * 900) % 1000; fillOnly(rect(x, y, 16, 26), ['#ff4fa3', '#2a9d8f', '#e8392b', '#7dffb0'][i % 4], { boil: .2 }); }
}
const BILLS = [[16.7, 'LOYER', '650 €', 330, -.12], [17.6, 'ÉLECTRICITÉ', '70 €', 470, .1], [19.1, 'COURSES', '240 €', 300, .06], [20.4, 'TÉLÉCOMMANDE', '900 €', 420, -.05]];
function bill(x, y, label, amt, a, s = 1, big = false) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rr(-150, -70, 300, 140, 10), { fill: big ? '#ffe066' : '#fbf8f1', lw: 6 });
  text(label, 0, -26, { font: '400 40px VT323', fill: INK });
  text(amt, 0, 30, { font: '800 50px "Baloo 2"', fill: '#e8392b' });
  pop();
}
function bills(t) {
  BILLS.forEach(([t0, label, amt, x, a], i) => {
    if (t < t0) return;
    const u = clamp((t - t0) / .45), yLand = 1180 - i * 62, y = lerp(560, yLand, u * u), sq = landSq(t, t0 + .45);
    bill(x, y, label, amt, a * (1 - u * .5), (i === 3 ? 1.12 : 1) * sq, i === 3);
  });
  if (t > 21.2) { reset(); push(); translate(780, 620); rotate(.06); scale(back(seg(q(t), 21.2, 21.45), 2)); shape(rr(-170, -40, 340, 80, 14), { fill: '#fff6e0', lw: 5 }); text('montants d’exemple', 0, 2, { font: '700 30px "Baloo 2"', fill: '#6b5f7a' }); pop(); }
}
function phone(x, y, s = 1, a = 0, amount = 412, bar = 1) {
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Par jour jusqu’à', 0, -84, { font: '700 26px "Baloo 2"', fill: INK });
      text('la paie', 0, -54, { font: '700 26px "Baloo 2"', fill: INK });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, 10, { font: '800 64px "Baloo 2"', fill: '#2a9d8f' });
      shape(rr(-70, 60, 140, 22, 10), { fill: '#e6e0d4', lw: 4, shade: () => fillOnly(rect(-75, 55, 140 * bar, 30), '#ffb020', { boil: .2 }) });
      text("montant d'exemple", 0, 120, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [4.6, 6.6, 16.0, 23.0, 29.6];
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
  const out = t > 4.25 ? eo(seg(t, 4.25, 4.6)) : 0; if (out >= 1) return;
  reset(); translate(0, -300 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 4', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  push(); translate(540, 300); rotate(-.03);
  text('Sauter direct', 0, 0, { font: '800 84px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('au jour de paie ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-330, -32, 660, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça à ton pote qui attend la paie', 0, 2, { font: '800 34px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(2.6, 'zap'); ev(4.6, 'cut_silence'); ev(6.65, 'grab'); ev(6.75, 'suck'); ev(7.2, 'wipe'); ev(7.3, 'spit');
ev(7.55, 'land', { who: 'GARY' }); ev(7.7, 'land', { who: 'VASK' }); ev(7.8, 'portal_close'); ev(7.3, 'count', { d: .55 }); ev(7.9, 'ding2');
ev(15.4, 'portal_open'); ev(15.7, 'suck'); ev(16.0, 'wipe'); ev(16.1, 'spit'); ev(16.35, 'land', { who: 'GARY' });
ev(17.15, 'land', { who: 'VASK' }); ev(18.05, 'land', { who: 'VASK' }); ev(19.55, 'land', { who: 'VASK' }); ev(20.85, 'land', { who: 'VASK' }); ev(21.2, 'pop'); ev(21.9, 'gulp');
ev(24.4, 'cloth'); ev(24.7, 'ding'); ev(25.6, 'count', { d: .8 }); ev(26.5, 'ding2');
ev(29.6, 'portal_open'); ev(29.9, 'logo'); ev(30.5, 'pop'); ev(30.9, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;   // portal in the flat
function shotA(t) {   // 0 – 4.6: the fast-forward remote
  const [cx, cy, z] = lerpCam(t, 0, 4.6, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1110);
  const ff = t > 2.6 && t < 4.2;
  remote(PX - 10, 940, .9, -.08, ff ? .4 + .3 * Math.sin(t * 20) : 0, ff ? Math.max(0, 21 - Math.floor((t - 2.6) * 30)) : (t >= 4.2 ? 0 : 21));
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 250, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 4.6 – 6.6: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 4.6, 6.6, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 6.6 – 7.2: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 6.6, 7.1)), t * 4, { open: 1, sx: .9 });
  pedestal(PX, 1110);
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 6.7, 7.1, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 6.75, 7.15, PX, PY);
  vask(vp); gary(gp);
}
function shotC(t) {   // 7.2 – 16.0: dimension J-0, payday
  let c = lerpCam(t, 7.2, 11.4, [540, 960, .95], [540, 980, 1.02]);
  if (t >= 11.4 && t < 15.2) c = lerpCam(t, 11.4, 15.2, [600, 1000, 1.2], [620, 1010, 1.28]);
  if (t >= 15.2) c = lerpCam(t, 15.2, 16.0, [540, 960, 1.1], [540, 940, 1.0]);
  cam(...c); paydayWorld(t);
  const open = t < 7.8 ? 1 - seg(t, 7.6, 7.8) : (t > 15.4 ? popOpen(t - 15.4) : 0);
  const PP = [540, 330];
  portal(PP[0], PP[1], 170, t * 3.1, { open, sx: .9 });
  const tq = q(t), cheer = t > 7.9 && t < 11.4;
  let gp = G(t, { x: 300, y: 1330, s: 1.0, look: [.6, -.5], mouth: { ...G(t).mouth, sm: t > 11.6 ? -.4 : 1 }, armR: cheer ? { h: [90, -170 - Math.sin(tq * 9) * 18], bend: 30 } : { h: [60, 60], bend: 20 }, armL: cheer ? { h: [-70, -170 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, bob: cheer ? -Math.abs(Math.sin(tq * 7)) * 30 : 0, nerv: t > 13.8 ? .9 : .2, sweat: t > 14.0 ? 1 : 0 });
  let vp = V(t, { x: 820, y: 1330, s: .9, face: -1, look: t > 11.4 ? [-.6, .1] : [-.5, -.4], lid: .62, mouth: { ...V(t).mouth, sm: -.6 } });
  if (t > 15.5) { gp = sucked(gp, t, 15.55, 15.95, PP[0], PP[1] - 200); vp = sucked(vp, t, 15.6, 16.0, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 7.3, 7.55, PP, 160); vp = spit(vp, t, 7.35, 7.7, PP, 120);
  if (vp) vask(vp); if (gp) gary(gp);
  if (t < 11.4) tag(t, 8.0, 'DIMENSION J-0', 'JOUR DE PAIE', '#2a9d8f', '#fff');
}
function shotD(t) {   // 16.0 – 23.0: the skipped bills come through the portal
  const [cx, cy, z] = lerpCam(t, 16.0, 23.0, [540, 960, 1.05], [520, 980, 1.18]);
  cam(cx, cy, z, -.02); flat(t);
  portal(PX, 560, 220, t * 3.1, { open: t < 21.4 ? 1 : 1 - seg(t, 21.4, 21.8), sx: .9 });
  let gp = G(t, { x: 300, s: 1.1, look: [.3, -.7], pupil: 2.6, nerv: 1, sweat: t > 17 ? 1 + (t * 1.5) % 1 : 0, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -120], bend: 30 }, armL: { h: [-60, -110], bend: -20 } });
  gp = spit(gp, t, 16.1, 16.35, [PX, 560], 120);
  if (gp) gary(gp);
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.6, -.3], lid: .6 }));
  bills(t);
}
function shotE(t) {   // 23.0 – 29.6: the deadpan payoff
  let c = lerpCam(t, 23.0, 25.6, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 25.6) c = lerpCam(t, 25.6, 27.0, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 24.4, 24.8));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 24.4 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 28.0 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 25.6 ? null : 18 * seg(t, 25.6, 26.4), bar = .2 + .45 * seg(t, 25.6, 26.4);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1220, 1100, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 29.6 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 29.6), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 29.9, 30.2), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 30.5, 30.8), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 18, .65); }
  const ts = back(seg(q(t), 30.9, 31.15), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Toi, la paie, c’est', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('dans combien de jours ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 4.6) shotA(t); else if (t < 6.6) shotB(t); else if (t < 7.2) shotC1(t); else if (t < 16.0) shotC(t);
  else if (t < 23.0) shotD(t); else if (t < 29.6) shotE(t); else shotF(t);
  wipe(t, 7.2); wipe(t, 16.0);
  if (t < 4.6) banner(t);
  if (t < 29.6) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
