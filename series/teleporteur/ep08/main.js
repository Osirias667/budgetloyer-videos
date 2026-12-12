// Le Téléporteur à loyer · ép. 8 « Le réveillon téléporté » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 31.0;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .4, subs: [[0, 1.4, ['Le réveillon', 'coûte trop cher ?']], [1.4, 2.4, ['Pas de problème :']], [2.4, 4.54, ['je téléporte le réveillon…', 'chez les voisins !']]] },
  { id: 'v1', who: 'VASK', t: 6.2, subs: [[0, 1.47, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 9.0, subs: [[0, .9, ['Et hop !']], [.9, 2.65, ['Réveillon téléporté !']], [2.65, 4.58, ['… Attends.', 'Pourquoi ça sonne ?']]] },
  { id: 'v2', who: 'VASK', t: 14.8, subs: [[0, .62, ['Gary.']], [.62, 2.2, ['Ta machine marche', 'à l’envers.']], [2.2, 3.52, ['Tout l’immeuble', 'est chez nous.']]] },
  { id: 'g3', who: 'GARY', t: 18.5, subs: [[0, 1.35, ['Quarante invités ?!']], [1.35, 2.98, ['Et j’ai…', 'une seule bûche !']]] },
  { id: 'v3', who: 'VASK', t: 22.7, subs: [[0, 1.05, ['Ou alors…']], [1.05, 3.4, ['on se fixait un', 'repère Réveillon.']], [3.4, 5.02, ['Sur BudgetLoyer.com.']]] },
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
  text(on ? (rev ? '← CHEZ NOUS' : '→ VOISINS') : 'INVITATOR', 0, -48, { font: '400 40px VT323', fill: on ? (rev ? '#ff5a5a' : '#9dffb0') : '#8a9a86' });
  if (on) { g.globalAlpha = .3 + .25 * Math.sin(tq * 20); fillOnly(ell(0, -170, 110, 100, 20), '#b8fff0', { boil: .4 }); g.globalAlpha = 1; }
  pop();
}
function partyWorld(t) {   // dimension R-31: réveillon inversé, deep green and gold
  bands(['#123b35', '#17514a', '#1f6a5c'], -1400, 1300);
  for (let k = 0; k < 14; k++) { const x = -260 + (k % 7) * 250 + (k > 6 ? 125 : 0), y = -160 + Math.floor(k / 7) * 340 + ((t * 30 + k * 40) % 340);
    push(); translate(x, y); rotate(Math.sin(t + k) * .3); g.globalAlpha = .22; text('★', 0, 0, { font: '400 60px Bungee', fill: '#ffd166' }); g.globalAlpha = 1; pop(); }
  shape(rect(X0, 1330, X1 - X0, 900), { fill: '#8c5a3a', lw: 7 });
  for (let x = -1500; x < 2800; x += 300) stroke([[x, 1330], [x - 80, 2200]], 5, { line: '#74482d' });
}
// guests flooding in (original silhouettes with party hats)
const GUESTS = t => t < 12.3 ? 0 : t > 14.4 ? 40 : Math.max(2, Math.round(lerp(2, 40, ei(seg(t, 12.3, 14.4)))));
const GCOL = ['#ff8c6b', '#ffd166', '#8ecae6', '#c77dff', '#90be6d', '#f28482', '#f6bd60', '#84a59d'];
function guests(t) {
  const n = GUESTS(t), tq = q(t);
  for (let r = 3; r >= 0; r--) for (let c = 0; c < 10; c++) {
    const i = r * 10 + c; if (i >= n) continue;
    const s = .62 + r * .1, x = 60 + c * 108 + (r % 2 ? 54 : 0), y = 1060 + r * 70, b = Math.abs(Math.sin(tq * 6 + i)) * 10;
    const col = GCOL[i % GCOL.length];
    push(); translate(x, y - b); scale(s);
    shape(rr(-40, -10, 80, 110, 30), { fill: col, lw: 5 });
    shape(ell(0, -45, 36, 38, 18), { fill: '#f3c9a6', lw: 5 });
    dot(-12, -48, 4.5, INK); dot(12, -48, 4.5, INK);
    stroke([[-10, -30], [0, -24], [10, -30]], 4);
    shape([[-20, -78], [0, -130], [20, -78]], { fill: GCOL[(i + 3) % GCOL.length], lw: 5 });
    dot(0, -132, 8, '#fff8ec');
    pop();
  }
}
// counter board: réveillon sent, guests at home, the single bûche
function board(t, x = 540, y = 560, s = 1) {
  push(); translate(x, y); scale(s);
  const st = t < 11.6 ? 0 : t < 19.85 ? 1 : 2;
  const head = ['RÉVEILLON', 'INVITÉS CHEZ NOUS', 'BÛCHES'][st], col = ['#2a9d8f', '#e8392b', '#ff8c2a'][st];
  shape(rr(-310, -200, 620, 400, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-310, -200, 620, 100, 26), { fill: col, lw: 8 });
  text(head, 0, -150, { font: '800 50px "Baloo 2"', fill: '#fff' });
  if (st === 0) {
    const k = back(seg(q(t), 9.3, 9.55), 2);
    push(); translate(0, 30); scale(k || .001); text('ENVOYÉ', 0, 0, { font: '400 110px Bungee', fill: '#2a9d8f' }); pop();
    text('→ chez les voisins', 0, 150, { font: '700 40px "Baloo 2"', fill: '#6b5f7a' });
  } else if (st === 1) {
    const n = GUESTS(t), fl = t > 12.3 && t < 14.5 ? Math.abs(Math.sin(t * 40)) * .2 + .8 : 1;
    push(); translate(0, 30); scale(1, fl); text(String(Math.max(2, n)), 0, 0, { font: '400 150px Bungee', fill: '#e8392b' }); pop();
    text(n >= 40 ? 'tout l’immeuble' : 'ding dong…', 0, 150, { font: '700 40px "Baloo 2"', fill: '#6b5f7a' });
  } else {
    const k = t > 20.95 ? back(seg(q(t), 20.95, 21.2), 2) : 0;
    push(); translate(0, 20); scale(k || .001); text('1', -150, 0, { font: '400 140px Bungee', fill: '#ff8c2a' }); text('pour 40', 90, -6, { font: '800 72px "Baloo 2"', fill: '#6b5f7a' }); pop();
    text(t > 20.95 ? 'une bûche pour tout le monde' : '…', 0, 150, { font: '700 40px "Baloo 2"', fill: '#6b5f7a' });
  }
  pop();
}
function phone(x, y, s = 1, a = 0, amount = 80, bar = 1) {   // repère par catégorie « Réveillon »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Repère', 0, -84, { font: '700 28px "Baloo 2"', fill: INK });
      text('Réveillon', 0, -52, { font: '700 28px "Baloo 2"', fill: INK });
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
const CUTS = [6.0, 7.9, 14.6, 18.3, 22.4, 28.4];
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
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 8', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Téléporter le réveillon', 0, 0, { font: '800 76px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('chez les voisins ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-310, -32, 620, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui reçoit', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(4.0, 'zap'); ev(4.05, 'count', { d: 1.2 }); ev(6.0, 'cut_silence'); ev(7.95, 'grab'); ev(8.05, 'suck'); ev(8.5, 'wipe'); ev(8.6, 'spit');
ev(8.85, 'land', { who: 'GARY' }); ev(9.0, 'land', { who: 'VASK' }); ev(9.1, 'portal_close');
ev(9.3, 'ding'); ev(11.6, 'pop'); ev(12.1, 'ding2'); ev(12.6, 'ding2'); ev(12.3, 'count', { d: 2.1 }); ev(13.1, 'ding2'); ev(13.5, 'ding2'); ev(13.9, 'ding2'); ev(14.3, 'ding2');
ev(17.5, 'pop'); ev(19.85, 'pop'); ev(20.95, 'ding'); ev(21.5, 'gulp');
ev(22.2, 'portal_open'); ev(22.4, 'wipe'); ev(22.5, 'spit'); ev(22.75, 'land', { who: 'GARY' });
ev(23.8, 'cloth'); ev(24.1, 'ding'); ev(25.2, 'count', { d: .8 }); ev(26.1, 'ding2');
ev(28.4, 'portal_open'); ev(28.7, 'logo'); ev(29.3, 'pop'); ev(29.7, 'pop');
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
  guests(t);
  const open = t < 9.1 ? 1 - seg(t, 8.9, 9.1) : (t > 22.0 ? popOpen(t - 22.0) : 0);
  portal(PP[0], PP[1], 150, t * 3.1, { open, sx: .9 });
  board(t, 540, 560, .95);
  const ts = teenS(t);
  let gp = G(t, { x: 200, y: 1330, s: .9 * ts, ...gopt });
  let vp = V(t, { x: 900, y: 1330, s: .82, face: -1, ...vopt });
  if (t > 22.05) { gp = sucked(gp, t, 22.1, 22.4, PP[0], PP[1] - 200); vp = sucked(vp, t, 22.15, 22.4, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 8.6, 8.85, PP, 160); vp = spit(vp, t, 8.65, 9.0, PP, 120);
  if (vp) vask(vp); if (gp) gary(gp);
  if (t > 17.0 && t < 22.0) { push(); translate(450, 900); const k = back(seg(q(t), 17.0, 17.3), 2); scale(k); shape(rr(-200, -36, 400, 72, 16), { fill: '#ffe066', lw: 5 }); text('MODE : À L’ENVERS', 0, 2, { font: '800 38px "Baloo 2"', fill: INK }); pop(); }
}
function shotC(t) {   // 8.5 – 14.6: réveillon sent… then the doorbell
  const c = lerpCam(t, 8.5, 14.6, [540, 930, 1.04], [540, 900, 1.1]);
  cam(...c, 0, t > 12.85 && t < 13.1 ? 7 : 0, t);
  const tq = q(t), cheer = t > 9.1 && t < 12.85, card_ = t > 11.3;
  world(t, { look: card_ ? [.7, -.6] : [.6, -.5], mouth: { ...G(t).mouth, sm: t > 12.85 ? -.9 : 1 }, pupil: t > 12.85 ? 2.6 : undefined,
      armR: cheer && !card_ ? { h: [90, -170 - Math.sin(tq * 9) * 18], bend: 30 } : card_ ? { h: [120, -60], bend: 20 } : { h: [60, 60], bend: 20 },
      armL: cheer ? { h: [-70, -170 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, bob: cheer ? -Math.abs(Math.sin(tq * 7)) * 26 : 0, nerv: t > 12.85 ? 1 : .2, sweat: t > 12.85 ? 1 + (t * 1.5) % 1 : 0 },
    { look: [-.5, -.4], lid: .62, mouth: { ...V(t).mouth, sm: -.6 } });
  if (t < 11.6) tag(t, 9.3, 'DIMENSION R-31', 'RÉVEILLON INVERSÉ', '#1f6a5c', '#fff');
}
function shotCV(t) {   // 14.6 – 18.3: Vask, deadpan; Gary shrinks to 14
  const c = lerpCam(t, 14.6, 18.3, [560, 930, 1.12], [545, 935, 1.06]);
  cam(...c, 0, t > TEEN && t < TEEN + .2 ? 6 : 0, t);
  world(t, { look: [.6, -.5], nerv: .9, pupil: t > TEEN ? 2.6 : undefined, mouth: { ...G(t).mouth, sm: t > TEEN ? -.8 : 0 } }, { look: [-.8, 0], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.6 } });
}
function shotCR(t) {   // 18.3 – 22.4: Gary at 14, budget = 10 € of pocket money
  let c = lerpCam(t, 18.3, 19.3, [540, 960, 1.2], [540, 930, 1.04]);
  cam(...c, 0, t > 20.95 && t < 21.2 ? 8 : 0, t);
  world(t, { look: [.5, -.8], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -130], bend: 30 }, armL: { h: [-60, -120], bend: -20 } },
    { look: [-.6, -.3], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 } });
}
function shotE(t) {   // 22.4 – 28.4: the deadpan payoff back home
  let c = lerpCam(t, 22.4, 24.8, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 24.8) c = lerpCam(t, 24.8, 26.2, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 23.8, 24.2));
  let gp = G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 });
  gp = spit(gp, t, 22.5, 22.75, [PX, PY], 120); if (gp) gary(gp);
  vask(V(t, { x: 840, look: t < 23.8 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 26.2 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 25.2 ? null : 80 * seg(t, 25.2, 26.0), bar = .6 * seg(t, 25.2, 26.0);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 28.4 – end: end card through the portal (loops back to the year counter)
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 28.4), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 28.7, 29.0), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 29.3, 29.6), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 80, .6); }
  const ts = back(seg(q(t), 29.7, 29.95), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Ton réveillon cette année,', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('vous serez combien ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 6.0) shotA(t); else if (t < 7.9) shotB(t); else if (t < 8.5) shotC1(t); else if (t < 14.6) shotC(t);
  else if (t < 18.3) shotCV(t); else if (t < 22.4) shotCR(t); else if (t < 28.4) shotE(t); else shotF(t);
  wipe(t, 8.5); wipe(t, 22.4);
  if (t < 6.0) banner(t);
  if (t < 28.4) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
