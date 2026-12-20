// Le Téléporteur à loyer · ép. 12 « Chambre d'aliens » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, noodle, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, mouth, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 34.2;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.2, ['Le loyer', 'est trop cher ?']], [1.2, 2.12, ['Pas de problème :']], [2.12, 3.0, ['je loue l’appart…']], [3.0, 4.1, ['à des ALIENS !']]] },
  { id: 'v1', who: 'VASK', t: 4.9, subs: [[0, 1.35, ['… Avec nous dedans ?']]] },
  { id: 'g2', who: 'GARY', t: 7.7, subs: [[0, 1.9, ['Un alien :', '100 € la nuit !']], [1.9, 3.56, ['Trois aliens…', '300 !']], [3.56, 5.3, ['Dix aliens…', 'MILLE !']]] },
  { id: 'v2', who: 'VASK', t: 13.6, subs: [[0, .95, ['Gary.']], [.95, 2.15, ['Y en a un', 'dans la baignoire.']], [2.15, 3.5, ['Il pond.']]] },
  { id: 'g3', who: 'GARY', t: 17.5, subs: [[0, .62, ['Attends…']], [.62, 1.38, ['UNE étoile ?!']], [1.38, 2.6, ['« Hôte trop', 'bruyant » ?!']]] },
  { id: 'v3', who: 'VASK', t: 20.35, subs: [[0, 1.28, ['Moi, j’en ai cinq.']], [1.28, 2.82, ['Et sans l’accord', 'du proprio…']], [2.82, 4.1, ['il peut TOUT', 'te réclamer.']]] },
  { id: 'g4', who: 'GARY', t: 24.75, subs: [[0, .5, ['Tout ?!']], [.5, 2.1, ['Mais… je l’ai', 'déjà dépensé !']]] },
  { id: 'v4', who: 'VASK', t: 27.55, subs: [[0, 1.1, ['Ou alors…']], [1.1, 2.62, ['on regarde ce qu’il', 'nous reste ce mois.']], [2.62, 4.2, ['Sur BudgetLoyer.com.']]] },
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
// HÔTE-PORT: the machine that rents the flat to travellers from other planets
function invitator(x, y, s = 1, t = 0, { on = 0 } = {}) {
  push(); translate(x, y); scale(s);
  const tq = q(t); translate(on ? Math.sin(tq * 30) * 3 : 0, 0);
  for (const sx of [-1, 1]) { stroke([[sx * 70, -300], [sx * 100, -372]], 7); shape(ell(sx * 100, -380, 17, 17, 14), { fill: on && Math.floor(tq * 8) % 2 ? '#ffe066' : '#ff4fa3', lw: 5 }); }
  shape(rr(-170, -300, 340, 300, 22), { fill: '#bfe7c8', lw: 7, shade: () => fillOnly(rect(70, -310, 120, 320), '#93c9a2', { boil: .3 }) });
  // a bed under a little planet
  shape(ell(88, -232, 34, 34, 20), { fill: '#b07be0', lw: 5 }); stroke(ell(88, -232, 56, 13, 24), 5, { line: '#ffd23c' });
  shape(rr(-140, -190, 170, 46, 10), { fill: '#fff8ec', lw: 5 }); shape(rr(-92, -196, 122, 52, 12), { fill: '#ef5b3f', lw: 5 }); stroke([[-144, -232], [-144, -126]], 8); stroke([[34, -170], [34, -126]], 8);
  shape(rr(-150, -96, 300, 78, 10), { fill: '#1f2a33', lw: 5 });
  text(on ? '100 €/NUIT' : 'HÔTE-PORT', 0, -55, { font: '400 60px VT323', fill: on ? '#9dffb0' : '#ffd36e' });
  pop();
}
// —— original travellers: one parametric body, four silhouettes ——
const AL = [
  { c: '#7fd63c', d: '#57a824', k: 0, eyes: 3, bag: '#e8392b' }, { c: '#b07be0', d: '#8550b8', k: 1, eyes: 1, bag: '#ffd23c' },
  { c: '#ffb03c', d: '#d9861a', k: 2, eyes: 2, bag: '#2a9d8f' }, { c: '#4fc3e8', d: '#2b94bb', k: 3, eyes: 4, bag: '#ff4fa3' },
  { c: '#ff7fa8', d: '#d9537f', k: 0, eyes: 1, bag: '#5b6fd6' }, { c: '#9df0d0', d: '#64c4a0', k: 2, eyes: 3, bag: '#ef5b3f' },
];
function alien(x, y, s, t, i, { look = [0, 0], o = 0, sm = .8, bag = true, sq = 1, wave = 0, legs = true, cap = false, face = 1 } = {}) {
  const A = AL[i % AL.length], tq = q(t), w = Math.sin(tq * 5 + i * 1.7) * 6;
  push(); translate(x, y); scale(s * face, s * sq);
  if (bag) { shape(rr(88, -92, 104, 86, 12), { fill: A.bag, lw: 6, shade: () => { fillOnly(rect(104, -96, 10, 100), 'rgba(0,0,0,.2)', { boil: .2 }); fillOnly(rect(166, -96, 10, 100), 'rgba(0,0,0,.2)', { boil: .2 }); } }); stroke([[120, -92], [120, -112], [160, -112], [160, -92]], 7); }
  if (legs) for (const lx of A.k === 3 ? [-70, -25, 25, 70] : [-36, 36]) { shape(noodle([lx, -60], [lx + w * .4, -8], lx * .1, 26, 22), { fill: A.c, lw: 6 }); shape(ell(lx + 6 + w * .4, -6, 25, 12, 16), { fill: A.d, lw: 5 }); }
  const H = [300, 360, 250, 280][A.k];
  const body = [
    spline([[-95, -50], [-70, -210], [0, -300 + w], [70, -210], [95, -50], [0, -34]]),
    spline([[-62, -50], [-52, -230], [-44, -350 + w], [44, -350 + w], [52, -230], [62, -50], [0, -38]]),
    spline(Array.from({ length: 22 }, (_, j) => { const a = j / 22 * TAU, r = (j % 2 ? 118 : 100) + (j % 4 ? 0 : w); return [Math.cos(a) * r, -150 + Math.sin(a) * r]; })),
    spline([[-112, -60], [-120, -190], [-60, -275 + w], [60, -275 + w], [120, -190], [112, -60], [0, -46]]),
  ][A.k];
  for (const sx of [-1, 1]) { const up = sx > 0 ? wave : 0; shape(noodle([sx * 70, -150], [sx * (118 + 20 * up), lerp(-92, -262 + Math.sin(tq * 13) * 20, up)], sx * -16, 24, 20), { fill: A.c, lw: 6 }); }
  if (A.k !== 2) for (const sx of [-1, 1]) { const ax = sx * (A.k === 1 ? 22 : 34); stroke([[ax, -H + 24 + (A.k === 0 ? 30 : 0)], [ax + sx * 18 + w, -H - 42]], 7); shape(ell(ax + sx * 18 + w, -H - 48, 14, 14, 12), { fill: '#ffe066', lw: 5 }); }
  shape(body, { fill: A.c, lw: 8, shade: () => { fillOnly(rect(34, -400, 130, 420), A.d, { boil: .4 }); for (let j = 0; j < 5; j++) fillOnly(ell(-60 + hash(i * 7 + j) * 120, -80 - hash(i + j * 3) * 50, 9, 8, 10), A.d, { boil: .3 }); } });
  const ey = [-182, -272, -172, -190][A.k], n = A.eyes, R = n === 1 ? 44 : n === 2 ? 32 : n === 3 ? 26 : 22;
  const bl = blinkAt(tq, [8.9 + i * .4, 12.1 + i * .23, 16 + i * .3, 19.3 + i * .22, 23 + i * .2]);
  for (let j = 0; j < n; j++) { const ex = (j - (n - 1) / 2) * R * 1.85, yy = ey - (n > 2 && j > 0 && j < n - 1 ? 20 : 0); eye(ex, yy, R, R, { look, lid: bl ? 1 : .08, pupil: 6, skin: A.c, lw: 5 }); }
  mouth(0, ey + R + 24, 62, { o, w: 1, sm, lw: 6 });
  if (cap) { const cy = -H + 2; shape(spline([[-84, cy + 26], [-92, cy - 30], [-40, cy - 84], [40, cy - 84], [92, cy - 30], [84, cy + 26], [0, cy + 12]]), { fill: '#ffc9e0', lw: 7, shade: () => { for (let j = 0; j < 6; j++) fillOnly(ell(-60 + j * 24, cy - 40 + (j % 2) * 34, 8, 8, 10), '#ff4fa3', { boil: .2 }); } }); }
  pop();
}
// arrivals on « Un alien », « Trois aliens », « Dix aliens » — example price: 100 € a night each
const JUMPS = [7.95, 9.75, 11.5];
const N_AT = t => GUESTS.filter(v => t >= v[4]).length;
const GUESTS = [   // [look, x, y, scale, arrival] drawn back to front
  [3, 85, 1044, .58, 11.5], [1, 262, 1044, .58, 11.6], [5, 455, 1044, .60, 11.7], [2, 640, 1044, .58, 11.8], [0, 820, 1044, .58, 11.9], [4, 1000, 1044, .56, 12.0],
  [1, 70, 1330, .74, 12.1], [2, 862, 1325, .80, 9.75], [3, 215, 1325, .78, 9.95], [0, 968, 1400, .80, 7.95],
];
function guest(t, j, o = {}) {
  const [k, x, y, s, t0] = GUESTS[j]; if (t < t0) return;
  const u = seg(t, t0, t0 + .28), fly = u < 1, px = lerp(540, x, u), py = lerp(760, y, u) - Math.sin(u * Math.PI) * 190, tq = q(t);
  const bob = fly ? 0 : -Math.abs(Math.sin(tq * 4.2 + j * 1.3)) * (o.hop ?? 12);
  alien(px, py + bob, s * lerp(.35, 1, eo(u * 1.6)), t, k, { look: o.look || [x > 540 ? -.6 : .6, .2], sq: fly ? 1.18 : landSq(t, t0 + .28), wave: j === 9 ? (t < 9.6 ? 1 : 0) : o.wave ?? (j % 3 === 0 ? 1 : 0), o: o.o ?? 0, sm: o.sm ?? .9, face: x > 540 ? -1 : 1 });
}
const starPts = (cx, cy, r) => Array.from({ length: 10 }, (_, j) => { const a = -Math.PI / 2 + j * Math.PI / 5, k = j % 2 ? r * .46 : r; return [cx + Math.cos(a) * k, cy + Math.sin(a) * k]; });
function stars(x, y, r, n, t, t0) { for (let j = 0; j < 5; j++) { const on = j < n, k = on ? back(seg(q(t), t0 + j * .09, t0 + j * .09 + .16), 2.4) : 1; if (k <= 0) { shape(starPts(x + j * r * 2.15, y, r), { fill: '#d9d2e2', lw: 5 }); continue; } shape(starPts(x + j * r * 2.15, y, r * k), { fill: on ? '#ffc21f' : '#d9d2e2', lw: 5 }); } }
// hanging board: nights → reviews → the landlord's claim
function board(t, x = 540, y = 474, s = .98) {
  push(); translate(x, y); scale(s);
  for (const px of [-200, 200]) stroke([[px, -500], [px, -180]], 8);
  const st = t < 17.2 ? 0 : t < 21.6 ? 1 : 2;
  shape(rr(-350, -190, 700, 356, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-350, -190, 700, 92, 26), { fill: ['#2a9d8f', '#5b6fd6', '#e8392b'][st], lw: 8 });
  text(["APPART D’HÔTES", 'AVIS DES CLIENTS', 'SANS ACCORD ÉCRIT DU PROPRIO'][st], 0, -143, { font: `800 ${st === 2 ? 42 : 48}px "Baloo 2"`, fill: '#fff' });
  if (st === 0) {
    const n = N_AT(t), tj = [...GUESTS.map(v => v[4])].filter(v => v <= t).sort((a, b) => b - a)[0] ?? 0, kk = n ? 1 + .22 * Math.max(0, 1 - (t - tj) * 5) : 1;
    push(); scale(kk); text(`${n * 100} €`.replace('1000', '1 000'), 0, 0, { font: '400 140px Bungee', fill: n >= 10 ? '#1f8a5a' : n >= 3 ? '#e8912a' : '#e8392b' }); pop();
    text(`${n} alien${n > 1 ? 's' : ''} × 100 € la nuit`, 0, 92, { font: '800 50px "Baloo 2"', fill: INK });
    text('montants d’exemple', 0, 138, { font: '700 26px "Baloo 2"', fill: '#6b5f7a' });
  } else if (st === 1) {
    [['GARY', '#ef5b3f', 1, '« Hôte trop bruyant. »', 17.7], ['VASK', '#2a9d8f', 5, '« Peignoir : parfait. »', 20.95]].forEach(([n, c, k, l, t0], i) => {
      const y0 = -44 + i * 128; if (t < t0 - .2 && i) return;
      shape(rr(-322, y0 - 28, 150, 56, 18), { fill: c, lw: 5 }); text(n, -247, y0 + 2, { font: '800 36px "Baloo 2"', fill: '#fff' });
      stars(-118, y0, 33, k, t, t0); text(l, 40, y0 + 58, { font: '800 38px "Baloo 2"', fill: INK });
    });
  } else {
    const a = t > 23.45, kk = a ? back(seg(q(t), 23.45, 23.66), 2.4) : 1;
    text(a ? 'le proprio peut réclamer' : 'sous-louer ? il faut son accord.', 0, -56, { font: '800 44px "Baloo 2"', fill: INK });
    push(); translate(0, 40); if (a) { rotate(-.03); scale(kk || .001); } text('1 000 €', 0, 0, { font: '400 128px Bungee', fill: a ? '#e8392b' : '#1f8a5a' }); pop();
    text('service-public.gouv.fr · montant d’exemple', 0, 136, { font: '700 28px "Baloo 2"', fill: '#6b5f7a' });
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
      text(`${Math.round(412 * k)} €`, 0, 14, { font: '400 66px Bungee', fill: '#2a9d8f' });
      [['Revenus', 1, '#2a9d8f'], ['Dépenses', .74, '#ef5b3f']].forEach(([n, v, c], i) => {
        const y0 = 66 + i * 48; text(n, -92, y0, { font: '700 21px "Baloo 2"', fill: '#6b5f7a', align: 'left' });
        fillOnly(rr(-92, y0 + 12, 184, 13, 6), '#e6e0d4', { boil: .1 }); fillOnly(rr(-92, y0 + 12, Math.max(13, 184 * v * k), 13, 6), c, { boil: .1 });
      });
      text("montants d'exemple", 0, 170, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [4.6, 6.5, 13.2, 17.2, 20.1, 24.5, 27.0, 31.6];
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
  const out = t > 4.3 ? eo(seg(t, 4.3, 4.6)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 12', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Il loue son appart…', 0, 0, { font: '800 80px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('à des ALIENS', 0, 92, { font: '800 88px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-390, -32, 780, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui sous-loue', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EGGS = [[560, 1285, 15.87], [700, 1310, 16.2], [840, 1290, 16.45], [450, 1310, 16.68]];   // « Il pond. »
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(2.4, 'zap'); ev(3.65, 'ding2'); ev(4.6, 'cut_silence'); ev(6.55, 'grab'); ev(6.6, 'suck'); ev(7.1, 'wipe');
JUMPS.forEach(j => ev(j - .05, 'portal_open'));
GUESTS.forEach((v, i) => { ev(v[4] + .05, 'spit'); if (i % 2 || i > 6) ev(v[4] + .28, 'land', { who: i % 3 ? 'VASK' : 'GARY' }); });
ev(8.3, 'ding'); ev(10.2, 'ding'); ev(12.35, 'ding2'); ev(12.4, 'logo');
ev(13.2, 'splash'); EGGS.forEach(v => ev(v[2], 'pop')); ev(15.3, 'splash');
ev(17.2, 'pop'); ev(17.7, 'pop'); ev(19.2, 'gulp'); for (let j = 0; j < 5; j++) ev(20.97 + j * .09, 'ding'); ev(21.6, 'pop'); ev(23.47, 'logo');
ev(24.5, 'grab'); ev(26.75, 'suck'); ev(27.0, 'wipe'); ev(28.3, 'cloth'); ev(28.7, 'ding'); ev(29.0, 'count', { d: .8 }); ev(29.9, 'ding2');
ev(31.6, 'portal_open'); ev(31.9, 'logo'); ev(32.4, 'pop'); ev(32.8, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 4.6: the machine, a guest already waits in the portal
  const [cx, cy, z] = lerpCam(t, 0, 4.6, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 265, t * 3.1, { open: 1, sx: .95 });
  const tq = q(t), two = eo(seg(t, 3.0, 3.35));
  if (two > 0) alien(PX + 95, PY + 150, .62 * two, t, 1, { bag: false, legs: false, look: [-.3, .4], o: .3, wave: 1 });
  alien(PX - (two * 80), PY + 175, .84, t, 0, { look: t < 2.2 ? [-.5, .5] : [.4, .4], bag: false, legs: false, o: t > 3.3 ? .5 : .1, sm: 1, wave: 1 });
  pedestal(PX, 1110);
  invitator(PX, 1110, .62, t, { on: t > 2.4 || t < .1 ? 1 : 0 });
  const hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
}
function shotB(t) {   // 4.6 – 6.5: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 4.6, 6.5, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 6.5 – 7.1: the portal swells
  const u = seg(t, 6.5, 7.1);
  cam(560, lerp(990, 940, u), lerp(1.2, 1.05, u), Math.sin(t * 34) * .018, 8 + 14 * u, t); flat(t);
  portal(PX, PY, 250 * (1 + 1.1 * ei(u)), t * 5, { open: 1, sx: .95 });
  pedestal(PX, 1110); invitator(PX, 1110, .62, t, { on: 1 });
  const tq = q(t);
  vask(V(t, { x: 860, look: [-.4, -.6], lid: .25, mouth: { o: .4, w: .7, sm: -.8 }, lean: -.1 * Math.sin(tq * 14), holdR: 'mug', armR: { h: [40, 100], bend: 44 } }));
  gary(G(t, { x: 250, look: [.6, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [80, -170 + Math.sin(tq * 20) * 16], bend: 30 }, armL: { h: [-60, -170], bend: -30 }, nerv: 1 }));
}
// the flat, cleared out, with a landing for the back row
function room(t) {
  fillOnly(rect(X0, -1400, X1 - X0, 2800), '#5a3f8c', { boil: 0 });
  for (let x = -1500; x < 2800; x += 140) fillOnly(rect(x, -1400, 60, 2740), '#634799', { boil: 0 });
  for (let i = 0; i < 16; i++) { const x = hash(i + 3) * 1300 - 110, y = -60 + hash(i + 40) * 1000, r = 5 + hash(i + 9) * 8, tw = .5 + .5 * Math.sin(t * 4 + i * 2); dot(x, y, r * (.6 + .5 * tw), i % 3 ? '#8f76cc' : '#ffe066'); }
  const b = JUMPS.some(j => t > j - .05 && t < j + .6) ? 1.14 : 1;
  portal(540, 770, 330 * b, t * 3, { open: 1, sx: 1.12 });
  shape(rect(X0, 1030, X1 - X0, 330), { fill: '#7c5a9e', lw: 7, shade: () => fillOnly(rect(X0, 1028, X1 - X0, 26), '#9a77bd', { boil: 0 }) });
  shape(rect(X0, 1320, X1 - X0, 900), { fill: '#a0784e', lw: 7 });
  for (let k = 0; k < 5; k++) stroke([[X0, 1370 + k * 70 + k * k * 10], [X1, 1370 + k * 70 + k * k * 10]], 4, { line: '#85613d' });
}
function world(t, gopt = {}, vopt = {}, aopt = {}) {
  room(t);
  for (let j = 0; j < 6; j++) guest(t, j, aopt);
  board(t);
  for (let j = 6; j < 9; j++) guest(t, j, aopt);
  gary(G(t, { x: 410, y: 1325, s: .95, ...gopt }));
  vask(V(t, { x: 680, y: 1325, s: .80, face: -1, ...vopt }));
  guest(t, 9, aopt);
}
const jolt = t => [...JUMPS, 11.75, 12.05].some(j => t > j + .26 && t < j + .42) ? 11 : 0;
function shotC(t) {   // 7.1 – 13.2: 1, 3, 10 guests; the takings climb
  const c = lerpCam(t, 7.1, 13.2, [540, 925, 1.0], [540, 915, 1.04]);
  cam(...c, 0, jolt(t), t);
  const tq = q(t), win = t > 11.4;
  world(t, { look: [.4, -.9], bob: win ? -Math.abs(Math.sin(tq * 7)) * 26 : 0, mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [win ? 70 : 90, -150 - Math.sin(tq * 9) * 18], bend: 30 }, armL: win ? { h: [-70, -160 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, nerv: .4 },
    { look: [-.4, -.5], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.5 } });
  if (t < 9.5) tag(t, 7.35, 'DIMENSION B-10', 'CHAMBRE D’ALIENS', '#241339', '#9dffb0');
}
function bathroom(t) {
  fillOnly(rect(X0, -1400, X1 - X0, 2800), '#8fd3dc', { boil: 0 });
  for (let y = -300; y < 1300; y += 130) stroke([[-400, y], [1500, y]], 4, { line: '#74bcc6' });
  for (let x = -360; x < 1500; x += 130) stroke([[x, -400], [x, 1300]], 4, { line: '#74bcc6' });
  shape(rect(X0, 1270, X1 - X0, 900), { fill: '#e9dcc4', lw: 7 });
  for (let x = -600; x < 1800; x += 190) stroke([[540 + (x - 540) * .7, 1276], [x, 1900]], 4, { line: '#cdbb98' });
  shape(rr(120, 430, 260, 320, 130), { fill: '#dff4f6', lw: 9, shade: () => { fillOnly([[150, 700], [300, 420], [350, 420], [200, 740]], '#ffffff', { boil: .2 }); } });
  stroke([[930, 1000], [930, 520], [760, 520], [760, 560]], 14, { line: '#8a8f9e' }); shape(ell(760, 570, 60, 20, 20), { fill: '#c4c9d1', lw: 6 });
  for (let i = 0; i < 7; i++) { const u = (t * 1.6 + hash(i)) % 1; stroke([[712 + i * 16, 600 + u * 260], [712 + i * 16, 630 + u * 260]], 4, { line: '#eafcff' }); }
}
function egg(x, y, s, i, t) { push(); translate(x, y); scale(s); rotate(Math.sin(q(t) * 9 + i) * .08); shape(spline([[0, -96], [48, -50], [52, -8], [0, 16], [-52, -8], [-48, -50]]), { fill: ['#fff3d6', '#d8f7c8', '#ffd9ea', '#d5e6ff'][i % 4], lw: 6, shade: () => { for (let j = 0; j < 5; j++) fillOnly(ell(-30 + hash(i * 5 + j) * 60, -70 + hash(i + j * 2) * 70, 9, 8, 10), AL[i % 4].c, { boil: .2 }); } }); pop(); }
function shotCV(t) {   // 13.2 – 17.2: the bathtub
  const c = lerpCam(t, 13.2, 17.2, [540, 930, 1.0], [560, 950, 1.1]);
  cam(...c, 0, EGGS.some(v => t > v[2] && t < v[2] + .12) ? 7 : 0, t); bathroom(t);
  const push_ = t > 15.5 && t < 15.87, sq = push_ ? .9 + .04 * Math.sin(q(t) * 40) : 1 + .02 * Math.sin(q(t) * 4);
  alien(650, 1140, 1.5, t, 2, { bag: false, legs: false, cap: true, sq, look: t > 15.5 ? [0, .4] : [-.5, .2], o: push_ ? .7 : 0, sm: t > 15.9 ? 1 : push_ ? -.4 : .7 });
  shape(spline([[330, 1010], [990, 1010], [985, 1120], [930, 1225], [400, 1225], [345, 1120]]), { fill: '#fbf8f1', lw: 9, shade: () => fillOnly(rect(330, 1150, 700, 100), '#ddd5c6', { boil: .3 }) });
  shape(rr(300, 985, 720, 44, 22), { fill: '#ffffff', lw: 8 });
  for (const fx of [440, 890]) shape(ell(fx, 1238, 34, 22, 16), { fill: '#d9a916', lw: 6 });
  for (let i = 0; i < 9; i++) shape(ell(350 + i * 78, 985 - hash(i) * 22 + Math.sin(q(t) * 3 + i) * 5, 34 + hash(i + 4) * 18, 30 + hash(i + 8) * 12, 18), { fill: '#ffffff', lw: 5 });
  EGGS.forEach(([x, y, t0], i) => { if (t < t0) return; const u = seg(t, t0, t0 + .26); egg(lerp(640, x, u), lerp(1010, y, u) - Math.sin(u * Math.PI) * 170, lerp(.5, 1.1, u), i, t); });
  vask(V(t, { x: 205, y: 1400, s: 1.06, face: 1, lid: .62, look: t < 14.5 ? [.1, 0] : [.8, -.1], brow: -.3, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.45 } }));
}
function shotCR(t) {   // 17.2 – 20.1: the reviews
  const c = lerpCam(t, 17.2, 20.1, [540, 905, 1.0], [530, 880, 1.1]);
  cam(...c, 0, t > 18.1 && t < 18.3 ? 9 : 0, t);
  const tq = q(t);
  world(t, { look: [.2, -1], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -130 + Math.sin(tq * 12) * 12], bend: 30 }, armL: { h: [-60, -120], bend: -20 } },
    { look: [.2, -.8], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.4 } }, { hop: 4, sm: -.8, wave: 0 });
}
function shotCS(t) {   // 20.1 – 24.5: Vask, the guests' favourite, then the landlord's claim
  const c = t < 21.6 ? lerpCam(t, 20.1, 21.6, [560, 890, 1.05], [580, 880, 1.12]) : lerpCam(t, 21.6, 24.5, [545, 905, 1.0], [540, 890, 1.08]);
  cam(...c, 0, t > 23.45 && t < 23.7 ? 11 : 0, t);
  const happy = t < 21.6, hit = t > 23.45;
  world(t, { look: happy ? [.9, .1] : [.2, -1], pupil: hit ? 2.2 : undefined, nerv: hit ? 1 : .4, sweat: hit ? 1 + (t * 1.5) % 1 : undefined, mouth: { o: hit ? .5 : 0, w: 1, sm: -.8 } },
    { look: happy ? [-.2, .1] : t > 22.9 ? [-.8, 0] : [.1, -.6], lid: .6, brow: .1, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: happy ? .3 : -.3 } }, { hop: happy ? 22 : 4, sm: happy ? 1 : .1, wave: happy ? 1 : 0, look: undefined });
  if (happy) for (let j = 0; j < 7; j++) { const u = (t * .8 + hash(j)) % 1; g.globalAlpha = 1 - u; const hx = 560 + j * 40 + Math.sin(u * 5 + j) * 18, hy = 880 - u * 190, r = 15 + hash(j + 4) * 12; shape(spline([[hx, hy + r], [hx - r, hy - r * .2], [hx - r * .5, hy - r], [hx, hy - r * .4], [hx + r * .5, hy - r], [hx + r, hy - r * .2]]), { fill: '#ff4fa3', lw: 4 }); g.globalAlpha = 1; }
}
function shotCG(t) {   // 24.5 – 27.0: Gary, close-up, covered in new gadgets
  const c = lerpCam(t, 24.5, 27.0, [440, 1010, 1.75], [440, 1005, 1.95]);
  cam(...c, 0, t < 25.1 ? 6 : 0, t); room(t);
  const tq = q(t), u = back(seg(tq, 25.5, 25.8), 2);
  guest(t, 2, { sm: -.1, wave: 0, hop: 4 }); guest(t, 3, { sm: -.1, wave: 0, hop: 4 });
  gary(G(t, { x: 440, y: 1340, s: 1.15, look: t < 25.2 ? [0, -.3] : [.5, .5], pupil: 2.2, nerv: 1, sweat: 1 + (t * 1.7) % 1, mouth: { ...G(t).mouth, sm: -1 }, armR: { h: [56, lerp(70, 30, u)], bend: 24 }, armL: { h: [-70, lerp(70, -10, u)], bend: -24 } }));
  if (u > 0) { invitator(612, 1335, .42 * u, t, { on: 1 }); push(); translate(606, 1335 - 208 * u); scale(u); shape(rr(-82, -32, 164, 60, 14), { fill: '#ffe066', lw: 5 }); text('1 000 €', 0, 0, { font: '400 36px Bungee', fill: '#e8392b' }); pop(); }
}
function shotE(t) {   // 27.0 – 31.6: the deadpan payoff
  let c = lerpCam(t, 27.0, 28.6, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 28.6) c = lerpCam(t, 28.6, 29.7, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); flat(t);
  const up = eo(seg(t, 28.2, 28.6));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: t > 30.4 ? .3 : -.7 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 28.2 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 30.6 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 29.0, 29.8));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 31.6 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 31.6), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 31.8, 32.1), 2.2);
  if (s > 0) {
    reset(); translate(540, 400); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 32.2, 32.5), 2);
  if (ps > 0) { reset(); phone(540, 930, 1.25 * ps, .04 + Math.sin(t * 2) * .02, 1); }
  const ts = back(seg(q(t), 32.45, 32.7), 2);
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, ta chambre :', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('combien la nuit ?', 0, 38, { font: '800 64px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 4.6) shotA(t); else if (t < 6.5) shotB(t); else if (t < 7.1) shotC1(t); else if (t < 13.2) shotC(t);
  else if (t < 17.2) shotCV(t); else if (t < 20.1) shotCR(t); else if (t < 24.5) shotCS(t); else if (t < 27.0) shotCG(t); else if (t < 31.6) shotE(t); else shotF(t);
  wipe(t, 7.1); wipe(t, 27.0, .2);
  if (t < 4.6) banner(t);
  if (t < 31.6) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
