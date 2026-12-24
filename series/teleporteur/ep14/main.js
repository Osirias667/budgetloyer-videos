// Le Téléporteur à loyer · ép. 14 « La facture de l’année » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 26.4;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .45, subs: [[0, 1.12, ['Et hop !']]] },
  { id: 'g2', who: 'GARY', t: 4.85, subs: [[0, 1.2, ['Bon…']], [1.2, 3.5, ['il m’a coûté', 'trois mois de loyer.']]] },
  { id: 'g3', who: 'GARY', t: 8.75, subs: [[0, 1.37, ['Plus la machine.']]] },
  { id: 'g4', who: 'GARY', t: 10.45, subs: [[0, 1.1, ['Et la télécommande :']], [1.1, 2.25, ['900 €.']]] },
  { id: 'g5', who: 'GARY', t: 13.05, subs: [[0, .95, ['Huit machines…']], [.95, 1.83, ['Huit FACTURES ?!']]] },
  { id: 'v1', who: 'VASK', t: 15.1, subs: [[0, .88, ['Gary.']]] },
  { id: 'g6', who: 'GARY', t: 16.55, subs: [[0, .5, ['Tout ?!']], [.5, 1.95, ['Mais… je l’ai', 'déjà dépensé !']]] },
  { id: 'v2', who: 'VASK', t: 19.45, subs: [[0, 1.0, ['Ou alors…']], [1.0, 2.6, ['on regarde ce qu’il', 'nous reste ce mois.']], [2.6, 3.7, ['Sur BudgetLoyer.com.']]] },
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
// the gift Vask gave Gary
function gift(x, y, t, tr) {   // tr: time of the rip (lid flies off)
  const u = seg(t, tr, tr + .5);
  shape(rr(x - 105, y - 170, 210, 170, 8), { fill: '#e8392b', lw: 7, shade: () => fillOnly(rect(x + 40, y - 175, 70, 180), '#c22d22', { boil: .3 }) });
  fillOnly(rect(x - 16, y - 170, 32, 170), '#ffe066', { boil: .2 }); stroke(rr(x - 16, y - 170, 32, 170, 2), 5);
  if (u < 1) {
    push(); translate(x + 260 * eo(u), y - 190 - 420 * Math.sin(u * Math.PI) ); rotate(u * 5);
    shape(rr(-118, -30, 236, 46, 8), { fill: '#e8392b', lw: 7 }); fillOnly(rect(-16, -30, 32, 46), '#ffe066', { boil: .2 });
    if (u < .05) { shape(spline([[0, -30], [-60, -90], [-70, -40]]), { fill: '#ffe066', lw: 6 }); shape(spline([[0, -30], [60, -90], [70, -40]]), { fill: '#ffe066', lw: 6 }); }
    pop();
  }
  // gift tag
  push(); translate(x - 92, y - 60); rotate(-.18);
  shape(rr(-70, -26, 140, 52, 8), { fill: '#fffdf6', lw: 5 }); text('Pour Gary', 0, 1, { font: '800 26px "Baloo 2"', fill: INK });
  pop();
}
// the receipt strip that shoots out of the box and unrolls across the floor
function strip(x, y, t, t0, reach = 1) {
  const u = eo(seg(t, t0, t0 + .7)), f = eio(seg(t, t0 + .5, t0 + 1.9)) * reach;
  if (u <= 0) return;
  const top = y - 160 - 400 * u, pts = [];
  pts.push([x - 60, y - 160]); pts.push([x - 60, top]);
  // curl over and down to the floor towards the right
  const fx = x + 60 + 620 * f;
  shape([[x - 60, y - 160], [x - 60, top], [x + 60, top], [x + 60, y - 160]], { fill: '#fffdf6', lw: 6, shade: () => { for (let k = 0; top + 30 + k * 34 < y - 170; k++) stroke([[x - 40, top + 30 + k * 34], [x + 30 - (k % 3) * 22, top + 30 + k * 34]], 4, { line: '#8a7f99' }); } });
  if (f > 0) {
    shape(noodle([x, top], [fx, FLOOR - 10], 160, 60, 60), { fill: '#fffdf6', lw: 6 });
    shape(ell(fx, FLOOR - 30, 46, 30, 18), { fill: '#f2ecdf', lw: 6 });
  }
  if (u > .6) text('FACTURE', x, top + 40, { font: '400 30px Bungee', fill: '#e8392b' });
}
// the bill, read line by line
const ROWS = [
  [6.1, 'Ép. 1 · Le téléporteur', '3 mois de loyer'],
  [9.0, 'Ép. 2 · Le duplicateur', '+ la machine'],
  [11.6, 'Ép. 4 · La télécommande', '900 €'],
  [14.0, 'Ép. 11 · 8 doubles', '8 factures'],
];
function bill(t, x = 560, y = 300, { stamp = -1 } = {}) {
  const n = ROWS.filter(r => t >= r[0]).length, h = 160 + 4 * 106 + 24;
  push(); translate(x, y);
  shape(rect(-360, 0, 720, h), { fill: '#fffdf6', lw: 8, shade: () => { for (let k = 0; k < 9; k++) fillOnly([[-360 + k * 80, h], [-320 + k * 80, h + 22], [-280 + k * 80, h]], '#fffdf6', { boil: .1 }); } });
  text('FACTURE 2026', 0, 52, { font: '400 58px Bungee', fill: '#e8392b' });
  text('Les machines de Gary', 0, 112, { font: '800 40px "Baloo 2"', fill: INK });
  stroke([[-320, 150], [320, 150]], 4, { line: '#8a7f99' });
  ROWS.forEach(([t0, a, b], i) => {
    if (t < t0) return;
    const k = back(seg(q(t), t0, t0 + .2), 2.2), yy = 206 + i * 106;
    push(); translate(0, yy); scale(1, k || .001);
    text(a, -320, -18, { font: '800 40px "Baloo 2"', fill: INK, align: 'left' });
    text(b, 320, 30, { font: '800 44px "Baloo 2"', fill: '#e8392b', align: 'right' });
    pop();
    stroke([[-320, yy + 56], [320, yy + 56]], 3, { line: '#d9d1c2' });
  });
  pop();
  return n;
}
function stampTout(t, t0, x, y, s = 1) {
  if (t < t0) return;
  const k = 1 + 1.6 * Math.max(0, 1 - seg(t, t0, t0 + .14)) ;
  push(); translate(x, y); rotate(-.12); scale(s * k);
  shape(rr(-330, -100, 660, 200, 20), { fill: 'rgba(255,250,240,.92)', lw: 0, stroke: false });
  stroke(rr(-320, -92, 640, 184, 18), 12, { line: '#e8392b' });
  text('RESTE À PAYER :', 0, -38, { font: '800 52px "Baloo 2"', fill: '#e8392b' });
  text('TOUT', 0, 40, { font: '400 92px Bungee', fill: '#e8392b' });
  pop();
}
// paper bands wrapping Gary like a present (w: 0 → 1), drawn over him; bow when w ≈ 1
function wrap(P, w, t) {
  if (w <= 0) return;
  const s = P.s ?? 1;
  push(); translate(P.x, P.y); scale(s);
  const n = Math.ceil(w * 5);
  for (let k = 0; k < n; k++) {
    const yy = -40 - k * 46, a = (k % 2 ? .18 : -.18), l = clamp(w * 5 - k, 0, 1);
    push(); translate(0, yy); rotate(a);
    shape(rr(-100 * l, -22, 200 * l, 44, 6), { fill: '#fffdf6', lw: 5, shade: () => stroke([[-70 * l, 0], [40 * l, 0]], 3, { line: '#8a7f99' }) });
    pop();
  }
  if (w >= .98) {
    push(); translate(0, -420); rotate(Math.sin(q(t) * 3) * .06);
    shape(spline([[0, 0], [-70, -50], [-80, 20]]), { fill: '#e8392b', lw: 6 }); shape(spline([[0, 0], [70, -50], [80, 20]]), { fill: '#e8392b', lw: 6 });
    shape(ell(0, 0, 18, 16, 12), { fill: '#c22d22', lw: 5 });
    pop();
  }
  pop();
}
function phone(x, y, s = 1, a = 0, k = 1) {   // « Il te reste ce mois »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Il te reste', 0, -92, { font: '800 34px "Baloo 2"', fill: INK }); text('ce mois', 0, -54, { font: '800 34px "Baloo 2"', fill: INK });
      text(`${Math.round(212 * k)} €`, 0, 12, { font: '400 66px Bungee', fill: '#2a9d8f' });
      text('jusqu’à la paie', 0, 62, { font: '800 26px "Baloo 2"', fill: '#6b5f7a' });
      fillOnly(rr(-92, 94, 184, 13, 6), '#e6e0d4', { boil: .1 }); fillOnly(rr(-92, 94, Math.max(13, 184 * .45 * k), 13, 6), '#2a9d8f', { boil: .1 });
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
const CUTS = [4.6, 15.0, 16.0, 19.2, 23.6];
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
  const out = t > 4.25 ? eo(seg(t, 4.25, 4.6)) : 0; if (out >= 1) return;
  reset(); translate(0, -360 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 14', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Son cadeau de Noël :', 0, 0, { font: '800 76px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('la facture de TOUTES ses machines', 0, 86, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 14 });
  pop();
  push(); translate(540, 470); shape(rr(-420, -34, 840, 68, 34), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui dépense sans compter', 0, 2, { font: '800 34px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.15, 'jingle_bells'); ev(1.15, 'rip'); ev(1.2, 'pop'); ev(1.25, 'printer', { d: .7 }); ev(1.7, 'paper', { d: 1.4 }); ev(3.4, 'squeeze');
ev(4.6, 'wipe');
ROWS.forEach(([t0], i) => { ev(t0, 'pop'); ev(t0 + .05, i === 3 ? 'ding2' : 'ding'); ev(t0 + .1, 'paper', { d: .7 }); });
ev(15.0, 'cut_silence'); ev(16.0, 'grab'); ev(16.12, 'logo'); ev(18.55, 'gulp');
ev(19.2, 'wipe'); ev(20.5, 'cloth'); ev(20.9, 'ding'); ev(21.2, 'count', { d: .8 }); ev(22.1, 'ding2');
ev(23.6, 'portal_open'); ev(23.9, 'logo'); ev(24.4, 'pop'); ev(24.7, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const TR = 1.15;    // the rip
function room(t) { flat(t); lights(t); tree(640, FLOOR - 30, t); }
function shotA(t) {   // 0 – 4.6: Gary opens Vask's present: a bill shoots out and unrolls
  const [cx, cy, z] = lerpCam(t, 0, 4.6, [560, 1060, 1.12], [540, 1000, 1.2]);
  cam(cx, cy, z, 0, t > TR && t < TR + .25 ? 10 : 0, t); room(t);
  const tq = q(t), hop = t < TR ? Math.abs(Math.sin(tq * 6)) * 14 : 0, dis = t > 2.6;
  gary(G(t, { x: 300, bob: -hop, look: t < TR ? [.3, .5] : dis ? [.8, .3] : [.2, -.9], pupil: dis ? 2.4 : undefined, mouth: { ...G(t).mouth, sm: dis ? -.8 : 1 }, armR: { h: [60, 115], bend: 20 }, armL: { h: [-10, 115], bend: -20 }, nerv: t < TR ? .4 : dis ? .7 : .2 }));
  gift(328, 1300, t, TR);
  strip(328, 1300, t, TR + .05);
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.4 ? [-.7, .2] : [-.6, .5], lid: .6, mouth: { ...V(t).mouth, sm: .15 } }));
}
function shotB(t) {   // 4.6 – 15.0: Gary reads the bill, line by line; the paper winds around him
  const c = lerpCam(t, 4.6, 15.0, [560, 900, 1.0], [560, 880, 1.06]);
  cam(...c, 0, ROWS.some(([j]) => t > j && t < j + .14) ? 8 : 0, t); room(t);
  bill(t, 560, 215);
  const tq = q(t), w = eio(seg(t, 6.0, 15.0)) * .7;
  const P = G(t, { x: 250, y: 1340, s: .95, look: [.5, -.8], nerv: .3 + .5 * seg(t, 8, 15), mouth: { ...G(t).mouth, sm: t < 9 ? -.3 : -.8 }, sweat: t > 11 ? 1 + (t * 1.7) % 1 : undefined, armR: { h: [70, -120 + Math.sin(tq * 5) * 8], bend: 30 }, armL: { h: [-40, -130], bend: -30 } });
  gary(P); wrap(P, w, t);
  vask(V(t, { x: 870, y: 1340, s: .82, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.6, -.5], lid: .6, mouth: { ...V(t).mouth, sm: -.3 } }));
}
function shotC(t) {   // 15.0 – 16.0: close-up, Vask: « Gary. »
  const [cx, cy, z] = lerpCam(t, 15.0, 16.0, [880, 700, 2.3], [880, 690, 2.45]);
  cam(cx, cy, z); room(t);
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.8, .4], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotD(t) {   // 16.0 – 19.2: Gary, wrapped up like a present; the stamp
  const c = lerpCam(t, 16.0, 19.2, [420, 1020, 1.6], [420, 1010, 1.75]);
  cam(...c, 0, t > 16.12 && t < 16.32 ? 9 : 0, t); room(t);
  const tq = q(t);
  const P = G(t, { x: 420, y: 1340, s: 1.1, look: t < 16.5 ? [.2, -.9] : [.3, -.3], pupil: 2.2, nerv: 1, sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -1 }, armR: { h: [60, 30], bend: 20 }, armL: { h: [-20, 30], bend: -20 } });
  gary(P); wrap(P, 1, t);
  reset(); stampTout(t, 16.12, 540, 360, 1.05);
}
function shotE(t) {   // 19.2 – 23.6: the deadpan payoff
  let c = lerpCam(t, 19.2, 20.8, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 20.8) c = lerpCam(t, 20.8, 21.9, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); room(t);
  const up = eo(seg(t, 20.4, 20.8));
  const P = G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: t > 22.4 ? .3 : -.7 }, nerv: .6, sweat: 1.3 });
  gary(P); wrap(P, 1, t);
  vask(V(t, { x: 840, look: t < 20.4 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 22.8 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 21.1, 21.9));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 23.6 – end: end card through the portal
  const T = 23.6;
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
  const ps = back(seg(q(t), T + .6, T + .9), 2);
  if (ps > 0) { reset(); phone(540, 930, 1.25 * ps, .04 + Math.sin(t * 2) * .02, 1); }
  const ts = back(seg(q(t), T + .85, T + 1.1), 2);
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, ta pire dépense', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('de 2026 ?', 0, 38, { font: '800 64px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 4.6) shotA(t); else if (t < 15.0) shotB(t); else if (t < 16.0) shotC(t); else if (t < 19.2) shotD(t); else if (t < 23.6) shotE(t); else shotF(t);
  wipe(t, 4.6, .2); wipe(t, 19.2, .2);
  if (t < 4.6) banner(t);
  if (t < 23.6) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
