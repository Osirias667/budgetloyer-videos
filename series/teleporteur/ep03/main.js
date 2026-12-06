// Le Téléporteur à loyer · ép. 3 « Le rétrécisseur » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 29.4;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .4, subs: [[0, 1.85, ["Le loyer, c'est", 'au mètre carré ?']], [1.85, 3.5, ['Alors je RÉTRÉCIS', "l'appart !"]]] },
  { id: 'v1', who: 'VASK', t: 4.5, subs: [[0, 1.8, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 7.6, subs: [[0, 1.15, ['Tadaaa !']], [1.15, 2.45, ['Trois mètres carrés !']], [2.45, 4.0, ['Le loyer va fondre !']]] },
  { id: 'v2', who: 'VASK', t: 11.8, subs: [[0, 2.5, ['Gary. Ton pied est', 'dans ma tasse.']]] },
  { id: 'g3', who: 'GARY', t: 15.0, subs: [[0, 1.85, ['Lettre du proprio…']], [1.85, 3.65, ['Loyer : inchangé.']], [3.65, 5.4, ['Plus la machine.']]] },
  { id: 'v3', who: 'VASK', t: 20.9, subs: [[0, 1.95, ['Ou alors…']], [1.95, 3.55, ['on regardait', "ce qu'il nous reste."]], [3.55, 5.0, ['Sur BudgetLoyer.com.']]] },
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
function shrinker(x, y, s = 1, a = 0, glow = 0) {   // the shrink ray
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-150, -50, 230, 100, 30), { fill: '#7ad3c4', lw: 7, shade: () => fillOnly(rect(-160, 10, 260, 50), '#4fb0a1', { boil: .3 }) });
  shape(rr(-110, 30, 60, 110, 16), { fill: '#e8392b', lw: 6 });
  shape([[80, -40], [180, -80], [180, 80], [80, 40]], { fill: '#ffe066', lw: 7 });
  for (let k = 0; k < 3; k++) stroke(ell(195 + k * 26, 0, 10 + k * 6, 60 + k * 18, 20), 5, { line: '#ff4fa3' });
  shape(rr(-120, -36, 150, 40, 10), { fill: '#2a2433', lw: 4 }); text('m² ÷ 10', -45, -16, { font: '400 34px VT323', fill: '#7dffb0' });
  if (glow > 0) { g.globalAlpha = glow; fillOnly(ell(260, 0, 120 * glow, 120 * glow, 24), '#b8fff0', { boil: .5 }); g.globalAlpha = 1; }
  pop();
}
function pedestal(x, y) {
  shape(rr(x - 130, y, 260, 150, 12), { fill: '#f6efe0', lw: 7, shade: () => fillOnly(rect(x + 50, y - 5, 90, 160), '#e2d6bd', { boil: .3 }) });
}
const ROOM = [190, 900, 700, 430];   // the 3 m² studio: x, y, w, h
function miniWorld(t) {
  bands(['#8ccaf5', '#b4ddfa', '#d9effc'], -1400, 1300);
  shape(rect(X0, 1330, X1 - X0, 900), { fill: '#c08a55', lw: 7 });
  for (let x = -1500; x < 2800; x += 420) stroke([[x, 1330], [x - 60, 2200]], 6, { line: '#9a6a3c' });
  shape(rr(965, 120, 90, 1210, 8), { fill: '#ffd84a', lw: 7 });
  for (let k = 0; k < 24; k++) stroke([[965, 1310 - k * 50], [965 + (k % 2 ? 26 : 46), 1310 - k * 50]], 4);
  text('1 m', 1025, 160, { font: '800 30px "Baloo 2"', fill: INK, rot: Math.PI / 2 });
  const [x, y, w, h] = ROOM;
  shape([[x - 40, y + 10], [x + w / 2, y - 190], [x + w + 40, y + 10]], { fill: '#e8392b', lw: 8 });
  shape(rr(x + w / 2 - 170, y - 108, 340, 70, 14), { fill: '#fff6e0', lw: 6 }); text('STUDIO · 3 m²', x + w / 2, y - 72, { font: '800 40px "Baloo 2"', fill: INK });
  shape(rect(x, y, w, h), { fill: '#f6efe0', lw: 9, shade: () => { for (let k = 0; k < 8; k++) fillOnly(rect(x + k * 100, y, 46, h), '#efe5cf', { boil: 0 }); } });
  shape(rect(x - 10, y + h - 26, w + 20, 30), { fill: '#a0784e', lw: 6 });
  shape(rr(x + 300, y + 40, 100, 90, 8), { fill: '#bfe6ff', lw: 6 }); stroke([[x + 350, y + 40], [x + 350, y + 130]], 5); stroke([[x + 300, y + 85], [x + 400, y + 85]], 5);
}
function falling(t, t0) {
  if (t < t0) return;
  for (let i = 0; i < 8; i++) { const u = (t - t0) * (180 + hash(i) * 90), x = 200 + hash(i + 3) * 700, y = ROOM[1] + 20 + u; if (y > 1300) continue; dot(x, y, 5, '#c9b99a'); }
}
function mugOnFoot(x, y) {
  push(); translate(x, y);
  shape(rr(-34, -54, 68, 56, 10), { fill: '#fbf8f1', lw: 6 }); stroke(ell(46, -26, 14, 16, 16), 6);
  for (let k = 0; k < 4; k++) dot(-36 + k * 24, -70 - (k % 2) * 22, 5, '#6b4b2e');
  pop();
}
function bootInMug(x, y) {
  push(); translate(x, y);
  shape(rr(-34, -130, 54, 100, 18), { fill: '#ef5b3f', lw: 6 });
  shape(rr(-44, -60, 88, 70, 12), { fill: '#fbf8f1', lw: 6 }); stroke(ell(52, -26, 20, 22, 16), 6);
  for (let k = 0; k < 4; k++) dot(-50 + k * 32, -80 - (k % 2) * 30, 6, '#6b4b2e');
  pop();
}
function letter(x0, y0, x1, y1, u) {
  if (u <= 0) return;
  const pts = spline([[x0, y0], [x0 + 60, y0 + 160], [x1 - 80, y1 - 200], [x1, y1]], false, 10);
  const n = Math.max(2, Math.round(pts.length * u)), P = pts.slice(0, n);
  const L = P.map(([x, y]) => [x - 130, y]), R = P.map(([x, y]) => [x + 130, y]);
  shape([...L, ...R.reverse()], { fill: '#fbf8f1', lw: 6 });
  const lines = ['LETTRE DU PROPRIO', 'Surface : 3 m²', 'Loyer : inchangé', 'Machine : 900 €', '——————', 'TOTAL :', 'loyer + 900 €', '(exemple)'];
  lines.forEach((s, i) => { const j = 2 + i * 3.5 | 0; if (j >= n) return; const p = pts[j]; const big = i === 5 || i === 6 || i === 2; text(s, p[0], p[1], { font: `${big ? 800 : 400} ${big ? 33 : 30}px ${big ? '"Baloo 2"' : 'VT323'}`, fill: big ? '#e8392b' : INK }); });
}
function phone(x, y, s = 1, a = 0, amount = 412, bar = 1) {
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Il te reste', 0, -84, { font: '700 26px "Baloo 2"', fill: INK });
      text('ce mois', 0, -54, { font: '700 26px "Baloo 2"', fill: INK });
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
const CUTS = [4.3, 6.3, 14.6, 20.6, 27.0];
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
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 10.9, 16.8, 22.4]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 11.4, 21.6, 25.3]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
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
  const out = t > 3.95 ? eo(seg(t, 3.95, 4.3)) : 0; if (out >= 1) return;
  reset(); translate(0, -300 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 3', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  push(); translate(540, 300); rotate(-.03);
  text("Rétrécir l'appart", 0, 0, { font: '800 84px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('pour payer moins ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-250, -32, 500, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça à ton coloc', 0, 2, { font: '800 34px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(2.2, 'zap'); ev(4.3, 'cut_silence'); ev(6.35, 'grab'); ev(6.45, 'suck'); ev(6.9, 'wipe'); ev(7.0, 'spit');
ev(7.3, 'land', { who: 'GARY' }); ev(7.45, 'land', { who: 'VASK' }); ev(7.5, 'portal_close'); ev(7.6, 'typing', { d: .8 });
ev(11.2, 'squeeze'); ev(12.6, 'splash'); ev(14.05, 'portal_open'); ev(14.3, 'suck'); ev(14.6, 'wipe'); ev(14.72, 'spit'); ev(14.95, 'land', { who: 'GARY' });
ev(15.4, 'paper', { d: 2.2 }); ev(19.2, 'gulp'); ev(20.6, 'sad'); ev(22.9, 'cloth'); ev(23.2, 'ding');
ev(24.2, 'count', { d: .8 }); ev(25.05, 'ding2'); ev(27.0, 'portal_open'); ev(27.3, 'logo'); ev(27.9, 'pop'); ev(28.3, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;   // portal in the flat
function shotA(t) {   // 0 – 4.3: the shrinker
  const [cx, cy, z] = lerpCam(t, 0, 4.3, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1110); shrinker(PX - 20, 1050, .85, -.08, t > 2.2 && t < 3.6 ? .4 + .3 * Math.sin(t * 20) : 0);
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 250, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 4.3 – 6.3: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 4.3, 6.3, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 6.3 – 6.9: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 6.3, 6.8)), t * 4, { open: 1, sx: .9 });
  pedestal(PX, 1110);
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 6.4, 6.8, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 6.45, 6.85, PX, PY);
  vask(vp); gary(gp);
}
const SQ = .6;   // how squashed they are in the 3 m² studio
function shotC(t) {   // 6.9 – 14.6: dimension M-2, the 3 m² studio
  let c = lerpCam(t, 6.9, 11.6, [560, 960, .95], [560, 990, 1.05]);
  if (t >= 11.6 && t < 13.7) c = lerpCam(t, 11.6, 13.7, [600, 1060, 1.35], [600, 1080, 1.45]);
  if (t >= 13.7) c = lerpCam(t, 13.7, 14.6, [560, 960, 1.1], [560, 940, 1.0]);
  cam(...c); miniWorld(t);
  const open = t < 7.5 ? 1 - seg(t, 7.3, 7.5) : (t > 14.05 ? popOpen(t - 14.05) : 0);
  const PP = [540, 480];
  portal(PP[0], PP[1], 170, t * 3.1, { open, sx: .9 });
  const tq = q(t), present = t > 7.6 && t < 11.6, squeeze = t > 11.2 ? .04 * Math.sin(tq * 9) : 0;
  let gp = G(t, { x: 380, y: 1300, s: .9, sq: SQ + squeeze, look: [.8, -.3], mouth: { ...G(t).mouth, sm: t > 11.7 ? -.6 : 1 }, armR: present ? { h: [110, -60 - Math.sin(tq * 5) * 14], bend: 20 } : { h: [60, 40], bend: 20 }, armL: present ? { h: [-60, -150], bend: -30 } : { h: [-40, 70], bend: -20 }, nerv: t > 11.7 ? .9 : .2, sweat: t > 12.2 ? 1 : 0, lean: .12 });
  let vp = V(t, { x: 690, y: 1300, s: .78, sq: SQ - squeeze, face: -1, look: t > 11.7 ? [-.5, .6] : [-.4, -.4], lid: t > 11.7 ? .72 : .6, mouth: { ...V(t).mouth, sm: -.7 }, lean: -.1 });
  if (t > 14.1) { gp = sucked(gp, t, 14.15, 14.55, PP[0], PP[1] - 200); vp = sucked(vp, t, 14.2, 14.6, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 7.0, 7.3, PP, 160); vp = spit(vp, t, 7.05, 7.45, PP, 120);
  if (vp) vask(vp); if (gp) gary(gp);
  if (t > 12.5 && t < 14.1) mugOnFoot(gp ? gp.x + 40 : 420, 1300);
  falling(t, 11.2);
  if (t < 11.6) tag(t, 7.6, 'DIMENSION M-2', 'MINI-APPART', '#2a9d8f', '#fff');
}
function shotD(t) {   // 14.6 – 20.6: the landlord's letter
  const [cx, cy, z] = lerpCam(t, 14.6, 20.6, [440, 1000, 1.55], [440, 990, 1.85]);
  cam(cx, cy, z, -.03); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1 - seg(t, 14.9, 15.2), sx: .9 });
  let gp = G(t, { x: 330, s: 1.15, look: [-.3, .6], pupil: 2.6, nerv: 1, sweat: t > 16 ? 1 + (t * 1.5) % 1 : 0, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -20], bend: 30 }, armL: { h: [-40, 60], bend: -20 } });
  gp = spit(gp, t, 14.72, 14.95, [PX, PY], 120);
  if (gp) gary(gp);
  letter(480, 680, 560, 1250, seg(t, 15.4, 17.6));
}
function shotE(t) {   // 20.6 – 27.0: the deadpan payoff
  let c = lerpCam(t, 20.6, 23.8, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 23.8) c = lerpCam(t, 23.8, 25.4, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 22.9, 23.3));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 22.9 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 25.9 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 24.2 ? null : 412 * seg(t, 24.2, 25.0), bar = .2 + .45 * seg(t, 24.2, 25.0);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1220, 1100, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 27.0 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 27.0), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 27.3, 27.6), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 27.9, 28.2), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 412, .65); }
  const ts = back(seg(q(t), 28.3, 28.55), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Ton loyer, ça fait', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('combien du m² ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 4.3) shotA(t); else if (t < 6.3) shotB(t); else if (t < 6.9) shotC1(t); else if (t < 14.6) shotC(t);
  else if (t < 20.6) shotD(t); else if (t < 27.0) shotE(t); else shotF(t);
  wipe(t, 6.9); wipe(t, 14.6);
  if (t < 4.3) banner(t);
  if (t < 27.0) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
