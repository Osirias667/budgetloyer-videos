// Le Téléporteur à loyer · ép. 9 « Le billet de Noël » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 33.0;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .4, subs: [[0, 1.8, ['Le train pour Noël', 'coûte trop cher ?']], [1.8, 2.9, ['Pas de problème :']], [2.9, 4.48, ['je me TÉLÉPORTE', 'chez mes parents !']]] },
  { id: 'v1', who: 'VASK', t: 6.2, subs: [[0, 1.47, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 9.0, subs: [[0, 1.3, ['Et hop !']], [1.3, 2.9, ['Direction :', 'chez maman !']], [2.9, 3.75, ['… Attends.']], [3.75, 5.33, ['C’est pas', 'chez maman, ça.']]] },
  { id: 'v2', who: 'VASK', t: 15.6, subs: [[0, .85, ['Gary.']], [.85, 2.45, ['Ta machine', 'n’a pas d’adresse.']], [2.45, 4.32, ['Elle t’envoie…', 'n’importe où.']]] },
  { id: 'g3', who: 'GARY', t: 20.3, subs: [[0, 1.3, ['Neuf sauts ?!']], [1.3, 2.6, ['Et la facture d’élec…']], [2.6, 3.9, ['c’est neuf billets', 'de train !']]] },
  { id: 'v3', who: 'VASK', t: 24.7, subs: [[0, 1.05, ['Ou alors…']], [1.05, 2.9, ['on se fixe un', 'repère Transport.']], [2.9, 4.06, ['Sur BudgetLoyer.com.']]] },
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
// INVITATOR: sends the réveillon to the neighbours… or the other way round
function invitator(x, y, s = 1, t = 0, { on = 0, rev = false } = {}) {
  push(); translate(x, y); scale(s);
  const tq = q(t), hum = on ? Math.sin(tq * 30) * 3 : 0;
  translate(hum, 0);
  shape(rr(-170, -300, 340, 300, 22), { fill: '#bfe7c8', lw: 7, shade: () => fillOnly(rect(70, -310, 120, 320), '#9fd3ab', { boil: .3 }) });
  // little house with a star on top, arrows around
  shape([[-70, -170], [0, -245], [70, -170]], { fill: '#e8392b', lw: 6 });
  shape(rr(-55, -172, 110, 82, 6), { fill: '#fff8ec', lw: 6 });
  shape(rr(-16, -140, 32, 50, 4), { fill: '#7c4a2e', lw: 4 });
  const ar = on ? (rev ? -1 : 1) * ((tq * 2) % 1) * 20 : 0;
  stroke([[95 + ar, -200], [140 + ar, -200]], 7); stroke([[125 + ar, -214], [140 + ar, -200], [125 + ar, -186]], 7);
  stroke([[-140 - ar, -200], [-95 - ar, -200]], 7); stroke([[-110 - ar, -214], [-95 - ar, -200], [-110 - ar, -186]], 7);
  shape(rr(-150, -80, 300, 62, 10), { fill: '#1f2a33', lw: 5 });
  text(on ? (rev ? '→ ???' : '→ CHEZ MAMAN') : 'NOËL-PORT', 0, -48, { font: '400 40px VT323', fill: on ? (rev ? '#ff5a5a' : '#9dffb0') : '#8a9a86' });
  if (on) { g.globalAlpha = .3 + .25 * Math.sin(tq * 20); fillOnly(ell(0, -170, 110, 100, 20), '#b8fff0', { boil: .4 }); g.globalAlpha = 1; }
  pop();
}
// dimension N-25: Noël nulle part — each jump lands somewhere else (palette + place name)
const JUMPS = [9.0, 13.4, 13.65, 13.9, 14.15, 14.4, 14.65, 14.9, 15.15];
const PLACES = ['PÔLE NORD', 'UNE PLAGE', 'UN PARKING', 'LA LUNE', 'UN TOIT', 'UN LAVOMATIC', 'LA MER', 'UN ASCENSEUR', 'CHEZ LE PROPRIO'];
const PALS = [['#1d3b5c', '#2b5d86', '#e8f4ff'], ['#2a7fb5', '#f4d58d', '#ffb15c'], ['#3a3a44', '#55555f', '#f2d36b'], ['#0b0b2a', '#1a1a4a', '#d8d8e8'],
  ['#3b2433', '#6a3a4a', '#ff8c6b'], ['#2f6f7a', '#58a6b0', '#fff8ec'], ['#0e4f7a', '#1d79a8', '#9fe3ff'], ['#4a3a2a', '#7a5a3a', '#f2d36b'], ['#4b1414', '#7a1f1f', '#ffd166']];
const JUMP = t => { let k = 0; for (let i = 0; i < JUMPS.length; i++) if (t >= JUMPS[i]) k = i + 1; return k; };
function partyWorld(t) {
  const k = Math.max(1, JUMP(t)), P = PALS[k - 1];
  bands([P[0], P[1], P[0]], -1400, 1300);
  for (let n = 0; n < 16; n++) { const x = -300 + (n % 8) * 220 + (n > 7 ? 110 : 0), y = -200 + Math.floor(n / 8) * 360 + ((t * 60 + n * 47) % 360);
    g.globalAlpha = .35; fillOnly(ell(x, y, 9, 9, 6), '#ffffff', { boil: .3 }); g.globalAlpha = 1; }
  shape(rect(X0, 1330, X1 - X0, 900), { fill: P[2], lw: 7 });
  for (let x = -1500; x < 2800; x += 300) stroke([[x, 1330], [x - 80, 2200]], 5, { line: P[1] });
  // place plaque hanging under the board
  push(); translate(540, 796);
  stroke([[-120, -46], [-120, -30]], 5); stroke([[120, -46], [120, -30]], 5);
  const wob = JUMPS.some(j => t >= j && t < j + .12) ? 1.15 : 1;
  scale(wob); rotate(-.03 + Math.sin(t * 2) * .02);
  shape(rr(-200, -36, 400, 76, 14), { fill: '#fff8ec', lw: 6 });
  text('→ ' + PLACES[k - 1], 0, 2, { font: '800 36px "Baloo 2"', fill: k === 9 ? '#e8392b' : INK });
  pop();
}
// counter board: jumps, then the electricity bill
function board(t, x = 540, y = 560, s = 1) {
  push(); translate(x, y); scale(s);
  const st = t < 21.6 ? 0 : 1;
  const head = ['SAUTS', 'FACTURE D’ÉLEC'][st], col = ['#2a9d8f', '#e8392b'][st];
  shape(rr(-310, -200, 620, 400, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-310, -200, 620, 100, 26), { fill: col, lw: 8 });
  text(head, 0, -150, { font: '800 50px "Baloo 2"', fill: '#fff' });
  if (st === 0) {
    const n = Math.max(1, JUMP(t)), jj = JUMPS[n - 1], k = back(seg(q(t), jj, jj + .15), 2);
    push(); translate(0, 30); scale(.75 + .25 * (k || 1)); text(String(n), 0, 0, { font: '400 150px Bungee', fill: n >= 9 ? '#e8392b' : '#2a9d8f' }); pop();
    text(n >= 9 ? 'toujours pas chez maman' : 'chez maman ? non.', 0, 150, { font: '700 40px "Baloo 2"', fill: '#6b5f7a' });
  } else {
    const k = back(seg(q(t), 21.75, 22.0), 2);
    push(); translate(0, 20); scale(k || .001); text('= 9', -150, 0, { font: '400 120px Bungee', fill: '#e8392b' }); text('billets', 110, -40, { font: '800 64px "Baloo 2"', fill: '#6b5f7a' }); text('de train', 110, 30, { font: '800 56px "Baloo 2"', fill: '#6b5f7a' }); pop();
    text('pour 0 arrivée chez maman', 0, 150, { font: '700 38px "Baloo 2"', fill: '#6b5f7a' });
  }
  pop();
}
function phone(x, y, s = 1, a = 0, amount = 120, bar = 1) {   // repère par catégorie « Transport »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Repère', 0, -84, { font: '700 28px "Baloo 2"', fill: INK });
      text('Transport', 0, -52, { font: '700 28px "Baloo 2"', fill: INK });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, 14, { font: '800 60px "Baloo 2"', fill: '#2a9d8f' });
      shape(rr(-70, 60, 140, 22, 10), { fill: '#e6e0d4', lw: 4, shade: () => fillOnly(rect(-75, 55, 140 * bar, 30), '#ffb020', { boil: .2 }) });
      text("montant d'exemple", 0, 120, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
    }
  });
  pop();
}
const TEEN = 99, teenS = t => 1;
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
const CUTS = [6.0, 7.9, 15.4, 20.1, 24.4, 30.4];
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
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 12.0, 19.9, 25.6]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 10.4, 21.0, 27.9]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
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
  const out = t > 5.6 ? eo(seg(t, 5.6, 5.95)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 9', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Se téléporter pour Noël', 0, 0, { font: '800 76px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('au lieu du train ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-370, -32, 740, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui rentre pour Noël', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(4.0, 'zap'); ev(4.05, 'count', { d: 1.2 }); ev(6.0, 'cut_silence'); ev(7.95, 'grab'); ev(8.05, 'suck'); ev(8.5, 'wipe'); ev(8.6, 'spit');
ev(8.85, 'land', { who: 'GARY' }); ev(9.0, 'land', { who: 'VASK' }); ev(9.1, 'portal_close');
ev(9.3, 'ding'); ev(11.0, 'pop');
JUMPS.slice(1).forEach(j => { ev(j - .05, 'zap'); ev(j + .02, 'spit'); });
ev(13.4, 'count', { d: 1.8 }); ev(15.2, 'ding2');
ev(21.6, 'pop'); ev(21.75, 'ding'); ev(22.3, 'gulp');
ev(24.2, 'portal_open'); ev(24.4, 'wipe'); ev(24.5, 'spit'); ev(24.75, 'land', { who: 'GARY' });
ev(25.8, 'cloth'); ev(26.1, 'ding'); ev(27.2, 'count', { d: .8 }); ev(28.1, 'ding2');
ev(30.4, 'portal_open'); ev(30.7, 'logo'); ev(31.3, 'pop'); ev(31.7, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 6.0: the time machine on its pedestal
  const [cx, cy, z] = lerpCam(t, 0, 6.0, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1110);
  const on = t > 4.0;
  invitator(PX, 1110, .62, t, { on: on ? 1 : 0 });
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 6.0 – 7.9: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 6.0, 7.9, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.9 – 8.5: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 7.9, 8.4)), t * 4, { open: 1, sx: .9 });
  pedestal(PX, 1110); invitator(PX, 1110, .62, t, { on: 1 });
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 8.0, 8.4, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 8.05, 8.45, PX, PY);
  vask(vp); gary(gp);
}
const PP = [540, 230];
function world(t, gopt = {}, vopt = {}) {
  partyWorld(t);
  const jp = JUMPS.slice(1).some(j => t > j - .1 && t < j + .15) ? 1 : 0;
  const open = t < 9.1 ? 1 - seg(t, 8.9, 9.1) : (t > 24.0 ? popOpen(t - 24.0) : jp);
  portal(PP[0], PP[1], 150, t * 3.1, { open, sx: .9 });
  board(t, 540, 560, .95);
  const ts = teenS(t);
  const kk = Math.max(1, JUMP(t)), gx = [200, 300, 140, 260, 180, 320, 220, 160, 240][kk - 1], vx = [700, 620, 680, 600, 720, 640, 700, 660, 680][kk - 1];
  let gp = G(t, { x: gx, y: 1330, s: .9 * ts, ...gopt });
  let vp = V(t, { x: vx, y: 1330, s: .82, face: -1, ...vopt });
  if (t > 24.05) { gp = sucked(gp, t, 24.1, 24.4, PP[0], PP[1] - 200); vp = sucked(vp, t, 24.15, 24.4, PP[0], PP[1] - 200); }
  const lj = kk >= 2 ? JUMPS[kk - 1] : 8.6;
  gp = spit(gp, t, lj, lj + .2, PP, 160); vp = spit(vp, t, lj + .03, lj + .22, PP, 120);
  if (kk === 1) { gp = spit(G(t, { x: 200, y: 1330, s: .9 * ts, ...gopt }), t, 8.6, 8.85, PP, 160); vp = spit(V(t, { x: 700, y: 1330, s: .82, face: -1, ...vopt }), t, 8.65, 9.0, PP, 120); }
  if (vp) vask(vp); if (gp) gary(gp);
  // (ép. 9 : l'étiquette « ADRESSE : AUCUNE » est retirée, elle masquait la plaque et Vask)
}
function shotC(t) {   // 8.5 – 15.4: landed… somewhere; then the jumps
  const c = lerpCam(t, 8.5, 15.4, [540, 930, 1.04], [540, 900, 1.1]);
  cam(...c, 0, JUMPS.slice(1).some(j => t > j && t < j + .12) ? 8 : 0, t);
  const tq = q(t), cheer = t > 9.1 && t < 11.9, card_ = t > 11.0;
  world(t, { look: card_ ? [.7, -.6] : [.6, -.5], mouth: { ...G(t).mouth, sm: t > 11.9 ? -.9 : 1 }, pupil: t > 11.9 ? 2.6 : undefined,
      armR: cheer && !card_ ? { h: [90, -170 - Math.sin(tq * 9) * 18], bend: 30 } : card_ ? { h: [120, -60], bend: 20 } : { h: [60, 60], bend: 20 },
      armL: cheer ? { h: [-70, -170 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, bob: cheer ? -Math.abs(Math.sin(tq * 7)) * 26 : 0, nerv: t > 11.9 ? 1 : .2, sweat: t > 11.9 ? 1 + (t * 1.5) % 1 : 0 },
    { look: [-.5, -.4], lid: .62, mouth: { ...V(t).mouth, sm: -.6 } });
  if (t < 12.4) tag(t, 9.3, 'DIMENSION N-25', 'NOËL NULLE PART', '#1d3b5c', '#fff');
}
function shotCV(t) {   // 15.4 – 20.1: Vask, deadpan
  const c = lerpCam(t, 15.4, 20.1, [560, 930, 1.12], [545, 935, 1.06]);
  cam(...c, 0, t > TEEN && t < TEEN + .2 ? 6 : 0, t);
  world(t, { look: [.6, -.5], nerv: .9, pupil: t > TEEN ? 2.6 : undefined, mouth: { ...G(t).mouth, sm: t > TEEN ? -.8 : 0 } }, { look: [-.8, 0], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.6 } });
}
function shotCR(t) {   // 20.1 – 24.4: nine jumps = nine train tickets
  let c = lerpCam(t, 20.1, 21.1, [540, 960, 1.2], [540, 930, 1.04]);
  cam(...c, 0, t > 21.75 && t < 22.0 ? 8 : 0, t);
  world(t, { look: [.5, -.8], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -130], bend: 30 }, armL: { h: [-60, -120], bend: -20 } },
    { look: [-.6, -.3], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 } });
}
function shotE(t) {   // 24.4 – 30.4: the deadpan payoff back home
  let c = lerpCam(t, 24.4, 26.8, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 26.8) c = lerpCam(t, 26.8, 28.2, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 25.8, 26.2));
  let gp = G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 });
  gp = spit(gp, t, 24.5, 24.75, [PX, PY], 120); if (gp) gary(gp);
  vask(V(t, { x: 840, look: t < 25.8 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 28.2 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 27.2 ? null : 120 * seg(t, 27.2, 28.0), bar = .6 * seg(t, 27.2, 28.0);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 30.4 – end: end card through the portal (loops back to the year counter)
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 30.4), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 30.7, 31.0), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 31.3, 31.6), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 120, .6); }
  const ts = back(seg(q(t), 31.7, 31.95), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Ton billet pour Noël,', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('tu l’as payé combien ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 6.0) shotA(t); else if (t < 7.9) shotB(t); else if (t < 8.5) shotC1(t); else if (t < 15.4) shotC(t);
  else if (t < 20.1) shotCV(t); else if (t < 24.4) shotCR(t); else if (t < 30.4) shotE(t); else shotF(t);
  wipe(t, 8.5); wipe(t, 24.4);
  if (t < 6.0) banner(t);
  if (t < 30.4) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
