// Le Téléporteur à loyer · ép. 5 « Le robot négociateur » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 29.2;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .4, subs: [[0, 2.05, ['Le proprio veut', 'augmenter le loyer ?']], [2.05, 3.05, ['Pas de problème :']], [3.05, 5.0, ["j'ai construit un ROBOT", 'qui négocie !']]] },
  { id: 'v1', who: 'VASK', t: 5.75, subs: [[0, 1.47, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 8.7, subs: [[0, 1.3, ['Vas-y, NÉGO-3000 !']], [1.3, 2.5, ['Fais-le baisser !']]] },
  { id: 'v2', who: 'VASK', t: 12.4, subs: [[0, 1.0, ['Gary.']], [1.0, 3.9, ['Il vient de proposer…', 'de payer PLUS.']]] },
  { id: 'g3', who: 'GARY', t: 16.6, subs: [[0, 2.1, ['Mille euros…', 'mille cent…']], [2.1, 4.15, ['Et maintenant,', 'il demande un salaire !']]] },
  { id: 'v3', who: 'VASK', t: 21.6, subs: [[0, 1.0, ['Ou alors…']], [1.0, 3.0, ['on regardait ce qu’il', 'nous reste ce mois.']], [3.0, 4.24, ['Sur BudgetLoyer.com.']]] },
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
function robot(x, y, s = 1, t = 0, { screen = 'NÉGO', arm = 0, glow = 0, tilt = 0, mood = 0 } = {}) {   // NÉGO-3000
  push(); translate(x, y); scale(s); rotate(tilt);
  const tq = q(t), bob = Math.sin(tq * 5) * 4;
  // wheels + body
  shape(ell(-60, 0, 34, 34, 18), { fill: '#3a3346', lw: 6 }); shape(ell(60, 0, 34, 34, 18), { fill: '#3a3346', lw: 6 });
  shape(rr(-110, -230 + bob, 220, 210, 26), { fill: '#c9d3e0', lw: 7, shade: () => fillOnly(rect(40, -240 + bob, 90, 230), '#a8b4c6', { boil: .3 }) });
  shape(rr(-70, -190 + bob, 140, 60, 10), { fill: '#f6efe0', lw: 5 });
  text('NÉGO-3000', 0, -160 + bob, { font: '400 30px VT323', fill: INK });
  for (let k = 0; k < 3; k++) shape(ell(-40 + k * 40, -90 + bob, 13, 13, 10), { fill: ['#e8392b', '#ffe066', '#2a9d8f'][k], lw: 4 });
  // arms
  const ay = -170 + bob, up = arm;
  stroke([[-110, ay], [-170, ay + 60 - up * 160]], 12); shape(ell(-172, ay + 66 - up * 165, 22, 22, 12), { fill: '#7ad3c4', lw: 5 });
  stroke([[110, ay], [170, ay + 60 - up * 40]], 12); shape(ell(172, ay + 66 - up * 42, 22, 22, 12), { fill: '#7ad3c4', lw: 5 });
  // head with screen face
  shape(rr(-100, -420 + bob, 200, 170, 28), { fill: '#dfe7f0', lw: 7 });
  shape(rr(-80, -400 + bob, 160, 120, 14), { fill: '#1f2a33', lw: 5 });
  if (mood === 0) { // happy pixel eyes
    shape(rr(-50, -372 + bob, 26, 26, 4), { fill: '#7dffb0', lw: 0, stroke: false }); shape(rr(24, -372 + bob, 26, 26, 4), { fill: '#7dffb0', lw: 0, stroke: false });
    stroke(arc(0, -330 + bob, 34, 16, .2, Math.PI - .2), 6, { line: '#7dffb0' });
  } else { text(screen, 0, -340 + bob, { font: '400 58px VT323', fill: '#7dffb0' }); }
  stroke([[0, -420 + bob], [0, -470 + bob]], 6);
  shape(ell(0, -478 + bob, 16, 16, 10), { fill: Math.floor(t * 3) % 2 ? '#ff4fa3' : '#ffe066', lw: 5 });
  if (glow > 0) { g.globalAlpha = glow; fillOnly(ell(0, -478 + bob, 60 * glow, 60 * glow, 20), '#b8fff0', { boil: .5 }); g.globalAlpha = 1; }
  pop();
}
function negoWorld(t) {   // dimension N-0: the negotiation room
  bands(['#2b2d5e', '#363a78', '#43479a'], -1400, 1300);
  for (let k = 0; k < 9; k++) fillOnly(rect(-200 + k * 180, -600, 70, 1900), 'rgba(255,255,255,.05)', { boil: 0 });
  shape(rect(X0, 1330, X1 - X0, 900), { fill: '#6b4f8a', lw: 7 });
  for (let x = -1500; x < 2800; x += 300) stroke([[x, 1330], [x - 80, 2200]], 5, { line: '#57406f' });
}
// rent board: flips up as the robot "negotiates"
const RENT = [[0, 900], [11.0, 950], [11.6, 1000], [16.75, 1050], [17.95, 1100]];
const rentAt = t => { let v = 900; for (const [a, r] of RENT) if (t >= a) v = r; return v; };
function board(t, x = 540, y = 560, s = 1) {
  push(); translate(x, y); scale(s);
  shape(rr(-300, -200, 600, 400, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-300, -200, 600, 100, 26), { fill: '#e8392b', lw: 8 });
  text('LOYER PROPOSÉ', 0, -150, { font: '800 52px "Baloo 2"', fill: '#fff' });
  const v = rentAt(t), last = RENT.filter(([a]) => a <= t).pop(), fl = last && last[0] > 0 ? seg(t, last[0], last[0] + .25) : 1;
  push(); translate(0, 30); scale(1, fl < 1 ? Math.abs(Math.cos(fl * Math.PI)) * .9 + .1 : 1);
  text(`${v.toLocaleString('fr-FR').replace(/ | /g, ' ')} €`, 0, 0, { font: '400 130px Bungee', fill: v > 900 ? '#e8392b' : INK });
  pop();
  if (v > 900) { push(); translate(230, -30); rotate(.2); shape([[-34, 30], [0, -34], [34, 30]], { fill: '#e8392b', lw: 6 }); pop(); }
  text('par mois', 0, 150, { font: '700 40px "Baloo 2"', fill: '#6b5f7a' });
  pop();
}
function negoTable(x = 540, y = 1150) {
  shape(rr(x - 280, y, 560, 60, 14), { fill: '#a0784e', lw: 7 });
  stroke([[x - 240, y + 60], [x - 250, y + 190]], 12); stroke([[x + 240, y + 60], [x + 250, y + 190]], 12);
  // speakerphone "PROPRIO"
  shape(rr(x - 270, y - 70, 170, 70, 16), { fill: '#2a2433', lw: 6 });
  for (let k = 0; k < 5; k++) dot(x - 240 + k * 18, y - 48, 4, '#7d7690');
  shape(rr(x - 280, y - 140, 190, 52, 12), { fill: '#ffe066', lw: 5 });
  text('PROPRIO', x - 185, y - 113, { font: '400 36px VT323', fill: INK });
}
function salary(t, t0) {   // the robot prints its own payslip
  if (t < t0) return;
  const u = eo(seg(t, t0, t0 + 1.1));
  reset(); push(); translate(560, 880); rotate(-.06);
  const h = 260 * u;
  shape(rr(-230, -20, 460, h + 40, 10), { fill: '#fffaf0', lw: 6 });
  if (u > .3) text('SALAIRE DU ROBOT', 0, 34, { font: '400 50px VT323', fill: INK });
  if (u > .6) text('300 € / mois', 0, 112, { font: '800 64px "Baloo 2"', fill: '#e8392b' });
  if (u > .9) text('+ jours fériés', 0, 186, { font: '400 40px VT323', fill: '#6b5f7a' });
  pop();
  if (t > t0 + .8) { push(); translate(700, 1270); rotate(.05); scale(back(seg(q(t), t0 + .8, t0 + 1.05), 2)); shape(rr(-170, -36, 340, 72, 14), { fill: '#fff6e0', lw: 5 }); text('montants d’exemple', 0, 2, { font: '700 30px "Baloo 2"', fill: '#6b5f7a' }); pop(); }
}
function phone(x, y, s = 1, a = 0, amount = 412, bar = 1) {
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Il te reste', 0, -84, { font: '700 28px "Baloo 2"', fill: INK });
      text('ce mois', 0, -52, { font: '700 28px "Baloo 2"', fill: INK });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, 14, { font: '800 60px "Baloo 2"', fill: '#2a9d8f' });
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
const CUTS = [5.6, 7.4, 12.2, 16.4, 21.2, 26.6];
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
  const out = t > 5.2 ? eo(seg(t, 5.2, 5.55)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 5', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Un robot pour', 0, 0, { font: '800 84px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('négocier le loyer ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-250, -32, 500, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça à ton coloc', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(3.9, 'zap'); ev(5.6, 'cut_silence'); ev(7.45, 'grab'); ev(7.55, 'suck'); ev(8.0, 'wipe'); ev(8.1, 'spit');
ev(8.35, 'land', { who: 'GARY' }); ev(8.5, 'land', { who: 'VASK' }); ev(8.6, 'portal_close');
ev(9.7, 'typing', { d: 1.2 }); ev(11.0, 'ding'); ev(11.6, 'ding'); ev(16.75, 'ding'); ev(17.95, 'ding2'); ev(19.0, 'printer', { d: 1.1 }); ev(19.9, 'pop'); ev(20.9, 'gulp');
ev(21.0, 'portal_open'); ev(21.2, 'wipe'); ev(21.3, 'spit'); ev(21.55, 'land', { who: 'GARY' });
ev(22.6, 'cloth'); ev(22.9, 'ding'); ev(23.7, 'count', { d: .8 }); ev(24.6, 'ding2');
ev(26.6, 'portal_open'); ev(26.9, 'logo'); ev(27.5, 'pop'); ev(27.9, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 5.6: the robot on its pedestal
  const [cx, cy, z] = lerpCam(t, 0, 5.6, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1110);
  const on = t > 3.9;
  robot(PX, 1110, .62, t, { arm: on ? .5 + .5 * Math.sin(q(t) * 8) : 0, glow: on && t < 4.6 ? .6 : 0 });
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 5.6 – 7.4: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 5.6, 7.4, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.4 – 8.0: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 7.4, 7.9)), t * 4, { open: 1, sx: .9 });
  pedestal(PX, 1110);
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 7.5, 7.9, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 7.55, 7.95, PX, PY);
  vask(vp); gary(gp);
}
const PP = [540, 230];
function world(t, gopt = {}, vopt = {}, ropt = {}) {
  negoWorld(t);
  const open = t < 8.6 ? 1 - seg(t, 8.4, 8.6) : (t > 20.8 ? popOpen(t - 20.8) : 0);
  portal(PP[0], PP[1], 150, t * 3.1, { open, sx: .9 });
  board(t, 540, 560, .95);
  robot(540, 1150, .78, t, ropt);
  negoTable(540, 1110);
  let gp = G(t, { x: 170, y: 1330, s: .95, ...gopt });
  let vp = V(t, { x: 880, y: 1330, s: .85, face: -1, ...vopt });
  if (t > 20.85) { gp = sucked(gp, t, 20.9, 21.2, PP[0], PP[1] - 200); vp = sucked(vp, t, 20.95, 21.2, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 8.1, 8.35, PP, 160); vp = spit(vp, t, 8.15, 8.5, PP, 120);
  if (vp) vask(vp); if (gp) gary(gp);
}
function shotC(t) {   // 8.0 – 12.2: the negotiation starts
  const c = lerpCam(t, 8.0, 12.2, [540, 930, 1.04], [540, 900, 1.12]);
  cam(...c); 
  const tq = q(t), cheer = t > 8.6 && t < 11.0;
  world(t, { look: [.6, -.5], mouth: { ...G(t).mouth, sm: t > 11.0 ? -.5 : 1 }, armR: cheer ? { h: [90, -170 - Math.sin(tq * 9) * 18], bend: 30 } : { h: [60, 60], bend: 20 }, armL: cheer ? { h: [-70, -170 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, bob: cheer ? -Math.abs(Math.sin(tq * 7)) * 26 : 0, nerv: t > 11.0 ? .9 : .2 },
    { look: [-.5, -.4], lid: .62, mouth: { ...V(t).mouth, sm: -.6 } },
    { arm: t > 9.7 && t < 10.9 ? .3 + .3 * Math.sin(tq * 20) : (t > 11 ? .9 : 0), mood: t > 10.9 ? 1 : 0, screen: '↑ OFFRE' });
  if (t < 11.6) tag(t, 8.8, 'DIMENSION N-0', 'NÉGOCIATION', '#ff4fa3', '#fff');
}
function shotCV(t) {   // 12.2 – 16.4: Vask, deadpan, board behind
  const c = lerpCam(t, 12.2, 16.4, [760, 900, 1.55], [790, 920, 1.7]);
  cam(...c);
  world(t, { look: [.6, -.5], nerv: .9 }, { look: [-.8, 0], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.6 } }, { arm: .9, mood: 1, screen: '↑ OFFRE' });
}
function shotCR(t) {   // 16.4 – 21.2: escalation, the robot asks for a salary
  let c = lerpCam(t, 16.4, 19.0, [420, 900, 1.25], [460, 880, 1.35]);
  if (t > 19.0) c = lerpCam(t, 19.0, 21.2, [460, 880, 1.35], [540, 950, 1.08]);
  cam(...c, 0, t > 17.95 && t < 18.2 ? 8 : 0, t);
  world(t, { look: [.5, -.8], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -130], bend: 30 }, armL: { h: [-60, -120], bend: -20 } },
    { look: [-.6, -.3], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 } },
    { arm: t > 19 ? .3 : .9, mood: 1, screen: t > 19 ? '€ € €' : '↑ OFFRE' });
  salary(t, 19.0);
}
function shotE(t) {   // 21.2 – 26.6: the deadpan payoff back home
  let c = lerpCam(t, 21.2, 23.7, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 23.7) c = lerpCam(t, 23.7, 25.0, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 22.6, 23.0));
  let gp = G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 });
  gp = spit(gp, t, 21.3, 21.55, [PX, PY], 120); if (gp) gary(gp);
  vask(V(t, { x: 840, look: t < 22.6 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 25.0 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 23.7 ? null : 412 * seg(t, 23.7, 24.5), bar = .2 + .45 * seg(t, 23.7, 24.5);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1220, 1100, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 26.6 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 26.6), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 26.9, 27.2), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 27.5, 27.8), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 412, .65); }
  const ts = back(seg(q(t), 27.9, 28.15), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Ton loyer a augmenté', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('cette année ? Oui ou non ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.6) shotA(t); else if (t < 7.4) shotB(t); else if (t < 8.0) shotC1(t); else if (t < 12.2) shotC(t);
  else if (t < 16.4) shotCV(t); else if (t < 21.2) shotCR(t); else if (t < 26.6) shotE(t); else shotF(t);
  wipe(t, 8.0); wipe(t, 21.2);
  if (t < 5.6) banner(t);
  if (t < 26.6) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
