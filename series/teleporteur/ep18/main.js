// Le Téléporteur à loyer · ép. 18 « Le bouclier anti-dépenses » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 28.7;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.72, ['Janvier à zéro euro !']], [1.72, 4.29, ['Avec mon bouclier,', 'plus aucune dépense ne passe !']]] },
  { id: 'v1', who: 'VASK', t: 5.1, subs: [[0, 1.73, ['… Et le bouclier,', 'il a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 7.3, subs: [[0, 1.0, ['Et bing !']], [1.0, 1.82, ['Pas de pizza !']], [1.82, 2.68, ['Pas de promos !']], [2.68, 3.52, ['Rien ne passe !']]] },
  { id: 'v2', who: 'VASK', t: 11.75, subs: [[0, .66, ['Gary.']], [.66, 2.76, ['Les pièces du bouclier…', 'tu te les fais livrer.']]] },
  { id: 'g4', who: 'GARY', t: 15.75, subs: [[0, 1.5, ['Quatre cent', 'quatre-vingts euros ?!']], [1.5, 2.62, ['Pour ne rien', 'dépenser ?!']]] },
  { id: 'g3', who: 'GARY', t: 19.1, subs: [[0, .45, ['Bon.']], [.45, 2.6, ['Le défi…', 'je le commence en février !']]] },
  { id: 'v3', who: 'VASK', t: 22.0, subs: [[0, .9, ['Ou alors…']], [.9, 2.9, ['on se fixe un repère', 'Achats en ligne.']], [2.9, 3.99, ['Sur BudgetLoyer.com.']]] },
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
// Gary's challenge note on the wall
function rulesNote(x, y, s = 1) {
  push(); translate(x, y); rotate(.04); scale(s);
  shape(rect(-150, -40, 300, 270), { fill: '#fff6b8', lw: 6 });
  shape(ell(0, -40, 14, 14, 10), { fill: '#e8392b', lw: 4 });
  text('JANVIER À 0 €', 0, 8, { font: '400 32px Bungee', fill: '#e8392b' });
  ['Pas de resto', 'Pas de livraison', 'Pas de promos'].forEach((l, i) => {
    text(l, -20, 70 + i * 52, { font: '800 36px "Baloo 2"', fill: INK });
    stroke([[100, 60 + i * 52], [112, 74 + i * 52], [132, 50 + i * 52]], 6, { line: '#2a9d8f' });
  });
  pop();
}
// the shield generator: the ring on legs, display shows the challenge
function machine(x, y, t, n = 'JANVIER : 0 €') {
  shape(rr(x - 230, y + 300, 460, 70, 16), { fill: '#6b5f7a', lw: 7 });
  stroke([[x - 160, y + 300], [x - 120, y + 200]], 14); stroke([[x + 160, y + 300], [x + 120, y + 200]], 14);
  stroke(ell(x, y, 250, 275, 40), 30, { line: '#3a3340' }); stroke(ell(x, y, 250, 275, 40), 16, { line: '#8e86a0' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; shape(ell(x + Math.cos(a) * 250, y + Math.sin(a) * 275, 14, 14, 10), { fill: (Math.floor(t * 4) + i) % 2 ? '#5ad1ff' : '#ffe066', lw: 4 }); }
  shape(rr(x - 170, y + 315, 340, 40, 8), { fill: '#241339', lw: 5 });
  text(n, x, y + 337, { font: '400 36px VT323', fill: '#9dffb0' });
}
// the bubble shield around Gary (hexagon shimmer); k = 0..1 grow, pop = 0..1 burst
function bubble(cx, cy, t, k = 1, burst = 0) {
  if (k <= 0 || burst >= 1) return;
  const r = 300 * k * (1 + burst * .35), ry = r * 1.2;
  shape(ell(cx, cy, r, ry, 48), { fill: 'rgba(90,209,255,.16)', lw: 7, line: '#5ad1ff', alpha: 1 - burst, boil: .6 });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * TAU + t * .8, hx = cx + Math.cos(a) * r * .62, hy = cy + Math.sin(a) * ry * .62;
    shape(ell(hx, hy, 34 * k, 34 * k, 6, .5), { fill: 'rgba(255,255,255,.06)', lw: 3, line: 'rgba(160,235,255,.7)', alpha: 1 - burst, boil: 0 });
  }
  stroke(arc(cx - r * .3, cy - ry * .35, r * .38, ry * .3, 3.6, 4.6), 10, { line: 'rgba(255,255,255,.75)', alpha: 1 - burst, boil: 0 });
  if (burst > 0) for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; dot(cx + Math.cos(a) * r * 1.1, cy + Math.sin(a) * ry * 1.1, 10 * (1 - burst), '#bdf0ff'); }
}
// things that try to get in (pizza slice, promo tag, delivery box)
function pizza(x, y, a = 0) {
  push(); translate(x, y); rotate(a);
  shape([[-70, -50], [70, -50], [0, 90]], { fill: '#f2b24a', lw: 6 });
  shape(rr(-78, -70, 156, 30, 14), { fill: '#c97a2b', lw: 6 });
  for (const [px, py] of [[-25, -20], [20, -15], [0, 25]]) shape(ell(px, py, 13, 13, 10), { fill: '#d9412b', lw: 4 });
  pop();
}
function promoTag(x, y, a = 0) {
  push(); translate(x, y); rotate(a);
  shape([[-90, -50], [60, -50], [100, 0], [60, 50], [-90, 50]], { fill: '#ff4fa3', lw: 6 });
  shape(ell(62, 0, 10, 10, 8), { fill: '#fff', lw: 4 });
  text('-50 %', -18, 2, { font: '400 40px Bungee', fill: '#fff' });
  pop();
}
function box(x, y, a = 0, s = 1, k = 0) {
  push(); translate(x, y); rotate(a); scale(s);
  shape(rect(-80, -60, 160, 120), { fill: ['#c9955a', '#b98447', '#d6a466'][k % 3], lw: 6 });
  fillOnly(rect(-14, -60, 28, 120), '#e9d3ae', { boil: 0 });
  shape(rect(-64, -36, 56, 34), { fill: '#fffdf6', lw: 3 });
  stroke([[-58, -26], [-16, -26]], 3); stroke([[-58, -14], [-26, -14]], 3);
  pop();
}
// blocked counter badge (screen space)
function blocked(t, hits) {
  const n = hits.filter(h => t >= h).length; if (!n) return;
  const k = back(seg(q(t), hits[n - 1], hits[n - 1] + .18), 2.4);
  reset(); push(); translate(780, 440); rotate(.05); scale(.8 + .2 * k);
  shape(rr(-190, -48, 380, 96, 24), { fill: '#241339', lw: 6 });
  text(`BLOQUÉ ×${n}`, 0, 2, { font: '400 50px Bungee', fill: '#9dffb0' });
  pop();
}
// pile of delivery boxes growing at the door: n boxes (staggered arrival from t0)
function pile(t, t0, x0, floor, n = 12, dt = .2) {
  for (let k = 0; k < n; k++) {
    const tk = t0 + k * dt; if (t < tk) continue;
    const u = Math.min(1, (t - tk) / .25), row = Math.floor(k / 3), col = k % 3;
    const x = x0 + col * 150 + (row % 2) * 60 + (hash(k) - .5) * 20, land = floor - 60 - row * 112;
    box(x, lerp(land - 500, land, ei(u)), (hash(k * 7) - .5) * .25, 1, k);
  }
}
// the order of the shield (example amounts)
function receipt(t, x, y, t0, tTot) {
  push(); translate(x, y); rotate(-.03);
  shape(rect(-340, 0, 680, 470), { fill: '#fffdf6', lw: 8 });
  text('COMMANDE DU BOUCLIER', 0, 56, { font: '400 42px Bungee', fill: '#7a4ad6' });
  const rows = [['Générateur de bulle', '289 €'], ['Piles géantes ×37', '148 €'], ['Livraison express', '43 €']];
  rows.forEach(([a, b], i) => {
    if (t < t0 + i * .22) return;
    const yy = 135 + i * 62;
    text(a, -300, yy, { font: '800 44px "Baloo 2"', fill: INK, align: 'left' });
    text(b, 300, yy, { font: '800 44px "Baloo 2"', fill: INK, align: 'right' });
  });
  if (t >= tTot) {
    const k = back(seg(q(t), tTot, tTot + .2), 2.4);
    push(); translate(0, 400); rotate(-.04); scale(k);
    shape(rr(-270, -46, 540, 92, 14), { fill: '#fff0f0', lw: 7, line: '#e8392b' });
    text('TOTAL : 480 €', 0, 2, { font: '400 50px Bungee', fill: '#e8392b' });
    pop();
  }
  text("montants d'exemple", 0, 500, { font: '700 24px "Baloo 2"', fill: '#fff', outlineW: 6 });
  pop();
}
function avalanche(t, t0, cx, floor) {
  for (let k = 0; k < 14; k++) {
    const tk = t0 + k * .1; if (t < tk) continue;
    const u = Math.min(1, (t - tk) / .35), land = floor - 60 - Math.floor(k / 4) * 100 - (k % 2) * 14;
    const x = cx - 230 + (k % 4) * 150 + (hash(k) - .5) * 40, y = lerp(-200, land, ei(u));
    box(x, y, (hash(k * 5) - .5) * .6 * (u < 1 ? 1 : .5), 1, k);
  }
}
function phone(x, y, s = 1, a = 0, k = 1) {   // « Repère Achats en ligne »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Repère', 0, -92, { font: '800 36px "Baloo 2"', fill: INK }); text('Achats en ligne', 0, -54, { font: '800 32px "Baloo 2"', fill: '#7a4ad6' });
      text(`${Math.round(40 * k)} €`, 0, 10, { font: '400 66px Bungee', fill: '#2a9d8f' });
      text('par mois', 0, 62, { font: '800 28px "Baloo 2"', fill: '#6b5f7a' });
      fillOnly(rr(-92, 94, 184, 13, 6), '#e6e0d4', { boil: .1 });
      fillOnly(rr(-92, 94, 184 * .3 * k, 13, 6), '#2a9d8f', { boil: .1 });
      text("montant d'exemple", 0, 150, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.0, 7.0, 11.6, 14.7, 18.6, 21.8, 26.2];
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
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 11.4, 18.4, 26.3]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 10.0, 21.2, 28.2]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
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
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 18', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Janvier à 0 € avec un bouclier…', 0, 0, { font: '800 62px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('devine ce qu’il a coûté', 0, 86, { font: '800 60px "Baloo 2"', fill: '#ffe066', outlineW: 14 });
  pop();
  push(); translate(540, 470); shape(rr(-440, -34, 880, 68, 34), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui fait janvier à 0 €', 0, 2, { font: '800 34px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
const HITS = [8.35, 9.2, 10.05];
ev(.15, 'pop'); ev(2.4, 'squeeze');
ev(5.0, 'wipe'); ev(7.0, 'wipe'); ev(7.5, 'zap');
for (const h of HITS) ev(h, 'pop');
ev(11.6, 'cut_silence');
for (let k = 0; k < 12; k++) ev(12.0 + k * .2 + .25, 'paper_hit');
ev(14.7, 'wipe');
ev(14.85, 'printer', { d: .8 }); ev(15.55, 'ding2'); ev(15.75, 'count', { d: 1.6 });
ev(18.6, 'cut_silence'); ev(18.85, 'zap');
for (let k = 0; k < 14; k++) ev(19.0 + k * .1 + .33, 'paper_hit');
ev(21.5, 'gulp');
ev(21.8, 'wipe'); ev(23.0, 'cloth'); ev(23.4, 'ding'); ev(23.6, 'count', { d: .8 }); ev(24.5, 'ding2');
ev(26.2, 'portal_open'); ev(26.5, 'logo'); ev(27.0, 'pop'); ev(27.3, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const TB = 7.5;   // shield on
function room(t) { flat(t); rulesNote(870, 470, .78); }
const PX = 650, PY = 760;
function gHand(P) { const s = P.s ?? 1, f = P.face ?? 1, a = P.armR || { h: [10, 90] }; return [P.x + f * s * (56 + a.h[0]), P.y + (P.bob || 0) + s * (-196 + a.h[1]) * (P.sq ?? 1)]; }
function shotA(t) {   // 0 – 5.0: Gary presents the shield generator
  const [cx, cy, z] = lerpCam(t, 0, 5.0, [560, 1020, 1.08], [540, 980, 1.16]);
  cam(cx, cy, z); room(t);
  machine(PX, PY, t);
  portal(PX, PY, 150, t * 2, { open: .35 + .1 * Math.sin(t * 4), sx: .9 });
  const tq = q(t), hop = Math.abs(Math.sin(tq * 5)) * 12;
  const P = G(t, { x: 230, bob: -hop, look: [.4, -.5], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [60, -130], bend: 20 }, armL: { h: [-40, 100], bend: -20 }, nerv: .4 });
  gary(P);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .1], lid: .62, mouth: { ...V(t).mouth, sm: -.2 } }));
}
function shotB(t) {   // 5.0 – 7.0: Vask, flat question
  const [cx, cy, z] = lerpCam(t, 5.0, 7.0, [860, 830, 2.2], [860, 825, 2.35]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.8, .3], lid: .66, brow: -.3, mouth: { ...V(t).mouth, sm: -.5 } }));
}
// an item flies at the bubble, bounces off at th
function incoming(t, th, draw, fromX, fromY, hitX, hitY, outX, outY) {
  if (t < th - .45 || t > th + .8) return;
  if (t < th) { const u = seg(t, th - .45, th); draw(lerp(fromX, hitX, u), lerp(fromY, hitY, u), u * 3); }
  else { const u = seg(t, th, th + .8); draw(lerp(hitX, outX, eo(u)), lerp(hitY, outY, eo(u)) - Math.sin(u * Math.PI) * 180, 3 + u * 8); }
}
function shotC(t) {   // 7.0 – 11.6: shield on — pizza, promo, box bounce off
  const [cx, cy, z] = lerpCam(t, 7.0, 11.6, [560, 960, 1.0], [560, 940, 1.05]);
  cam(cx, cy, z, 0, t > 7.45 && t < 7.6 ? 8 : 0, t); room(t);
  machine(PX + 120, PY, t, 'BOUCLIER : ON');
  portal(PX + 120, PY, 150, t * 2, { open: .4, sx: .9 });
  vask(V(t, { x: 985, s: .85, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .6 }));
  const P = G(t, { x: 300, look: [.5, -.6], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [60, -150], bend: 20 }, armL: { h: [-60, -150], bend: -20 }, bob: -Math.abs(Math.sin(q(t) * 6)) * 20 });
  gary(P);
  const k = t < TB ? 0 : back(seg(t, TB, TB + .35), 1.6);
  const wob = HITS.reduce((a, h) => a + (t > h && t < h + .3 ? Math.sin((t - h) * 40) * 12 * (1 - (t - h) / .3) : 0), 0);
  bubble(300 + wob, FLOOR - 300, t, k);
  incoming(t, HITS[0], (x, y, a) => pizza(x, y, a), 1200, 500, 560, 900, 1300, 300);
  incoming(t, HITS[1], (x, y, a) => promoTag(x, y, a), -300, 600, 60, 900, -400, 250);
  incoming(t, HITS[2], (x, y, a) => box(x, y, a, .9, 1), 1200, 1100, 560, 1060, 1350, 700);
  if (t > 7.7) tag(t, 7.7, 'BOUCLIER_ACTIF', 'dépenses : 0 €', '#241339', '#9dffb0');
  blocked(t, HITS);
}
function shotC2(t) {   // 11.6 – 14.7: Vask, deadpan, the delivery boxes piling up behind him
  const [cx, cy, z] = lerpCam(t, 11.6, 14.7, [820, 900, 1.6], [800, 880, 1.5]);
  cam(cx, cy, z); room(t);
  pile(t, 12.0, 500, FLOOR, 12, .2);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.9, .4], lid: .64, brow: -.2, mouth: { ...V(t).mouth, sm: -.4 } }));
}
function shotD(t) {   // 14.7 – 18.6: the order of the shield
  const [cx, cy, z] = lerpCam(t, 14.7, 18.6, [560, 900, 1.0], [560, 900, 1.06]);
  cam(cx, cy, z); room(t);
  pile(t, 0, 560, FLOOR, 12, 0);
  push(); translate(600, 240); scale(.8); receipt(t, 0, 0, 14.85, 15.55); pop();
  const P = G(t, { x: 240, lid: .45, look: t < 15.6 ? [.3, .1] : [.5, -.9], pupil: t > 15.7 ? 2.4 : undefined, nerv: .3 + .5 * seg(t, 15.6, 16.1), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -.7 }, armR: { h: [40, -130], bend: 20 }, armL: { h: [-40, -130], bend: -20 } });
  gary(P);
  bubble(240, FLOOR - 300, t, 1);
}
function shotE(t) {   // 18.6 – 21.8: the bubble pops — all the boxes fall on Gary (end of the no-brand cut)
  const [cx, cy, z] = lerpCam(t, 18.6, 21.8, [450, 1000, 1.12], [450, 1010, 1.2]);
  cam(cx, cy, z, 0, t > 18.85 && t < 19.1 ? 9 : 0, t); room(t);
  machine(PX + 120, PY, t, t < 18.85 ? 'BOUCLIER : ON' : 'BOUCLIER : OFF');
  const P = G(t, { x: 360, look: t < 19.0 ? [.4, -.3] : [.2, -.9], pupil: t > 19.0 ? 2.3 : undefined, nerv: .3 + .6 * seg(t, 19.0, 20.2), sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: t < 18.9 ? .2 : -1 }, armR: { h: [60, -130], bend: 20 }, armL: { h: [-30, -140], bend: -20 } });
  gary(P);
  bubble(360, FLOOR - 300, t, 1, seg(t, 18.85, 19.1));
  avalanche(t, 19.0, 360, FLOOR);
  if (t > 18.9) { reset(); const k = back(seg(q(t), 18.9, 19.1), 2); push(); translate(540, 420); scale(k); rotate(-.04); shape(rr(-340, -62, 680, 124, 30), { fill: '#e8392b', lw: 7 }); text('JOUR 2 · −480 €', 0, 2, { font: '400 60px Bungee', fill: '#fff3d6' }); pop(); }
}
function shotF(t) {   // 21.8 – 26.2: Vask, the BudgetLoyer line + phone (Gary under the boxes)
  let c = lerpCam(t, 21.8, 23.0, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 23.0) c = lerpCam(t, 23.0, 24.2, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); room(t);
  gary(G(t, { x: 200, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .5, sweat: 1.3 }));
  for (let k = 0; k < 6; k++) box(110 + (k % 3) * 120 + (hash(k) - .5) * 30, FLOOR - 50 - Math.floor(k / 3) * 100, (hash(k * 5) - .5) * .4, 1, k);
  const up = eo(seg(t, 22.7, 23.1));
  vask(V(t, { x: 840, look: t < 22.7 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 25.6 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 23.4, 24.4));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotG(t) {   // 26.2 – end: end card through the portal
  const T = 26.2;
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
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, janvier à 0 €…', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('tu tiens combien de jours ?', 0, 38, { font: '800 62px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.0) shotA(t); else if (t < 7.0) shotB(t); else if (t < 11.6) shotC(t); else if (t < 14.7) shotC2(t); else if (t < 18.6) shotD(t); else if (t < 21.8) shotE(t); else if (t < 26.2) shotF(t); else shotG(t);
  wipe(t, 5.0, .2); wipe(t, 14.7, .2); wipe(t, 21.8, .2);
  if (t < 5.0) banner(t);
  if (t < 26.2) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
