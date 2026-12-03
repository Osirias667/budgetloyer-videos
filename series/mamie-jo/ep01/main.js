// Les conseils de Mamie Jo · ép. 1 « Récupérer ta caution » — Mid-century Cartoon, BudgetLoyer reel (1080×1920, 24 fps)
// Modèle de la série : Mamie Jo (personnage original), cartes d'étapes, médaillons, call-outs ronds, carte de légende.
// Poses, mains et jitter de registre à 12 fps ; caméra, iris et flèches à 24 fps.
import { PAL, textures, setClock, shape, ink, plane, text, fit, star, sparkle, rays, kidney, boomerang, arrow, ellipse, rrect, rect, spline, xform, move,
  clamp, lerp, seg, eo, eio, back, twos, TAU, hash, paperFinish, REG } from './engine/toon.js';
import { drawHand } from './engine/chars.js';
import { icon } from './engine/icons.js';

const cv = document.getElementById('c'), g = cv.getContext('2d');
const W = 1080, H = 1920;
await Promise.all(['700 80px Oleo', '400 80px Oleo', '80px Slab', '400 40px Jost', '500 40px Jost', '600 40px Jost', '700 40px Jost'].map(f => document.fonts.load(f, 'éàç€')));
textures();
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

// —— palette (série Mamie Jo) ——
const C = {
  paper: '#F4EAD5', ink: '#2B2420', cardigan: '#E4613F', cardiganD: '#B8452B', dress: '#3B4766', dressD: '#2A3350',
  hair: '#E9E4DA', hairD: '#C9C1B3', skin: '#F2C7A0', skinD: '#DDA37C', pearl: '#FBF6EA',
  brand: '#3FA7A0', brandD: '#257A74', mustard: '#E8B43A', mustardL: '#F3D37F',
  hook: '#E8B43A', s1: '#7F9CC0', s2: '#A7AE5B', s3: '#F0B4A8', pay: '#6E4A6B', brandBg: '#F4EAD5', end: '#E8B43A',
};
const tint = (hex, k) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, gg = n >> 8 & 255, b = n & 255; const f = v => Math.round(v + (255 - v) * k); return `rgb(${f(r)},${f(gg)},${f(b)})`; };
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, gg = n >> 8 & 255, b = n & 255; const f = v => Math.round(v * (1 - k)); return `rgb(${f(r)},${f(gg)},${f(b)})`; };

// —— dialogue ——
const VO = [
  { id: 'm0', t: .3, subs: [[0, 2.6, 'Ta caution, tu veux la revoir un jour ?'], [2.6, 4.3, 'Alors écoute Mamie.']] },
  { id: 'm1', t: 5.4, subs: [[0, 3.7, 'Un. Le jour où tu entres, tu photographies tout.'], [3.7, 5.7, 'Même le placard qui grince.']] },
  { id: 'm2', t: 11.4, subs: [[0, 3.95, 'Deux. Tu rends les clés en main propre, ou en recommandé.'], [3.95, 6.0, 'Et tu laisses ta nouvelle adresse.']] },
  { id: 'm3', t: 17.8, subs: [[0, 3.5, 'Trois. Tu comptes. État des lieux identique ?'], [3.5, 5.8, 'Un mois maximum pour te rembourser.'], [5.8, 7.1, 'Sinon, deux.']] },
  { id: 'm4', t: 25.2, subs: [[0, 1.55, "Et s'il traîne ?"], [1.55, 4.95, 'Plus 10 % du loyer, par mois de retard commencé.'], [4.95, 6.6, 'Hors charges, mon chou.']] },
  { id: 'm5', t: 31.9, subs: [[0, 4.45, 'Et en attendant ton virement, ton budget, tu le tiens sur BudgetLoyer.'], [4.45, 6.5, "De mon temps, c'était un cahier."]] },
  { id: 'm6', t: 38.7, subs: [[0, 3.6, 'Alors, la tienne, rendue en combien de temps ?']] },
];
const SC = [ // scene boundaries
  ['hook', 0, 5.1], ['s1', 5.1, 11.1], ['s2', 11.1, 17.5], ['s3', 17.5, 24.9], ['pay', 24.9, 31.6], ['brand', 31.6, 38.4], ['end', 38.4, 42.4]];
export const DUR = 42.4;
function talk(t) {
  for (const v of VO) {
    const d = DURS[v.id] ?? 2; if (t < v.t || t >= v.t + d) continue;
    const k = Math.floor(twos(t - v.t) * 24), lp = LIPS[v.id];
    return lp ? (lp[k] ?? 0) : .4;
  }
  return -1;
}

// —— Mamie Jo (vue de face, corps tenu : seuls bras, mains, yeux, bouche bougent) ——
const UA = 100, FA = 92;
function joints(which, arm) {
  const sh = [which === 'F' ? 50 : -50, -384];
  const el = [sh[0] + Math.cos(arm.a1) * UA, sh[1] + Math.sin(arm.a1) * UA];
  const ha = [el[0] + Math.cos(arm.a2) * FA, el[1] + Math.sin(arm.a2) * FA];
  return { sh, el, ha, a2: arm.a2 };
}
const REST = { F: { a1: 1.36, a2: 1.5 }, B: { a1: 1.78, a2: 1.64 } };
function sleeve(J, seed) {
  const P = spline([J.sh, [(J.sh[0] + J.el[0]) / 2, (J.sh[1] + J.el[1]) / 2], J.el, [(J.el[0] + J.ha[0]) / 2, (J.el[1] + J.ha[1]) / 2], J.ha], false, 6);
  ink(g, P, 28, { seed, taper: false, wob: .08 });
  ink(g, move(P, 3, 2), 19, { seed: seed + 1, taper: false, wob: .05, color: C.cardigan });
}
function prop(kind, x, y, a) {
  if (kind === 'camera') {
    g.save(); g.translate(x + 18, y - 6); g.rotate(-.1);
    shape(g, rrect(-46, -34, 92, 62, 10), { fill: C.ink, line: 0, seed: 301, off: [0, 0] });
    shape(g, rrect(-40, -28, 80, 50, 8), { fill: '#C9CFCB', line: 3, seed: 302 });
    shape(g, ellipse(6, -2, 20, 20, 24), { fill: C.ink, line: 3, seed: 303 });
    shape(g, ellipse(6, -2, 10, 10, 16), { fill: '#8ACFC6', line: 0, seed: 304 });
    shape(g, rect(-34, -42, 22, 10), { fill: C.mustard, line: 2.5, seed: 305 });
    g.restore();
  } else if (kind === 'key') {
    g.save(); g.translate(x + 30, y - 30); g.rotate(-.6); icon(g, 'key', 0, 0, 110, { main: C.mustard, light: C.mustardL, dark: '#C08A1E' }); g.restore();
  } else if (kind === 'phone') {
    g.save(); g.translate(x + 24, y - 40); g.rotate(-.12);
    shape(g, rrect(-44, -78, 88, 150, 14), { fill: C.ink, line: 0, seed: 311, off: [0, 0] });
    shape(g, rrect(-36, -66, 72, 118, 6), { fill: C.brand, line: 0, seed: 312 });
    text(g, '€', 0, 6, { font: '60px Slab', fill: C.paper, align: 'center', base: 'middle' });
    g.restore();
  } else if (kind === 'book') {
    g.save(); g.translate(x - 10, y - 20); g.rotate(.2);
    shape(g, rrect(-40, -54, 80, 104, 6), { fill: '#7B4B2E', line: 3.5, seed: 321 });
    shape(g, rect(-28, -30, 56, 26), { fill: C.paper, line: 2, seed: 322 });
    text(g, 'cahier', 0, -13, { font: '600 17px Jost', fill: C.ink, align: 'center', base: 'middle' });
    g.restore();
  }
}
function arm(which, P, seed) {
  const a = P['arm' + which] || REST[which], J = joints(which, a);
  sleeve(J, seed);
  const hk = P['hand' + which] || 'open', pr = P['prop' + which];
  drawHand(g, J.ha[0], J.ha[1], J.a2, hk, which === 'F' ? -1 : 1, 1, C.skin);
  if (pr) prop(pr, J.ha[0], J.ha[1], J.a2);
  return J;
}
function mamie(P) {
  g.save(); g.translate(P.x, P.y); g.scale(P.s, P.s);
  g.save(); g.globalAlpha = .16; g.fillStyle = C.ink; g.beginPath(); g.ellipse(6, 2, 110, 12, 0, 0, TAU); g.fill(); g.restore();
  arm('B', P, 70);
  // jambes, bas couleur chair, souliers
  [[-30, -14], [14, 30]].forEach(([a, b], i) => {
    shape(g, rect(a, -96, b - a, 80), { fill: C.skinD, line: 3, seed: 40 + i, grain: .1 });
    shape(g, ellipse((a + b) / 2 + (i ? 6 : -6), -10, 26, 11, 16), { fill: C.ink, line: 0, off: [0, 0], grain: 0 });
  });
  // robe trapèze
  shape(g, spline([[-56, -300], [56, -300], [92, -96], [-92, -96]], true, 3), { fill: C.dress, line: 4, seed: 50, breaks: .15,
    shade: [{ pts: [[30, -310], [110, -310], [110, -90], [50, -90]], color: C.dressD, alpha: .6 }] });
  for (let i = 0; i < 6; i++) shape(g, ellipse(-60 + i * 24, -118 - (i % 2) * 40, 5, 5, 8), { fill: C.paper, line: 0, seed: 55 + i, grain: 0 });
  // gilet (cardigan) ouvert
  shape(g, spline([[-58, -392], [-38, -402], [-18, -380], [-24, -230], [-70, -236], [-66, -320]], true, 4), { fill: C.cardigan, line: 4, seed: 60, breaks: .2 });
  shape(g, spline([[58, -392], [38, -402], [18, -380], [24, -230], [70, -236], [66, -320]], true, 4), { fill: C.cardigan, line: 4, seed: 61, breaks: .2,
    shade: [{ pts: [[40, -410], [90, -410], [90, -220], [44, -220]], color: C.cardiganD, alpha: .55 }] });
  shape(g, spline([[-20, -384], [20, -384], [24, -300], [-24, -300]], true, 3), { fill: C.dress, line: 0, seed: 62 });
  [-30, 30].forEach((x, i) => [0, 1, 2].forEach(k => shape(g, ellipse(x + (i ? -6 : 6), -350 + k * 40, 6, 6, 10), { fill: C.mustard, line: 2, seed: 63 + k + i * 3 })));
  // collier de perles
  for (let i = 0; i < 9; i++) { const a = Math.PI * (.15 + .7 * i / 8); shape(g, ellipse(Math.cos(a) * 30, -404 + Math.sin(a) * 22, 6, 6, 10), { fill: C.pearl, line: 2, seed: 70 + i, grain: 0 }); }
  head(P);
  arm('F', P, 80);
  g.restore();
}
function head(P) {
  const blink = P.blink ?? 0, look = P.look || [0, 0], m = P.mouth ?? -1, face = P.face || 'neutral';
  shape(g, rrect(-16, -432, 32, 30, 8), { fill: C.skin, line: 3, seed: 90 });
  // chignon + casque de cheveux blancs
  shape(g, ellipse(0, -572, 40, 32, 28), { fill: C.hair, line: 3.5, seed: 91, shade: [{ pts: ellipse(14, -566, 30, 24, 20), color: C.hairD, alpha: .6 }] });
  shape(g, spline([[-70, -470], [-66, -530], [-30, -556], [30, -556], [66, -530], [70, -470], [60, -482], [0, -520], [-60, -482]], true, 6), { fill: C.hair, line: 3.5, seed: 92 });
  shape(g, ellipse(0, -474, 56, 66, 36), { fill: C.skin, line: 4, seed: 93, breaks: .25 });
  shape(g, spline([[-60, -490], [-52, -536], [0, -548], [52, -536], [60, -490], [34, -514], [0, -520], [-34, -514]], true, 6), { fill: C.hair, line: 0, seed: 94 });
  ink(g, spline([[-40, -520], [-10, -540], [24, -532]], false, 6), 2.4, { seed: 95, color: C.hairD });
  // boucles d'oreilles
  [-58, 58].forEach((x, i) => shape(g, ellipse(x, -452, 7, 7, 10), { fill: C.pearl, line: 2, seed: 96 + i, grain: 0 }));
  // lunettes rondes + yeux
  [-23, 23].forEach((x, i) => {
    const ex = x + look[0], ey = -482 + look[1];
    if (blink > .5) ink(g, [[x - 11, -482], [x + 11, -482]], 3.4, { seed: 100 + i, taper: false });
    else if (face === 'wink' && i === 1) ink(g, spline([[x - 11, -478], [x, -486], [x + 11, -478]], false, 4), 3.4, { seed: 102, taper: false });
    else { shape(g, ellipse(ex, ey, 6.5, 8, 12), { fill: C.ink, line: 0, off: [0, 0], grain: 0 }); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 2, ey - 3, 2, 0, TAU); g.fill(); }
    ink(g, ellipse(x, -482, 19, 17, 28), 3.6, { closed: true, seed: 104 + i, breaks: .1 });
    ink(g, spline([[x - 14, -508], [x, -512 - (face === 'sly' ? (i ? 6 : -2) : 0)], [x + 14, -508]], false, 4), 3, { seed: 106 + i, taper: true });
  });
  ink(g, [[-5, -484], [5, -484]], 3, { seed: 108, taper: false });
  ink(g, spline([[2, -476], [-6, -456], [6, -452]], false, 4), 3.2, { seed: 109 });
  [-34, 34].forEach((x, i) => { g.save(); g.globalAlpha = .4; g.fillStyle = '#E88B7A'; g.beginPath(); g.ellipse(x, -452, 11, 7, 0, 0, TAU); g.fill(); g.restore(); });
  if (m < 0) ink(g, spline([[-16, -436], [0, -428], [16, -436]], false, 4), 3.4, { seed: 110 });
  else { const o = 3 + m * 16; shape(g, ellipse(0, -432, 13 + m * 3, o, 18), { fill: '#7A2E2A', line: 3, seed: 111, grain: 0 }); if (o > 8) shape(g, ellipse(0, -432 + o * .45, 8, o * .35, 12), { fill: '#E8637A', line: 0, seed: 112, grain: 0 }); }
}
const blinkAt = (t, list) => list.some(b => t >= b && t < b + .12) ? 1 : 0;
function M(t, o = {}) {
  const tq = twos(t);
  return { x: 280, y: 1300, s: 1.2, blink: blinkAt(tq, [1.9, 4.6, 8.4, 13.9, 19.6, 23.1, 27.8, 33.6, 37.1, 40.7]), look: [6, 0], mouth: talk(t), ...o };
}

// —— décor : un plan de couleur, une bande de sol, un horizon à trous ——
function ground(col, t, seed = 0) {
  plane(g, rect(0, 0, W, H), tint(col, .45));
  plane(g, rect(0, 1300, W, 620), shade(col, .16));
  ink(g, [[0, 1300], [W, 1300]], 5, { breaks: .25, seed: 200 + seed, taper: false });
  shape(g, kidney(900, 1620, 120, .2), { fill: tint(col, .2), line: 0, seed: 210 + seed, alpha: .7 });
  shape(g, boomerang(170, 1700, 90, -.3), { fill: shade(col, .3), line: 0, seed: 220 + seed, alpha: .6 });
  for (let i = 0; i < 5; i++) sparkle(g, 80 + hash(i, seed) * 920, 560 + hash(i, seed, 3) * 600, 14 + hash(i, seed, 5) * 14, { fill: '#FBF6EA', rot: twos(t) * .6 + i, alpha: .8 });
}
function seriesPill() {
  shape(g, rrect(150, 150, 780, 62, 31), { fill: C.ink, line: 0, off: [0, 0], grain: .1 });
  text(g, 'LES CONSEILS DE MAMIE JO · ÉP. 1', 540, 193, { font: '600 36px Jost', fill: C.paper, align: 'center', track: 3 });
}
function stepHeader(n, title, t, t0, col) {
  const u = back(seg(twos(t), t0 + .05, t0 + .35), 1.9), sl = eo(seg(twos(t), t0 + .1, t0 + .4));
  g.save(); g.translate(150, 330); g.scale(u, u);
  shape(g, ellipse(0, 0, 76, 76, 40), { fill: C.ink, line: 0, seed: 230, off: [0, 0] });
  shape(g, ellipse(0, 0, 64, 64, 36), { fill: col, line: 0, seed: 231 });
  text(g, String(n), 0, 6, { font: '96px Slab', fill: C.paper, align: 'center', base: 'middle', plate: C.ink });
  g.restore();
  g.save(); g.globalAlpha = sl; g.translate(lerp(60, 0, sl), 0);
  text(g, `ÉTAPE ${n} SUR 3`, 250, 292, { font: '600 32px Jost', fill: C.ink, track: 5 });
  const f = fit(g, title, '{px}px Slab', 74, 760, 1, 50);
  text(g, title, 250, 378, { font: f.font, fill: C.ink, plate: C.paper });
  g.restore();
}
function tag(str, x, y, t, t0, o = {}) {
  if (t < t0) return;
  const u = back(seg(twos(t), t0, t0 + .26), 1.9);
  const f = fit(g, str, `${o.w || 500} {px}px Jost`, o.px || 40, o.maxW || 760, 2, 28);
  const lw = Math.max(...f.lines.map(l => g.measureText ? (g.font = f.font, g.measureText(l).width) : 400)), lh = f.px * 1.18;
  const bw = lw + 110, bh = f.lines.length * lh + 34;
  g.save(); g.translate(x, y); g.scale(u, u); g.rotate(o.rot || 0);
  shape(g, rrect(-bw / 2, -bh / 2, bw, bh, 18), { fill: o.fill || C.paper, line: 3.5, seed: o.seed || 240 });
  star(g, -bw / 2 + 32, 0, 15, { fill: o.star || C.cardigan, n: 8, rot: twos(t) });
  f.lines.forEach((l, i) => text(g, l, 16, -((f.lines.length - 1) * lh) / 2 + i * lh + f.px * .35, { font: f.font, fill: C.ink, align: 'center' }));
  g.restore();
}
// call-out rond (gros plan au trait natif) avec ligne de rappel pointillée
function callout(cx, cy, r, t, t0, from, draw) {
  const u = back(seg(twos(t), t0, t0 + .3), 1.6); if (u <= 0) return;
  if (from) { g.save(); g.setLineDash([10, 12]); g.lineWidth = 4; g.strokeStyle = C.ink; g.globalAlpha = .7; g.beginPath(); g.moveTo(...from); g.lineTo(cx - r * .7, cy + r * .5); g.stroke(); g.restore(); }
  g.save(); g.translate(cx, cy); g.scale(u, u);
  shape(g, ellipse(8, 10, r, r, 64), { fill: 'rgba(43,36,32,.18)', line: 0, off: [0, 0], grain: 0 });
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); draw(t); g.restore();
  ink(g, ellipse(0, 0, r, r, 64), 7, { closed: true, seed: 250, breaks: .08 });
  g.restore();
}
function caption(t) {
  for (const v of VO) for (const [a, b, s] of v.subs) {
    const t0 = v.t + a, t1 = v.t + b; if (t < t0 || t >= t1) continue;
    const u = eo(seg(t, t0, t0 + .16));
    const f = fit(g, s, '500 {px}px Jost', 44, 860, 2, 34);
    g.font = f.font; const lw = Math.max(...f.lines.map(l => g.measureText(l).width)), lh = f.px * 1.2;
    const bw = Math.min(1000, lw + 120), bh = f.lines.length * lh + 36, y = 1428 - bh / 2 + (1 - u) * 10;
    g.save(); g.globalAlpha = u;
    shape(g, rrect(540 - bw / 2, y - bh / 2, bw, bh, 22), { fill: C.paper, line: 3.5, seed: 260, regK: .8 });
    star(g, 540 - bw / 2 + 28, y, 12, { fill: C.cardigan, rot: twos(t) * 2 }); star(g, 540 + bw / 2 - 28, y, 12, { fill: C.cardigan, rot: -twos(t) * 2 });
    f.lines.forEach((l, i) => text(g, l, 540, y - ((f.lines.length - 1) * lh) / 2 + i * lh + f.px * .35, { font: f.font, fill: C.ink, align: 'center' }));
    g.restore();
  }
}
window.TEXTS = t => { const out = []; for (const v of VO) for (const [a, b, s] of v.subs) if (t >= v.t + a && t < v.t + b) out.push({ id: v.id + a, text: s, x0: 40, y0: 1340, x1: 1040, y1: 1500 }); return out; };

// —— scènes ——
function hook(t) {
  ground(C.hook, t, 1);
  rays(g, 700, 900, 30, 900, '#FBF6EA', { rot: twos(t) * .05, alpha: .35 });
  // titre complet dès l'image 0
  text(g, 'Les conseils de', 540, 300, { font: '700 64px Oleo', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'Mamie Jo', 540, 420, { font: '700 130px Oleo', fill: C.cardigan, align: 'center', plate: C.ink });
  shape(g, rrect(130, 470, 820, 120, 20), { fill: C.paper, line: 4, seed: 270 });
  text(g, 'Récupérer ta caution', 540, 555, { font: '66px Slab', fill: C.ink, align: 'center', plate: C.mustardL, maxW: 760 });
  // médaillon épisode
  g.save(); g.translate(910, 300); g.rotate(.12);
  star(g, 0, 0, 92, { n: 14, inner: .8, fill: C.brand, line: 3.5 });
  text(g, 'ÉP.', 0, -14, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, '1', 0, 46, { font: '64px Slab', fill: C.paper, align: 'center', plate: C.ink });
  g.restore();
  // les 3 médaillons d'étapes, le contenu à venir
  [['1', 'Photos'], ['2', 'Clés'], ['3', 'Délai']].forEach(([n, s], i) => {
    const x = 560 + i * 170, y = 820 + (i % 2) * 70, bob = Math.sin(twos(t) * 4 + i) * 6;
    shape(g, ellipse(x, y + bob, 70, 70, 36), { fill: C.paper, line: 4, seed: 280 + i });
    text(g, n, x, y + bob + 4, { font: '64px Slab', fill: C.cardigan, align: 'center', base: 'middle', plate: C.ink });
    text(g, s, x, y + bob + 112, { font: '600 34px Jost', fill: C.ink, align: 'center' });
  });
  tag('Envoie ça à ton pote qui déménage', 735, 1160, t, -1, { px: 33, maxW: 560, fill: C.paper, seed: 290 });
  const tq = twos(t), wave = Math.sin(tq * 6) * .25;
  mamie(M(t, { armF: { a1: -.75, a2: -1.35 + wave }, handF: 'point', look: [8, -4], face: 'neutral' }));
}
function step1(t) {
  const t0 = 5.1, tq = twos(t), click = 5.4 + 2.55;
  ground(C.s1, t, 2); seriesPill(); stepHeader(1, "Photos à l'entrée", t, t0, C.s1);
  const rec = t > click && t < click + .2 ? .12 : 0;
  mamie(M(t, { armF: { a1: .9 - rec, a2: -2.0 - rec }, handF: 'grip', propF: 'camera', look: [10, -2], armB: REST.B }));
  callout(730, 860, 270, t, t0 + .5, [470, 860], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s1, .7));
    plane(g, rect(-300, 120, 600, 200), shade(C.s1, .05));
    ink(g, [[-300, 120], [300, 120]], 4, { seed: 301 });
    // placard qui grince : la porte bat sur le temps fort
    const creak = t > 5.4 + 4.0 ? Math.sin((t - 9.4) * 18) * .18 * Math.exp(-(t - 9.4) * 2.5) : 0;
    shape(g, rect(-200, -170, 190, 290), { fill: '#C9955D', line: 4, seed: 302 });
    g.save(); g.translate(-10, -170); g.transform(1 - Math.abs(creak) * 2, Math.sin(creak) * .3, 0, 1, 0, 0);
    shape(g, rect(0, 0, 150, 290), { fill: '#DDB47F', line: 4, seed: 303 }); shape(g, ellipse(130, 150, 8, 8, 10), { fill: C.ink, line: 0, seed: 304 });
    g.restore();
    if (creak) for (let k = 0; k < 3; k++) ink(g, spline([[160 + k * 16, -150 + k * 30], [176 + k * 16, -130 + k * 30], [160 + k * 16, -110 + k * 30]], false, 4), 4, { seed: 305 + k });
    // fissure au mur
    ink(g, [[60, -200], [80, -160], [66, -130], [96, -90], [84, -60]], 4, { seed: 310 });
    shape(g, ellipse(130, 150, 60, 22, 24), { fill: shade(C.s1, .3), line: 3, seed: 311 });
    if (t > click && t < click + .25) { g.save(); g.globalAlpha = 1 - (t - click) / .25; plane(g, rect(-300, -300, 600, 600), '#FFFFFF'); g.restore(); }
    if (t > click) star(g, 120, -150, 50 * back(seg(tq, click, click + .2)), { n: 10, inner: .45, fill: C.mustardL, line: 3 });
  });
  // polaroïds qui sortent
  [[930, 600, .15, 'cuisine'], [960, 1080, -.12, 'salon'], [520, 1130, .1, 'placard']].forEach(([x, y, r, s], i) => {
    const tt = click + .2 + i * .3; if (t < tt) return;
    const u = back(seg(tq, tt, tt + .25), 1.9);
    g.save(); g.translate(x, y); g.rotate(r); g.scale(u, u);
    shape(g, rect(-70, -80, 140, 160), { fill: '#FBF6EA', line: 3.5, seed: 320 + i });
    plane(g, rect(-58, -68, 116, 104), tint(C.s1, .3 + i * .1));
    text(g, s, 0, 64, { font: '600 22px Jost', fill: C.ink, align: 'center' });
    g.restore();
  });
  tag('Chaque pièce, chaque défaut', 740, 1235, t, 5.4 + 1.3, { px: 38, maxW: 560 });
}
function step2(t) {
  const t0 = 11.1, tq = twos(t), stamp = 11.4 + 3.25, drop = 11.4 + 1.7;
  ground(C.s2, t, 3); seriesPill(); stepHeader(2, 'Rends les clés', t, t0, C.s2);
  const hasKey = t < drop;
  mamie(M(t, { armF: hasKey ? { a1: .1, a2: -1.1 } : { a1: .5, a2: -.3 }, handF: hasKey ? 'grip' : 'point', propF: hasKey ? 'key' : null, look: [10, -2] }));
  callout(730, 860, 270, t, t0 + .45, [480, 840], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s2, .75));
    // enveloppe
    shape(g, rect(-190, -60, 380, 230), { fill: '#FBF6EA', line: 4.5, seed: 330 });
    ink(g, [[-190, -60], [0, 70], [190, -60]], 4, { seed: 331 });
    // la clé tombe dans l'enveloppe
    const kd = seg(t, drop - .5, drop);
    if (kd < 1) { g.save(); g.translate(0, lerp(-260, -40, eio(kd))); g.rotate(-.8 + kd * .6); icon(g, 'key', 0, 0, 150, { main: C.mustard, light: C.mustardL, dark: '#C08A1E' }); g.restore(); }
    if (t > stamp) {
      const s = back(seg(tq, stamp, stamp + .18), 2.2);
      g.save(); g.translate(30, 90); g.rotate(-.18); g.scale(1.6 - .6 * s, 1.6 - .6 * s); g.globalAlpha = clamp(s * 1.2);
      ink(g, rrect(-170, -40, 340, 80, 10), 6, { closed: true, color: C.cardigan, seed: 332, breaks: .2 });
      text(g, 'RECOMMANDÉ', 0, 16, { font: '46px Slab', fill: C.cardigan, align: 'center' });
      g.restore();
    }
  });
  tag('En main propre ou en recommandé', 740, 1235, t, 11.4 + 1.2, { px: 36, maxW: 600 });
  if (t > 11.4 + 3.95) {
    const u = back(seg(tq, 15.35, 15.65), 1.9);
    g.save(); g.translate(900, 560); g.rotate(.08); g.scale(u, u);
    shape(g, rrect(-150, -70, 300, 140, 16), { fill: C.paper, line: 3.5, seed: 340 });
    shape(g, [[-110, 0], [-80, -30], [-50, 0], [-50, 34], [-110, 34]], { fill: C.s2, line: 3, seed: 341 });
    text(g, '+ ta nouvelle', 30, -6, { font: '600 30px Jost', fill: C.ink, align: 'center' });
    text(g, 'adresse', 30, 30, { font: '600 30px Jost', fill: C.ink, align: 'center' });
    g.restore();
  }
}
function step3(t) {
  const t0 = 17.5, tq = twos(t), one = 17.8 + 3.75, two = 17.8 + 5.9;
  ground(C.s3, t, 4); seriesPill(); stepHeader(3, 'Compte les mois', t, t0, C.s3);
  const pointing = t > 17.8 + 3.4;
  mamie(M(t, { armF: pointing ? { a1: -.2, a2: -.45 } : { a1: 1.0, a2: 2.4 }, handF: pointing ? 'point' : 'grip', armB: { a1: 1.9, a2: .9 }, handB: 'grip', look: [10, -3] }));
  callout(730, 860, 270, t, t0 + .45, [470, 830], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s3, .7));
    shape(g, rrect(-170, -200, 340, 380, 16), { fill: '#FBF6EA', line: 4.5, seed: 350 });
    shape(g, rect(-170, -200, 340, 80), { fill: C.cardigan, line: 4, seed: 351 });
    text(g, 'REMISE DES CLÉS', 0, -150, { font: '600 28px Jost', fill: C.paper, align: 'center', track: 2 });
    for (let k = 0; k < 4; k++) ink(g, [[-120, -70 + k * 34], [120, -70 + k * 34]], 2.5, { seed: 352 + k, color: '#D4C29F', taper: false });
    if (t > one - .4) {
      const s = back(seg(tq, one - .4, one - .1), 2);
      text(g, '1 MOIS', 0, 40 + (1 - s) * 30, { font: `${Math.round(100 * s) || 1}px Slab`, fill: C.brandD, align: 'center', plate: C.ink });
      text(g, 'maximum', 0, 100, { font: '600 34px Jost', fill: C.ink, align: 'center', alpha: s });
    }
    if (t > one) icon(g, 'check', 150, 150, 120 * back(seg(tq, one, one + .22), 2), { main: C.brand, light: C.brand, dark: C.brandD });
  });
  tag('si l’état des lieux est identique', 740, 1235, t, 17.8 + 2.1, { px: 34, maxW: 600 });
  if (t > two - .3) {
    const u = back(seg(tq, two - .3, two), 1.9);
    g.save(); g.translate(880, 560); g.rotate(-.06); g.scale(u, u);
    shape(g, rrect(-160, -70, 320, 140, 16), { fill: C.paper, line: 3.5, seed: 360 });
    text(g, 'sinon : 2 mois', 0, 0, { font: '40px Slab', fill: C.cardigan, align: 'center' });
    text(g, 'service-public.fr', 0, 44, { font: '500 24px Jost', fill: C.ink, align: 'center' });
    g.restore();
  }
}
function payoff(t) {
  const tq = twos(t), t0 = 24.9, big = 25.2 + 1.6;
  ground(C.pay, t, 5); seriesPill();
  rays(g, 640, 820, 30, 1100, '#FBF6EA', { rot: tq * .08, alpha: .3 });
  text(g, 'Le chiffre à retenir', 640, 380, { font: '700 72px Oleo', fill: C.paper, align: 'center', plate: C.ink, alpha: eo(seg(tq, t0, t0 + .3)) });
  if (t > big - .25) {
    const s = back(seg(tq, big - .25, big + .05), 2.2);
    g.save(); g.translate(660, 760); g.scale(s, s); g.rotate(-.05);
    star(g, 0, -10, 300, { n: 16, inner: .78, fill: C.mustard, line: 4 });
    text(g, '+10 %', 0, 50, { font: '170px Slab', fill: C.ink, align: 'center', plate: C.paper });
    g.restore();
    { const k = eo(seg(tq, big + .1, big + .4)); g.save(); g.globalAlpha = k; shape(g, rrect(300, 1050, 720, 210, 24), { fill: C.ink, line: 0, seed: 365, alpha: .82 }); g.restore(); }
    text(g, 'du loyer hors charges', 660, 1110, { font: '600 50px Jost', fill: C.paper, align: 'center', alpha: eo(seg(tq, big + .1, big + .4)) });
    text(g, 'par mois de retard commencé', 660, 1172, { font: '600 46px Jost', fill: C.mustardL, align: 'center', alpha: eo(seg(tq, big + .8, big + 1.1)) });
    text(g, 'dépôt de garantie, location vide · service-public.fr', 660, 1232, { font: '500 28px Jost', fill: C.paper, align: 'center', alpha: eo(seg(tq, big + 1.2, big + 1.5)) });
  }
  const wag = Math.sin(tq * 9) * .28, wink = t > 25.2 + 5.0 && t < 25.2 + 6.4;
  mamie(M(t, { x: 210, armF: { a1: -.9, a2: -1.55 + wag }, handF: 'point', face: wink ? 'wink' : (t > 25.2 + 1.5 ? 'sly' : 'neutral'), look: [8, -2] }));
}
function brand(t) {
  const tq = twos(t), t0 = 31.6, cahier = 31.9 + 4.45;
  ground(C.brandBg === '#F4EAD5' ? '#C9955D' : C.brandBg, t, 6); seriesPill();
  mamie(M(t, { armF: { a1: .15, a2: -1.15 }, handF: 'grip', propF: 'phone', armB: t > cahier ? { a1: 2.3, a2: 2.9 } : REST.B, handB: t > cahier ? 'grip' : 'open', propB: t > cahier ? 'book' : null, look: [10, -2], face: t > cahier ? 'sly' : 'neutral' }));
  callout(730, 820, 280, t, t0 + .3, [470, 820], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.brand, .55));
    shape(g, rrect(-150, -250, 300, 500, 36), { fill: C.ink, line: 0, seed: 370, off: [0, 0] });
    shape(g, rrect(-130, -224, 260, 446, 18), { fill: '#FBF6EA', line: 0, seed: 371 });
    shape(g, rect(-130, -224, 260, 80), { fill: C.brand, line: 0, seed: 372 });
    text(g, 'BudgetLoyer', 0, -172, { font: '700 36px Jost', fill: '#FBF6EA', align: 'center' });
    text(g, 'Il te reste ce mois', 0, -80, { font: '600 28px Jost', fill: C.ink, align: 'center' });
    const amt = Math.round(412 * eo(seg(t, 34.0, 34.8)));
    text(g, amt + ' €', 0, 10, { font: '80px Slab', fill: C.brandD, align: 'center' });
    shape(g, rrect(-100, 50, 200, 22, 10), { fill: '#E6D8BC', line: 2.5, seed: 373 });
    plane(g, rrect(-100, 50, 200 * .62 * eo(seg(t, 34.0, 34.8)), 22, 10), C.mustard);
    text(g, 'montant d’exemple', 0, 130, { font: '500 22px Jost', fill: C.ink, align: 'center' });
  });
  tag('Ton budget, en plus léger.', 740, 1235, t, 33.0, { px: 38, maxW: 560, star: C.brand });
}
function end(t) {
  const tq = twos(t), t0 = 38.4;
  ground(C.end, t, 7);
  rays(g, 540, 900, 30, 1100, '#FBF6EA', { rot: tq * .05, alpha: .35 });
  const s = back(seg(tq, t0, t0 + .3), 1.8);
  g.save(); g.translate(540, 330); g.scale(s, s);
  text(g, 'Rendue en combien', 0, -40, { font: '76px Slab', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'de temps, la tienne ?', 0, 56, { font: '76px Slab', fill: C.cardigan, align: 'center', plate: C.ink });
  g.restore();
  tag('Réponds en commentaire', 540, 500, t, t0 + .5, { px: 38, maxW: 600 });
  const wave = Math.sin(tq * 7) * .35;
  mamie(M(t, { x: 540, y: 1300, s: 1.1, armF: { a1: -.7, a2: -1.6 + wave }, handF: 'open', look: [0, -2] }));
  const b = back(seg(tq, t0 + .8, t0 + 1.1), 1.9);
  if (b > 0) { g.save(); g.translate(540, 1215); g.scale(b, b); shape(g, rrect(-260, -46, 520, 92, 46), { fill: C.brand, line: 4, seed: 380 }); text(g, 'BudgetLoyer.com', 0, 15, { font: '700 48px Jost', fill: '#FBF6EA', align: 'center' }); g.restore(); }
}
const DRAW = { hook, s1: step1, s2: step2, s3: step3, pay: payoff, brand, end };
const COL = { hook: C.hook, s1: C.s1, s2: C.s2, s3: C.s3, pay: C.pay, brand: '#C9955D', end: C.end };

// —— événements (son) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id });
for (const [n, a] of SC.slice(1)) ev(a, 'iris', { scene: n });
[5.15, 11.15, 17.55].forEach(t => ev(t, 'stamp'));
ev(5.6, 'pop'); ev(5.4 + 1.3, 'pop'); ev(7.95, 'click'); ev(8.15, 'pop'); ev(8.45, 'pop'); ev(8.75, 'pop'); ev(9.4, 'creak');
ev(11.55, 'pop'); ev(12.6, 'pop'); ev(13.1, 'drop'); ev(14.65, 'stamp'); ev(15.35, 'pop');
ev(17.95, 'pop'); ev(19.9, 'pop'); ev(21.15, 'pop'); ev(21.55, 'ding'); ev(23.4, 'pop');
ev(26.55, 'big'); ev(31.2, 'wink');
ev(31.9, 'pop'); ev(33.0, 'pop'); ev(34.0, 'count', { d: .8 }); ev(36.35, 'pop');
ev(38.4, 'end'); ev(38.9, 'pop'); ev(39.2, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

function sceneAt(t) { for (const s of SC) if (t < s[2]) return s; return SC[SC.length - 1]; }
function render(t) {
  setClock(t); g.setTransform(1, 0, 0, 1, 0, 0);
  const [name, a] = sceneAt(t);
  // iris : la scène suivante s'ouvre en cercle depuis le médaillon (0,4 s)
  const idx = SC.findIndex(s => s[0] === name), u = idx > 0 ? seg(t, a, a + .4) : 1;
  if (u < 1) {
    const [pn, pa] = SC[idx - 1]; DRAW[pn](Math.min(t, a - 1e-3));
    g.save(); const r = eio(u) * 2300; g.beginPath(); g.arc(150, 330, r, 0, TAU); g.clip(); DRAW[name](Math.max(t, a + 1e-3)); g.restore();
    ink(g, ellipse(150, 330, eio(u) * 2300, eio(u) * 2300, 72), 8, { closed: true, seed: 390 });
  } else DRAW[name](t);
  if (t > DUR - .45) { const k = seg(t, DUR - .45, DUR - .05); g.save(); g.fillStyle = C.ink; g.beginPath(); g.rect(0, 0, W, H); g.arc(540, 820, Math.max(0, (1 - eio(k)) * 1400), 0, TAU, true); g.fill('evenodd'); g.restore(); }
  caption(t);
  paperFinish(g, W, H, 1);
}
window.render = render;
render(0);
window.READY = true;
