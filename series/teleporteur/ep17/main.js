// Le Téléporteur à loyer · ép. 17 « La pause du 31 » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 28.0;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.05, ['Au 1er janvier,']], [1.05, 2.0, ['tout augmente !']], [2.0, 4.34, ['Alors cette année…', 'je mets le temps sur pause !']]] },
  { id: 'v1', who: 'VASK', t: 5.15, subs: [[0, 1.73, ['… Et la pause,', 'elle coûte combien ?']]] },
  { id: 'g2', who: 'GARY', t: 7.3, subs: [[0, .95, ['Et clic !']], [.95, 1.85, ['Plus de janvier !']], [1.85, 2.74, ['Plus de hausses !']], [2.74, 3.65, ['Je suis libre !']]] },
  { id: 'v2', who: 'VASK', t: 11.75, subs: [[0, .65, ['Gary.']], [.65, 2.04, ['Ta machine est branchée', 'sur le compteur.']]] },
  { id: 'g4', who: 'GARY', t: 15.1, subs: [[0, 1.08, ['Deux mille euros ?!']], [1.08, 2.04, ['Pour une seule minute ?!']]] },
  { id: 'g3', who: 'GARY', t: 17.6, subs: [[0, .6, ['Bon.']], [.6, 1.9, ['Je relance le temps…']], [1.9, 3.42, ['et tout janvier', 'me tombe dessus ?!']]] },
  { id: 'v3', who: 'VASK', t: 21.4, subs: [[0, .82, ['Ou alors…']], [.82, 2.4, ['on regarde ce qu’il', 'nous reste ce mois.']], [2.4, 3.55, ['Sur BudgetLoyer.com.']]] },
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
// fireworks in the window (frozen when t is frozen)
function fireworks(t) {
  const cols = ['#ffe066', '#ff4fa3', '#5ad1ff'];
  for (let k = 0; k < 3; k++) {
    const u = ((t * .6 + k * .37) % 1), cx = 40 + k * 90, cy = 420 + (k % 2) * 90, r = 20 + u * 70;
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; dot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 7 * (1 - u * .6), cols[k]); }
  }
}
// Gary's list of what goes up on 1 January (sourced: gas prix repère +3,9 %, lettre verte 1,67 €)
function janNote(x, y, s = 1) {
  push(); translate(x, y); rotate(.04); scale(s);
  shape(rect(-150, -40, 300, 270), { fill: '#fff6b8', lw: 6 });
  shape(ell(0, -40, 14, 14, 10), { fill: '#e8392b', lw: 4 });
  text('1ER JANVIER', 0, 8, { font: '400 36px Bungee', fill: '#e8392b' });
  text('Gaz : +3,9 %', 0, 70, { font: '800 38px "Baloo 2"', fill: INK });
  text('Timbre : 1,67 €', 0, 122, { font: '800 38px "Baloo 2"', fill: INK });
  text('Loyer de janvier', 0, 174, { font: '800 36px "Baloo 2"', fill: INK });
  text('(prix repère du gaz)', 0, 212, { font: '700 22px "Baloo 2"', fill: '#6b5f7a' });
  pop();
}
// the remote with its big pause button, held at (x, y)
function remote(x, y, s = 1, pressed = 0) {
  push(); translate(x, y); scale(s); rotate(-.2);
  shape(rr(-38, -90, 76, 170, 16), { fill: '#3a3340', lw: 6 });
  shape(ell(0, -40, 26, 26, 14), { fill: pressed ? '#ffe066' : '#e8392b', lw: 5 });
  fillOnly(rect(-10, -54, 7, 28), '#fff', { boil: 0 }); fillOnly(rect(4, -54, 7, 28), '#fff', { boil: 0 });
  for (let i = 0; i < 3; i++) shape(rr(-22, 0 + i * 24, 44, 14, 6), { fill: '#8e86a0', lw: 3 });
  pop();
}
// confetti frozen in mid-air (fixed seed)
function frozenConfetti(n = 40) {
  const cols = ['#ff4fa3', '#ffe066', '#5ad1ff', '#7be07b', '#ff9a3c'];
  for (let i = 0; i < n; i++) {
    const px = -60 + hash(i * 3.7) * 1200, py = 260 + hash(i * 9.1) * 900;
    push(); translate(px, py); rotate(hash(i) * 6); fillOnly(rect(-10, -5, 20, 10), cols[i % 5], { boil: 0 }); pop();
  }
}
// the machine: a ring on legs with its clock display
function machine(x, y, t, n = '31/12 23:59:59') {
  shape(rr(x - 230, y + 300, 460, 70, 16), { fill: '#6b5f7a', lw: 7 });
  stroke([[x - 160, y + 300], [x - 120, y + 200]], 14); stroke([[x + 160, y + 300], [x + 120, y + 200]], 14);
  stroke(ell(x, y, 250, 275, 40), 30, { line: '#3a3340' }); stroke(ell(x, y, 250, 275, 40), 16, { line: '#8e86a0' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; shape(ell(x + Math.cos(a) * 250, y + Math.sin(a) * 275, 14, 14, 10), { fill: (Math.floor(t * 4) + i) % 2 ? '#9dffb0' : '#ffe066', lw: 4 }); }
  shape(rr(x - 170, y + 315, 340, 40, 8), { fill: '#241339', lw: 5 });
  text(n, x, y + 337, { font: '400 36px VT323', fill: '#9dffb0' });
}
// big « ‖ PAUSE » badge (screen space)
function pauseBadge(t, t0) {
  if (t < t0) return;
  const p = back(seg(q(t), t0, t0 + .2), 2);
  reset(); push(); translate(540, 420); scale(p); rotate(-.04);
  shape(rr(-300, -62, 600, 124, 30), { fill: '#241339', lw: 7 });
  fillOnly(rect(-230, -36, 22, 72), '#ffe066', { boil: 0 }); fillOnly(rect(-196, -36, 22, 72), '#ffe066', { boil: 0 });
  text('PAUSE', 40, 2, { font: '400 64px Bungee', fill: '#fff3d6' });
  pop();
}
// electricity meter whose digits race even though time is frozen
function meter(x, y, t, t0) {
  push(); translate(x, y);
  shape(rr(-120, -90, 240, 180, 18), { fill: '#e2d6bd', lw: 7 });
  text('COMPTEUR', 0, -55, { font: '800 30px "Baloo 2"', fill: INK });
  shape(rr(-96, -30, 192, 60, 8), { fill: '#241339', lw: 5 });
  const v = Math.floor(Math.max(0, t - t0) * 4321) % 100000;
  text(String(v).padStart(5, '0'), 0, 2, { font: '400 52px VT323', fill: '#9dffb0' });
  const a = t * 14; stroke([[0, 60], [Math.cos(a) * 26, 60 + Math.sin(a) * 26]], 6, { line: '#e8392b' });
  pop();
}
// the bill of the pause (example amounts)
function receipt(t, x, y, t0, tTot) {
  push(); translate(x, y); rotate(-.03);
  shape(rect(-330, 0, 660, 470), { fill: '#fffdf6', lw: 8 });
  text('FACTURE DE LA PAUSE', 0, 56, { font: '400 44px Bungee', fill: '#7a4ad6' });
  const rows = [['Durée de la pause', '1 min'], ['Électricité', '1 950 €'], ['Antigel temporel', '50 €']];
  rows.forEach(([a, b], i) => {
    if (t < t0 + i * .2) return;
    const yy = 135 + i * 62;
    text(a, -290, yy, { font: '800 44px "Baloo 2"', fill: INK, align: 'left' });
    text(b, 290, yy, { font: '800 44px "Baloo 2"', fill: INK, align: 'right' });
  });
  if (t >= tTot) {
    const k = back(seg(q(t), tTot, tTot + .2), 2.4);
    push(); translate(0, 400); rotate(-.04); scale(k);
    shape(rr(-280, -46, 560, 92, 14), { fill: '#fff0f0', lw: 7, line: '#e8392b' });
    text('TOTAL : 2 000 €', 0, 2, { font: '400 50px Bungee', fill: '#e8392b' });
    pop();
  }
  text("montants d'exemple", 0, 500, { font: '700 24px "Baloo 2"', fill: '#fff', outlineW: 6 });
  pop();
}
// envelopes of January falling (sourced labels: gas +3,9 %, stamp 1,67 €; the others are generic)
const ENV = [['LOYER', 'janvier', '#e8392b'], ['GAZ', '+3,9 %', '#2a9d8f'], ['TIMBRES', '1,67 €', '#7a4ad6'], ['FACTURE', 'box', '#ef8a2b'], ['LOYER', 'janvier', '#e8392b'], ['ÉLECTRICITÉ', '', '#2a6dd4'], ['FACTURE', 'assurance', '#ef8a2b'], ['GAZ', '+3,9 %', '#2a9d8f'], ['LOYER', 'janvier', '#e8392b'], ['FACTURE', '', '#7a4ad6']];
function envelope(x, y, a, k) {
  const [l1, l2, c] = ENV[k % ENV.length];
  push(); translate(x, y); rotate(a);
  shape(rect(-120, -70, 240, 140), { fill: '#fffdf6', lw: 6 });
  stroke([[-120, -70], [0, 5], [120, -70]], 5);
  fillOnly(rect(-100, 20, 200, 36), c, { boil: 0 });
  text(l1, 0, 40, { font: '800 30px "Baloo 2"', fill: '#fff' });
  if (l2) text(l2, 0, -28, { font: '800 30px "Baloo 2"', fill: c });
  pop();
}
function avalanche(t, t0, cx, floor) {
  for (let k = 0; k < 16; k++) {
    const tk = t0 + k * .09; if (t < tk) continue;
    const u = Math.min(1, (t - tk) / .35), land = floor - 60 - Math.floor(k / 4) * 70 - (k % 2) * 20;
    const x = cx - 170 + (k % 4) * 115 + (hash(k) - .5) * 40, y = lerp(-200, land, ei(u));
    envelope(x, y, (hash(k * 5) - .5) * .8 * (u < 1 ? 1 : .6), k);
  }
}
function phone(x, y, s = 1, a = 0, k = 1) {   // « Il te reste ce mois »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Il te reste', 0, -92, { font: '800 36px "Baloo 2"', fill: INK }); text('ce mois', 0, -54, { font: '800 36px "Baloo 2"', fill: '#7a4ad6' });
      text(`${Math.round(412 * k)} €`, 0, 10, { font: '400 66px Bungee', fill: '#2a9d8f' });
      text('loyer compris', 0, 62, { font: '800 28px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.0, 7.0, 11.6, 14.0, 17.4, 21.2, 25.5];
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
  const out = t > 4.7 ? eo(seg(t, 4.7, 5.0)) : 0; if (out >= 1) return;
  reset(); translate(0, -360 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 17', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Il met le temps sur pause…', 0, 0, { font: '800 68px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('pour éviter janvier. La facture ?', 0, 86, { font: '800 58px "Baloo 2"', fill: '#ffe066', outlineW: 14 });
  pop();
  push(); translate(540, 470); shape(rr(-440, -34, 880, 68, 34), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui veut sauter janvier', 0, 2, { font: '800 34px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.15, 'pop'); ev(2.4, 'squeeze');
ev(5.0, 'wipe'); ev(7.0, 'wipe'); ev(7.52, 'zap'); ev(7.56, 'freeze');
ev(9.2, 'pop'); ev(10.1, 'pop');
ev(11.6, 'cut_silence'); ev(14.0, 'wipe');
ev(14.15, 'printer', { d: .8 }); ev(14.95, 'ding2'); ev(15.15, 'count', { d: 1.6 });
ev(17.4, 'cut_silence'); ev(18.95, 'zap'); ev(19.05, 'unfreeze');
for (let k = 0; k < 16; k++) ev(19.4 + k * .09 + .33, 'paper_hit');
ev(20.9, 'gulp');
ev(21.2, 'wipe'); ev(22.4, 'cloth'); ev(22.8, 'ding'); ev(23.0, 'count', { d: .8 }); ev(23.9, 'ding2');
ev(25.5, 'portal_open'); ev(25.8, 'logo'); ev(26.3, 'pop'); ev(26.6, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const TF = 7.56, TU = 19.05;   // freeze / unfreeze
const frozen = t => t >= TF && t < TU;
const wt = t => frozen(t) ? TF : t;   // world time
function room(t) { flat(wt(t)); fireworks(wt(t)); lights(wt(t)); janNote(870, 470, .78); }
const PX = 650, PY = 760;
function gHand(P) { const s = P.s ?? 1, f = P.face ?? 1, a = P.armR || { h: [10, 90] }; return [P.x + f * s * (56 + a.h[0]), P.y + (P.bob || 0) + s * (-196 + a.h[1]) * (P.sq ?? 1)]; }
function tint(t) { if (!frozen(t)) return; const u = Math.min(1, (t - TF) / .15); reset(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(110,170,255,${.16 * u})`; g.fillRect(0, 0, W, H); }
function shotA(t) {   // 0 – 5.0: Gary with the remote, the machine set to 31/12 23:59:59
  const [cx, cy, z] = lerpCam(t, 0, 5.0, [560, 1020, 1.08], [540, 980, 1.16]);
  cam(cx, cy, z); room(t);
  machine(PX, PY, t);
  portal(PX, PY, 150, t * 2, { open: .35 + .1 * Math.sin(t * 4), sx: .9 });
  const tq = q(t), hop = Math.abs(Math.sin(tq * 5)) * 12;
  const P = G(t, { x: 230, bob: -hop, look: [.4, -.5], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [60, -130], bend: 20 }, armL: { h: [-40, 100], bend: -20 }, nerv: .4 });
  gary(P); const [hx, hy] = gHand(P); remote(hx + 6, hy - 40, 1.0);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .1], lid: .62, mouth: { ...V(t).mouth, sm: -.2 } }));
}
function shotB(t) {   // 5.0 – 7.0: Vask, flat question
  const [cx, cy, z] = lerpCam(t, 5.0, 7.0, [860, 830, 2.2], [860, 825, 2.35]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.8, .3], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.5 } }));
}
function shotC(t) {   // 7.0 – 11.6: click — the world freezes, Gary dances among frozen confetti
  const [cx, cy, z] = lerpCam(t, 7.0, 11.6, [560, 960, 1.0], [560, 940, 1.05]);
  cam(cx, cy, z, 0, t > 7.5 && t < 7.65 ? 8 : 0, t); room(t);
  machine(PX, PY, wt(t), frozen(t) ? 'PAUSE ‖ 23:59:59' : '31/12 23:59:59');
  portal(PX, PY, 150, wt(t) * 2, { open: .4, sx: .9 });
  vask(V(t, { x: 985, s: .85, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .6 }));
  if (frozen(t)) frozenConfetti(44);
  const tq = q(t), u = seg(t, 8.2, 11.4);
  const x = t < 8.2 ? 300 : 300 + Math.sin(u * Math.PI * 2) * 150, hop = t > 8.2 ? Math.abs(Math.sin(tq * 6)) * 40 : 0;
  const press = t >= 7.45 && t < 7.7;
  const P = G(t, { x, bob: -hop, face: t > 8.2 && Math.cos(u * Math.PI * 2) < 0 ? -1 : 1, look: [.5, -.6], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [60, -130], bend: 20 }, armL: { h: [-60, -150], bend: -20 } });
  gary(P); const [hx, hy] = gHand(P); remote(hx + 6 * (P.face ?? 1), hy - 40, 1.0, press);
  tint(t);
  if (t > 7.7) tag(t, 7.7, 'TEMPS_EN_PAUSE', '23:59:59 · pour toujours', '#241339', '#9dffb0');
  pauseBadge(t, 7.6);
}
function shotC2(t) {   // 11.6 – 14.0: Vask, deadpan, the meter spinning on the wall
  const [cx, cy, z] = lerpCam(t, 11.6, 14.0, [840, 830, 1.9], [840, 825, 2.05]);
  cam(cx, cy, z); room(t);
  if (frozen(t)) frozenConfetti(44);
  meter(640, 700, t, 7.56);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.9, .4], lid: .64, brow: -.2, mouth: { ...V(t).mouth, sm: -.4 } }));
  tint(t);
}
function shotD(t) {   // 14.0 – 17.4: the bill of the pause
  const [cx, cy, z] = lerpCam(t, 14.0, 17.4, [560, 900, 1.0], [560, 900, 1.06]);
  cam(cx, cy, z); room(t);
  if (frozen(t)) frozenConfetti(30);
  push(); translate(640, 240); scale(.8); receipt(t, 0, 0, 14.15, 14.95); pop();
  meter(880, 760, t, 7.56);
  vask(V(t, { x: 880, look: [-.6, .2], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 } }));
  const P = G(t, { x: 190, lid: .45, look: t < 15.0 ? [.3, .1] : [.5, -.9], pupil: t > 15.1 ? 2.4 : undefined, nerv: .3 + .5 * seg(t, 15.0, 15.5), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -.7 }, armR: { h: [40, -130], bend: 20 }, armL: { h: [-40, -130], bend: -20 } });
  gary(P);
  tint(t);
}
function shotE(t) {   // 17.4 – 21.2: Gary restarts time — all of January falls on him (end of the no-brand cut)
  const [cx, cy, z] = lerpCam(t, 17.4, 21.2, [450, 1000, 1.12], [450, 1010, 1.2]);
  cam(cx, cy, z, 0, t > 19.05 && t < 19.3 ? 9 : 0, t); room(t);
  if (frozen(t)) frozenConfetti(30);
  machine(PX + 120, PY, wt(t), frozen(t) ? 'PAUSE ‖ 23:59:59' : '00:00 · 01/01');
  const press = t >= 18.9 && t < 19.15;
  const P = G(t, { x: 360, look: t < 19.2 ? [.4, -.3] : [.2, -.9], pupil: t > 19.2 ? 2.3 : undefined, nerv: .3 + .6 * seg(t, 19.2, 20.4), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: t < 19 ? .2 : -1 }, armR: { h: [60, -130], bend: 20 }, armL: { h: [-30, -140], bend: -20 } });
  gary(P); const [hx, hy] = gHand(P); remote(hx + 6, hy - 40, 1.0, press);
  avalanche(t, 19.4, 360, FLOOR);
  tint(t);
  if (t > 19.1) { reset(); const k = back(seg(q(t), 19.1, 19.3), 2); push(); translate(540, 420); scale(k); rotate(-.04); shape(rr(-330, -62, 660, 124, 30), { fill: '#e8392b', lw: 7 }); text('1ER JANVIER', 0, 2, { font: '400 64px Bungee', fill: '#fff3d6' }); pop(); }
}
function shotF(t) {   // 21.2 – 25.5: Vask, the BudgetLoyer line + phone (Gary under the envelopes)
  let c = lerpCam(t, 21.2, 22.4, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 22.4) c = lerpCam(t, 22.4, 23.6, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); room(t);
  gary(G(t, { x: 200, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .5, sweat: 1.3 }));
  for (let k = 0; k < 8; k++) envelope(130 + (k % 2) * 120 + (hash(k) - .5) * 30, FLOOR - 50 - Math.floor(k / 2) * 62, (hash(k * 5) - .5) * .5, k);
  const up = eo(seg(t, 22.1, 22.5));
  vask(V(t, { x: 840, look: t < 22.1 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 24.9 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 22.8, 23.8));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotG(t) {   // 25.5 – end: end card through the portal
  const T = 25.5;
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
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, ta première facture', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('de 2027, c’est laquelle ?', 0, 38, { font: '800 64px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.0) shotA(t); else if (t < 7.0) shotB(t); else if (t < 11.6) shotC(t); else if (t < 14.0) shotC2(t); else if (t < 17.4) shotD(t); else if (t < 21.2) shotE(t); else if (t < 25.5) shotF(t); else shotG(t);
  wipe(t, 5.0, .2); wipe(t, 14.0, .2); wipe(t, 21.2, .2);
  if (t < 5.0) banner(t);
  if (t < 25.5) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
