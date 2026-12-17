// Les conseils de Mamie Jo · ép. 10 « Ton train a du retard ? » — Mid-century Cartoon, BudgetLoyer reel (1080×1920, 24 fps)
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


// —— dialogue (who : 'M' = Mamie Jo, 'L' = Léo, son petit-fils) ——
const VO = [
  { id: 'l0', who: 'L', t: .2, subs: [[0, 2.04, 'Mamie ! Mon train a 2 heures de retard…'], [2.04, 4.4, '… j’ai craqué : un jambon-beurre à 14 € !']] },
  { id: 'm1', who: 'M', t: 4.65, subs: [[0, 1.87, '14 €… pour du pain mou ?'], [1.87, 3.62, 'C’est pas la faim qui te ruine, mon Léo.'], [3.62, 5.4, 'C’est la flemme de beurrer une tartine !']] },
  { id: 'm2', who: 'M', t: 10.2, subs: [[0, 1.54, 'Un. Plus d’une heure de retard ?'], [1.54, 3.75, 'On te doit à boire et à manger. Gratuit !']] },
  { id: 'm3', who: 'M', t: 14.15, subs: [[0, 1.25, 'Deux. Dès 1 heure…'], [1.25, 2.61, '… on te rend un quart du billet.'], [2.61, 4.1, 'Plus de 2 heures… la moitié !']] },
  { id: 'm4', who: 'M', t: 18.45, subs: [[0, 1.64, 'Trois. Tu réclames des sous…'], [1.64, 2.66, '… pas un bon d’achat !'], [2.66, 4.05, 'Ils ont un mois pour payer.']] },
  { id: 'm5', who: 'M', t: 22.7, subs: [[0, 2.37, 'Le chiffre à retenir : 50 %.'], [2.37, 3.46, 'Sauf grosse tempête.'], [3.46, 5.34, 'Et ta grasse matinée, mon Léo…'], [5.34, 6.55, '… c’est pas une tempête !']] },
  { id: 'l1', who: 'L', t: 29.4, subs: [[0, 1.5, 'Et mon sandwich, alors ?']] },
  { id: 'm6', who: 'M', t: 31.0, subs: [[0, 2.67, 'Dans BudgetLoyer, catégorie « bêtises ».'], [2.67, 4.4, 'Avec un repère… tout petit !']] },
  { id: 'm7', who: 'M', t: 35.6, subs: [[0, 1.0, 'De mon temps…'], [1.0, 2.75, '… on partait avec deux œufs durs.'], [2.75, 4.22, 'Ça empestait tout le wagon…'], [4.22, 5.3, '… mais c’était gratuit.'], [5.3, 6.69, 'Et toi, ton pire retard…'], [6.69, 7.9, '… c’était combien d’heures ?']] },
];
const SC = [ // scene boundaries
  ['hook', 0, 10.05], ['s1', 10.05, 14.0], ['s2', 14.0, 18.3], ['s3', 18.3, 22.55], ['pay', 22.55, 29.25], ['brand', 29.25, 35.45], ['end', 35.45, 44.0]];
export const DUR = 44.0;
function talk(t, who = 'M') {
  for (const v of VO) {
    if ((v.who || 'M') !== who) continue;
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
  } else if (kind === 'letter') {
    g.save(); g.translate(x - 6, y - 24); g.rotate(.18);
    shape(g, rect(-62, -40, 124, 82), { fill: '#FBF6EA', line: 3.5, seed: 325 });
    ink(g, [[-62, -40], [0, 6], [62, -40]], 3, { seed: 326 });
    shape(g, rect(28, -32, 26, 30), { fill: C.cardigan, line: 2.5, seed: 327 });
    g.restore();
  } else if (kind === 'gift') {
    g.save(); g.translate(x + 10, y - 40); g.rotate(-.08); giftBox(0, 0, .55, 0); g.restore();
  } else if (kind === 'ticket') {
    g.save(); g.translate(x + 10, y - 50); g.rotate(-.15);
    shape(g, rect(-34, -60, 68, 110), { fill: '#FBF6EA', line: 3, seed: 331 });
    for (let k = 0; k < 4; k++) ink(g, [[-22, -40 + k * 20], [22, -40 + k * 20]], 2.5, { seed: 332 + k, color: '#B9A882', taper: false });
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
  return { x: 280, y: 1300, s: 1.2, blink: blinkAt(tq, [1.9, 4.4, 8.1, 12.9, 16.6, 20.6, 24.9, 28.6, 33.1, 36.5, 39.6, 42.6]), look: [6, 0], mouth: talk(t), ...o };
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
  text(g, 'LES CONSEILS DE MAMIE JO · ÉP. 10', 540, 193, { font: '600 36px Jost', fill: C.paper, align: 'center', track: 3 });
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

// paquet cadeau (papier corail, ruban moutarde, étiquette)
function giftBox(x, y, s, t, label = '') {
  const bob = t ? Math.sin(twos(t) * 3) * 6 : 0;
  g.save(); g.translate(x, y + bob); g.scale(s, s);
  shape(g, rect(-90, -60, 180, 130), { fill: C.cardigan, line: 4, seed: 420, shade: [{ pts: [[40, -60], [90, -60], [90, 70], [40, 70]], color: C.cardiganD, alpha: .5 }] });
  shape(g, rect(-104, -96, 208, 42), { fill: tint(C.cardigan, .15), line: 4, seed: 421 });
  shape(g, rect(-16, -96, 32, 166), { fill: C.mustard, line: 3, seed: 422 });
  shape(g, spline([[0, -96], [-60, -150], [-70, -110], [-10, -96]], true, 5), { fill: C.mustard, line: 3.5, seed: 423 });
  shape(g, spline([[0, -96], [60, -150], [70, -110], [10, -96]], true, 5), { fill: C.mustard, line: 3.5, seed: 424 });
  if (label) text(g, label, 0, 30, { font: '64px Slab', fill: C.paper, align: 'center', base: 'middle', plate: C.ink });
  g.restore();
}
// tampon « FAUX » / « VRAI »
function stampWord(word, x, y, t, t0, col = C.cardigan, rot = -.18) {
  if (t < t0) return;
  const s = back(seg(twos(t), t0, t0 + .18), 2.2);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(1.6 - .6 * s, 1.6 - .6 * s); g.globalAlpha = clamp(s * 1.2);
  g.font = '56px Slab'; const w = g.measureText(word).width + 70;
  ink(g, rrect(-w / 2, -46, w, 92, 10), 6, { closed: true, color: col, seed: 430, breaks: .2 });
  text(g, word, 0, 20, { font: '56px Slab', fill: col, align: 'center' });
  g.restore();
}
function srcCard(l1, l2, x, y, t, t0, rot = .05) {
  if (t < t0) return;
  const u = back(seg(twos(t), t0, t0 + .3), 1.9);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(u, u);
  g.font = '600 28px Jost'; const w1 = g.measureText(l1).width; g.font = '500 24px Jost'; const w2 = g.measureText(l2).width;
  const bw = Math.max(w1, w2) + 60;
  shape(g, rrect(-bw / 2, -64, bw, 128, 16), { fill: C.paper, line: 3.5, seed: 349 });
  text(g, l1, 0, -8, { font: '600 28px Jost', fill: C.cardigan, align: 'center' });
  text(g, l2, 0, 32, { font: '500 24px Jost', fill: C.ink, align: 'center' });
  g.restore();
}
// carte cadeau (rectangle arrondi corail, ruban moutarde, ligne de date)
function giftCard(x, y, s, t, o = {}) {
  const bob = o.still ? 0 : Math.sin(twos(t) * 3) * 5;
  g.save(); g.translate(x, y + bob); g.rotate(o.rot ?? -.06); g.scale(s, s);
  shape(g, rrect(-200, -125, 400, 250, 26), { fill: C.cardigan, line: 4.5, seed: 600, shade: [{ pts: [[90, -125], [200, -125], [200, 125], [90, 125]], color: C.cardiganD, alpha: .45 }] });
  shape(g, rect(-200, -40, 400, 34), { fill: C.mustard, line: 3, seed: 601 });
  shape(g, rect(-110, -125, 34, 250), { fill: C.mustard, line: 3, seed: 602 });
  text(g, 'CARTE CADEAU', 50, -70, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 3 });
  shape(g, rrect(-60, 20, 240, 70, 12), { fill: o.dateFill || C.paper, line: 3, seed: 603 });
  text(g, 'valable jusqu’au', 60, 46, { font: '500 20px Jost', fill: C.ink, align: 'center' });
  text(g, o.date || '?? / ?? / ??', 60, 78, { font: '28px Slab', fill: o.dateCol || C.ink, align: 'center' });
  g.restore();
}

// —— Léo, le petit-fils (personnage original : sweat à capuche vert sauge, cheveux châtains en épis) ——
const L = { hood: '#6F9A5E', hoodD: '#52784A', jean: '#4C6A92', hair: '#6B4A32', skin: '#E9B98F' };
function leoArm(which, P, seed) {
  const a = P['arm' + which] || (which === 'F' ? { a1: 1.4, a2: 1.5 } : { a1: 1.74, a2: 1.62 });
  const sh = [which === 'F' ? 62 : -62, -360];
  const el = [sh[0] + Math.cos(a.a1) * 92, sh[1] + Math.sin(a.a1) * 92];
  const ha = [el[0] + Math.cos(a.a2) * 84, el[1] + Math.sin(a.a2) * 84];
  const Pp = spline([sh, [(sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2], el, [(el[0] + ha[0]) / 2, (el[1] + ha[1]) / 2], ha], false, 6);
  ink(g, Pp, 30, { seed, taper: false, wob: .08 });
  ink(g, move(Pp, 3, 2), 21, { seed: seed + 1, taper: false, wob: .05, color: L.hood });
  drawHand(g, ha[0], ha[1], a.a2, P['hand' + which] || 'open', which === 'F' ? -1 : 1, 1, L.skin);
  if (P['prop' + which] === 'pay') {
    g.save(); g.translate(ha[0] - 4, ha[1] - 40); g.rotate(-.12);
    shape(g, rect(-62, -42, 124, 84), { fill: '#D9B47A', line: 3.5, seed: 516 });
    ink(g, [[-62, -42], [0, 4], [62, -42]], 3, { seed: 517 });
    text(g, 'PAIE', 0, 28, { font: '600 22px Jost', fill: C.ink, align: 'center', track: 2 });
    g.restore();
  }
  if (P['prop' + which] === 'sandwich') { g.save(); g.translate(ha[0] + 14, ha[1] - 46); g.rotate(-.3); sandwich(0, 0, .42); g.restore(); }
  if (P['prop' + which] === 'dead') { g.save(); g.translate(ha[0] - 6, ha[1] - 48); g.rotate(.1); deadPhone(0, 0, .5); g.restore(); }
  if (P['prop' + which] === 'phone') {
    g.save(); g.translate(ha[0] - 6, ha[1] - 44); g.rotate(.1);
    shape(g, rrect(-40, -70, 80, 136, 14), { fill: C.ink, line: 0, seed: 511, off: [0, 0] });
    shape(g, rrect(-32, -58, 64, 106, 6), { fill: '#FBF6EA', line: 0, seed: 512 });
    shape(g, ellipse(0, -18, 24, 24, 20), { fill: C.cardigan, line: 2.5, seed: 513 });
    text(g, '4×', 0, -6, { font: '28px Slab', fill: C.paper, align: 'center' });
    for (let k = 0; k < 3; k++) ink(g, [[-20, 16 + k * 12], [20, 16 + k * 12]], 2.5, { seed: 514 + k, color: '#B9A882', taper: false });
    g.restore();
  }
}
function leo(P) {
  g.save(); g.translate(P.x, P.y); g.scale(P.s, P.s);
  g.save(); g.globalAlpha = .16; g.fillStyle = C.ink; g.beginPath(); g.ellipse(0, 2, 100, 12, 0, 0, TAU); g.fill(); g.restore();
  leoArm('B', P, 520);
  [[-36, -8], [8, 36]].forEach(([a, b], i) => {
    shape(g, rect(a, -200, b - a, 186), { fill: L.jean, line: 3.5, seed: 530 + i, grain: .12 });
    shape(g, ellipse((a + b) / 2 + (i ? 8 : -8), -12, 30, 13, 16), { fill: '#FBF6EA', line: 3, seed: 533 + i, grain: 0 });
  });
  shape(g, spline([[-72, -384], [72, -384], [86, -196], [-86, -196]], true, 3), { fill: L.hood, line: 4, seed: 540, breaks: .15,
    shade: [{ pts: [[36, -390], [100, -390], [100, -190], [50, -190]], color: L.hoodD, alpha: .6 }] });
  shape(g, rrect(-46, -270, 92, 50, 12), { fill: L.hoodD, line: 3, seed: 541 });
  ink(g, [[-14, -380], [-18, -320]], 3, { seed: 542, taper: false }); ink(g, [[14, -380], [18, -320]], 3, { seed: 543, taper: false });
  shape(g, ellipse(0, -386, 62, 20, 24), { fill: L.hoodD, line: 3.5, seed: 544 });
  // tête
  const blink = P.blink ?? 0, m = P.mouth ?? -1, look = P.look || [0, 0];
  shape(g, rrect(-14, -414, 28, 30, 8), { fill: L.skin, line: 3, seed: 545 });
  [-50, 50].forEach((x, i) => shape(g, ellipse(x, -456, 10, 14, 12), { fill: L.skin, line: 3, seed: 546 + i }));
  shape(g, ellipse(0, -462, 50, 58, 36), { fill: L.skin, line: 4, seed: 548, breaks: .2 });
  shape(g, spline([[-54, -470], [-56, -514], [-30, -536], [-10, -548], [8, -540], [26, -552], [40, -534], [56, -508], [54, -476], [36, -500], [10, -506], [-14, -500], [-36, -498]], true, 5), { fill: L.hair, line: 3.5, seed: 549 });
  [-19, 19].forEach((x, i) => {
    const ex = x + look[0], ey = -466 + look[1];
    if (blink > .5) ink(g, [[x - 8, -466], [x + 8, -466]], 3.4, { seed: 550 + i, taper: false });
    else { shape(g, ellipse(ex, ey, 6, 7.5, 12), { fill: C.ink, line: 0, off: [0, 0], grain: 0 }); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 2, ey - 3, 1.8, 0, TAU); g.fill(); }
    ink(g, [[x - 11, -486 - (P.worry ? (i ? 5 : -5) : 0)], [x + 11, -486 + (P.worry ? (i ? 5 : -5) : 0)]], 3.2, { seed: 552 + i, taper: true });
  });
  ink(g, spline([[2, -460], [-5, -444], [5, -440]], false, 4), 3, { seed: 554 });
  if (m < 0) ink(g, spline([[-12, -424], [0, -418 - (P.smile ? 0 : -4)], [12, -424]], false, 4), 3.2, { seed: 555 });
  else { const o = 3 + m * 14; shape(g, ellipse(0, -422, 11 + m * 3, o, 18), { fill: '#7A2E2A', line: 3, seed: 556, grain: 0 }); }
  leoArm('F', P, 560);
  g.restore();
}
function Lp(t, o = {}) { const tq = twos(t); return { x: 820, y: 1300, s: .9, blink: blinkAt(tq, [2.9, 6.2, 11.0, 17.3, 26.1, 31.4, 36.0, 42.0]), look: [-6, 0], mouth: talk(t, 'L'), ...o }; }

// —— accessoires de l'épisode ——
function badge(str, x, y, t, t0, col = C.cardigan) {
  if (t < t0) return; const u = back(seg(twos(t), t0, t0 + .25), 2);
  g.save(); g.translate(x, y); g.scale(u, u); shape(g, ellipse(0, 0, 54, 54, 30), { fill: col, line: 4, seed: 740 });
  text(g, str, 0, 16, { font: '46px Slab', fill: C.paper, align: 'center', plate: C.ink }); g.restore();
}
// carte « 4× » avec 4 échéances (le paiement fractionné)
function card4(x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -.05); g.scale(s, s);
  shape(g, rrect(-210, -130, 420, 260, 26), { fill: C.s1, line: 4.5, seed: 700, shade: [{ pts: [[100, -130], [210, -130], [210, 130], [100, 130]], color: shade(C.s1, .2), alpha: .5 }] });
  shape(g, rrect(-170, -90, 70, 52, 8), { fill: C.mustard, line: 3, seed: 701 });
  text(g, '4×', 120, -48, { font: '72px Slab', fill: C.paper, align: 'center', base: 'middle', plate: C.ink });
  text(g, 'SANS FRAIS', 0, 10, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 3 });
  for (let k = 0; k < 4; k++) {
    const on = (o.n ?? 4) > k;
    shape(g, rrect(-180 + k * 92, 44, 80, 56, 10), { fill: on ? C.paper : tint(C.s1, .4), line: 3, seed: 702 + k });
    text(g, `${k + 1}/4`, -140 + k * 92, 82, { font: '600 26px Jost', fill: C.ink, align: 'center' });
  }
  g.restore();
}
// le prêteur : petit guichet « PRÊTEUR »
function lender(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, [[-130, -40], [0, -120], [130, -40]], { fill: C.cardigan, line: 4, seed: 710 });
  shape(g, rect(-110, -40, 220, 150), { fill: '#FBF6EA', line: 4, seed: 711 });
  [-70, 0, 70].forEach((cx, i) => shape(g, rect(cx - 14, -20, 28, 110), { fill: tint(C.s2, .2), line: 3, seed: 712 + i }));
  text(g, 'PRÊTEUR', 0, 145, { font: '600 30px Jost', fill: C.ink, align: 'center', track: 3 });
  g.restore();
}
// panier de cadeaux
function cart(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  giftBox(-50, -70, .5, t); giftBox(60, -60, .42, 0);
  shape(g, [[-170, -40], [150, -40], [120, 90], [-140, 90]], { fill: '#FBF6EA', line: 4.5, seed: 720 });
  for (let k = 0; k < 5; k++) ink(g, [[-130 + k * 60, -30], [-115 + k * 55, 80]], 3, { seed: 721 + k, color: '#B9A882', taper: false });
  ink(g, [[-170, -40], [-200, -110], [-240, -110]], 6, { seed: 727, taper: false });
  [-100, 80].forEach((wx, i) => shape(g, ellipse(wx, 118, 24, 24, 18), { fill: C.ink, line: 0, seed: 728 + i, off: [0, 0] }));
  g.restore();
}
// calendrier « 14 jours »
function cal14(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.04);
  shape(g, rrect(-170, -170, 340, 330, 18), { fill: '#FBF6EA', line: 4.5, seed: 730 });
  shape(g, rrect(-170, -170, 340, 80, 18), { fill: C.s3, line: 4, seed: 731 });
  [-90, 90].forEach((rx, i) => shape(g, rrect(rx - 10, -195, 20, 50, 8), { fill: C.ink, line: 0, seed: 732 + i, off: [0, 0] }));
  text(g, 'RÉTRACTATION', 0, -118, { font: '600 26px Jost', fill: C.ink, align: 'center', track: 2 });
  text(g, '14', 0, 50, { font: '150px Slab', fill: C.cardigan, align: 'center', plate: C.ink });
  text(g, 'jours', 0, 120, { font: '600 34px Jost', fill: C.ink, align: 'center' });
  g.restore();
}
// l'ardoise de l'épicier
function slate(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.06);
  shape(g, rrect(-150, -110, 300, 220, 10), { fill: '#8B5E3C', line: 4.5, seed: 740 });
  shape(g, rect(-126, -88, 252, 176), { fill: '#33403A', line: 0, seed: 741 });
  text(g, 'Léo : 4×', 0, -30, { font: '400 40px Oleo', fill: '#EDEBE3', align: 'center' });
  for (let k = 0; k < 4; k++) ink(g, [[-80 + k * 44, 10], [-80 + k * 44, 60]], 4, { seed: 742 + k, color: '#EDEBE3', taper: false });
  g.restore();
}


// —— ép. 8 : l'enveloppe kraft (étiquette + pourcentage) ——
function envelope(x, y, s, label, pct, col, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -.04); g.scale(s, s);
  shape(g, rect(-200, -130, 400, 260), { fill: '#D9B47A', line: 4.5, seed: 760, shade: [{ pts: [[120, -130], [200, -130], [200, 130], [120, 130]], color: '#B9935A', alpha: .5 }] });
  shape(g, [[-200, -130], [0, 10], [200, -130]], { fill: '#E6C792', line: 4, seed: 761 });
  shape(g, rrect(-150, 30, 300, 80, 12), { fill: col, line: 3.5, seed: 762 });
  text(g, label, 0, 82, { font: '600 34px Jost', fill: C.paper, align: 'center', track: 3 });
  if (pct) text(g, pct, 0, -40, { font: '96px Slab', fill: C.paper, align: 'center', base: 'middle', plate: C.ink });
  if (o.n) for (let k = 0; k < o.n; k++) { g.save(); g.translate(-60 + k * 30, -150 - k * 6); g.rotate(-.1 + k * .1); shape(g, rect(-50, -24, 100, 48), { fill: '#BFD8B0', line: 3, seed: 763 + k }); text(g, '€', 0, 12, { font: '30px Slab', fill: C.ink, align: 'center' }); g.restore(); }
  g.restore();
}
// —— ép. 9 : accessoires ——
// téléphone en panne : écran noir, yeux en croix (o.on : réparé, il sourit)
function deadPhone(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  shape(g, rrect(-90, -165, 180, 330, 30), { fill: C.ink, line: 0, seed: 800, off: [0, 0] });
  shape(g, rrect(-74, -142, 148, 270, 14), { fill: o.on ? C.brand : '#55504B', line: 0, seed: 801 });
  const w = o.on ? C.paper : '#CFC6B4';
  if (o.on) { [-30, 30].forEach((ex, i) => shape(g, ellipse(ex, -30, 10, 13, 14), { fill: w, line: 0, seed: 802 + i, grain: 0 })); ink(g, spline([[-36, 22], [0, 48], [36, 22]], false, 6), 9, { seed: 804, color: w, taper: false }); }
  else { [-32, 32].forEach((ex, i) => { ink(g, [[ex - 16, -46], [ex + 16, -14]], 8, { seed: 805 + i, color: w, taper: false }); ink(g, [[ex + 16, -46], [ex - 16, -14]], 8, { seed: 807 + i, color: w, taper: false }); }); ink(g, spline([[-32, 48], [0, 26], [32, 48]], false, 6), 8, { seed: 809, color: w, taper: false }); }
  g.restore();
}
function shopFront(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rect(-180, -60, 360, 220), { fill: '#FBF6EA', line: 4.5, seed: 820 });
  for (let k = 0; k < 6; k++) shape(g, [[-200 + k * 67, -130], [-133 + k * 67, -130], [-133 + k * 67, -50], [-166 + k * 67, -30], [-200 + k * 67, -50]], { fill: k % 2 ? C.paper : C.cardigan, line: 3, seed: 821 + k });
  shape(g, rrect(-150, -196, 300, 62, 10), { fill: C.ink, line: 0, seed: 828, off: [0, 0] });
  text(g, 'VENDEUR', 0, -150, { font: '40px Slab', fill: C.paper, align: 'center', track: 3 });
  shape(g, rect(40, 0, 100, 160), { fill: C.brand, line: 4, seed: 829 });
  shape(g, rect(-150, 0, 160, 100), { fill: tint(C.s1, .6), line: 4, seed: 830 });
  [-110, -62, -14].forEach((px, i) => shape(g, rrect(px - 14, 30, 28, 54, 6), { fill: C.ink, line: 0, seed: 831 + i, off: [0, 0] }));
  g.restore();
}
// poêlon à raclette avec le téléphone dedans
function raclette(x, y, s, t) {
  const bob = Math.sin(twos(t) * 4) * 4;
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.06);
  shape(g, rrect(150, 34, 190, 36, 18), { fill: '#8B5E3C', line: 4, seed: 840 });
  shape(g, rrect(-190, -20, 360, 130, 28), { fill: C.ink, line: 0, seed: 841, off: [0, 0] });
  g.save(); g.translate(-20, -60 + bob); g.rotate(.22); deadPhone(0, 0, .72); g.restore();
  shape(g, spline([[-176, 10], [-110, -14], [-50, 14], [20, -10], [90, 16], [156, 0], [150, 62], [96, 60], [86, 128], [60, 66], [-30, 72], [-64, 150], [-92, 72], [-170, 70]], true, 6), { fill: '#F2C14E', line: 4, seed: 842 });
  for (let k = 0; k < 4; k++) shape(g, ellipse(-120 + k * 76, 34 + (k % 2) * 12, 9, 6, 10), { fill: '#D99A2B', line: 0, seed: 843 + k, grain: 0 });
  for (let k = 0; k < 3; k++) ink(g, spline([[-110 + k * 90, -170], [-122 + k * 90, -200], [-104 + k * 90, -230]], false, 5), 5, { seed: 848 + k, color: C.paper });
  g.restore();
}
// téléphone mural à cadran, vissé au mur
function wallPhone(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-84, -110, 168, 230, 24), { fill: C.cardigan, line: 4.5, seed: 860 });
  shape(g, ellipse(0, 34, 58, 58, 36), { fill: C.paper, line: 4, seed: 861 });
  for (let k = 0; k < 9; k++) { const a = -2.2 + k * .55; shape(g, ellipse(Math.cos(a) * 40, 34 + Math.sin(a) * 40, 8, 8, 10), { fill: C.ink, line: 0, seed: 862 + k, off: [0, 0] }); }
  shape(g, spline([[-118, -110], [-112, -146], [-70, -150], [0, -136], [70, -150], [112, -146], [118, -110], [72, -104], [0, -112], [-72, -104]], true, 5), { fill: C.ink, line: 0, seed: 872, off: [0, 0] });
  [[-66, -78], [66, -78], [-66, 102], [66, 102]].forEach(([a, b], i) => shape(g, ellipse(a, b, 7, 7, 10), { fill: '#C9CFCB', line: 2.5, seed: 873 + i }));
  ink(g, spline([[-60, 120], [-84, 170], [-40, 190], [-64, 236], [-20, 250]], false, 8), 6, { seed: 878, taper: false });
  g.restore();
}
function cross(x, y, r) { ink(g, [[x - r, y - r], [x + r, y + r]], 12, { seed: 880, color: C.cardigan, taper: false }); ink(g, [[x + r, y - r], [x - r, y + r]], 12, { seed: 881, color: C.cardigan, taper: false }); }
// —— ép. 10 : accessoires ——
// jambon-beurre (o.sad : pain mou qui s'affaisse)
function sandwich(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  shape(g, spline([[-170, 10], [-150, 58], [0, 74], [150, 58], [170, 10], [0, 4]], true, 6), { fill: '#D9A35A', line: 4.5, seed: 900 });
  shape(g, spline([[-176, 4], [-120, 26], [-60, 8], [0, 28], [64, 8], [124, 26], [176, 2], [120, -8], [-120, -8]], true, 6), { fill: '#F0A9A0', line: 4, seed: 901 });
  shape(g, spline([[-168, -6], [-60, 4], [60, 2], [168, -8], [120, -18], [-120, -18]], true, 6), { fill: '#FBF0B8', line: 3, seed: 902 });
  shape(g, spline([[-172, -12], [-150, -62], [-60, -84], [60, -84], [150, -62], [172, -12], [0, -18]], true, 6), { fill: '#E3B46C', line: 4.5, seed: 903, shade: [{ pts: [[60, -90], [180, -90], [180, 0], [90, 0]], color: '#C08A42', alpha: .5 }] });
  [-96, -32, 32, 96].forEach((k, i) => ink(g, [[k - 16, -44], [k + 16, -66]], 5, { seed: 904 + i, color: '#8B5E3C' }));
  g.restore();
}
// panneau des départs
function board(x, y, s, l1, l2, col) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.02);
  shape(g, rrect(-200, -92, 400, 184, 16), { fill: C.ink, line: 0, seed: 910, off: [0, 0] });
  shape(g, rrect(-184, -76, 368, 152, 10), { fill: '#2F3A44', line: 0, seed: 911 });
  text(g, l1, 0, -22, { font: '600 34px Jost', fill: C.paper, align: 'center', track: 3 });
  text(g, l2, 0, 48, { font: '46px Slab', fill: col || C.mustard, align: 'center' });
  g.restore();
}
// plateau offert : bouteille + casse-croûte
function tray(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-200, 70, 400, 34, 17), { fill: C.cardigan, line: 4.5, seed: 920 });
  shape(g, rrect(-150, -70, 66, 140, 20), { fill: tint(C.s1, .4), line: 4, seed: 921 }); shape(g, rrect(-134, -100, 34, 34, 8), { fill: C.s1, line: 3.5, seed: 922 }); shape(g, rect(-150, -20, 66, 40), { fill: C.paper, line: 3, seed: 923 });
  sandwich(60, 24, .62);
  g.restore();
}
// billet de train : la part rendue (p = 0, .25, .5) se détache
function trainTicket(x, y, s, p, off) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.04);
  const w = 420, cut = -w / 2 + w * (1 - p);
  shape(g, rrect(-w / 2, -95, w * (1 - p), 190, 12), { fill: '#FBF6EA', line: 4.5, seed: 930 });
  shape(g, rect(-w / 2, -95, w * (1 - p), 46), { fill: C.s2, line: 3.5, seed: 931 });
  text(g, 'BILLET', -w / 2 + 70, -62, { font: '600 26px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, 'Léo', -w / 2 + 60, 12, { font: '700 46px Oleo', fill: C.ink, align: 'center' });
  text(g, 'voiture 7', -w / 2 + 78, 60, { font: '500 26px Jost', fill: C.ink, align: 'center' });
  if (p > 0) { g.save(); g.translate(off, off * .5); g.rotate(off * .003); shape(g, rrect(cut, -95, w * p, 190, 12), { fill: C.mustard, line: 4.5, seed: 932 }); text(g, '€', cut + w * p / 2, 28, { font: '84px Slab', fill: C.ink, align: 'center', plate: C.paper }); g.restore(); }
  g.restore();
}
function banknotes(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (let k = 0; k < 3; k++) { g.save(); g.translate(-14 + k * 16, 30 - k * 26); g.rotate(-.12 + k * .08); shape(g, rect(-105, -50, 210, 100), { fill: '#BFD8B0', line: 4, seed: 940 + k }); shape(g, ellipse(0, 0, 32, 32, 22), { fill: C.paper, line: 3, seed: 944 + k }); text(g, '€', 0, 17, { font: '46px Slab', fill: C.ink, align: 'center' }); g.restore(); } g.restore(); }
function voucher(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.05); shape(g, rrect(-120, -66, 240, 132, 14), { fill: C.s3, line: 4, seed: 948 }); text(g, 'BON', 0, -6, { font: '50px Slab', fill: C.ink, align: 'center' }); text(g, 'd’achat', 0, 40, { font: '600 32px Jost', fill: C.ink, align: 'center' }); g.restore(); }
function storm(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (let k = 0; k < 6; k++) { const d = (twos(t) * 220 + k * 47) % 130; ink(g, [[-130 + k * 50, 50 + d], [-144 + k * 50, 86 + d]], 6, { seed: 950 + k, color: C.s1, taper: false }); }
  shape(g, [[10, 30], [-34, 112], [0, 108], [-24, 186], [58, 88], [22, 92], [50, 30]], { fill: C.mustard, line: 4.5, seed: 957 });
  shape(g, spline([[-170, 40], [-190, -20], [-120, -60], [-80, -120], [20, -130], [80, -80], [160, -60], [180, 10], [130, 46]], true, 6), { fill: '#8B93A6', line: 4.5, seed: 958 });
  g.restore();
}
// la grasse matinée : lit, bonnet de nuit, zzz
function bed(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-230, -110, 34, 240, 12), { fill: '#8B5E3C', line: 4.5, seed: 960 }); shape(g, rect(-200, 40, 420, 60), { fill: '#8B5E3C', line: 4.5, seed: 961 });
  shape(g, rrect(-190, -30, 130, 74, 30), { fill: C.paper, line: 4, seed: 962 });
  shape(g, ellipse(-112, -26, 48, 46, 30), { fill: L.skin, line: 4, seed: 963 }); shape(g, spline([[-162, -40], [-150, -84], [-108, -92], [-66, -74], [-62, -44], [-110, -56]], true, 5), { fill: L.hair, line: 3.5, seed: 964 });
  [-128, -96].forEach((ex, i) => ink(g, spline([[ex - 9, -24], [ex, -18], [ex + 9, -24]], false, 4), 4, { seed: 965 + i, taper: false }));
  shape(g, spline([[-70, 46], [-74, -8], [-20, -36 + Math.sin(twos(t) * 3) * 5], [120, -30], [218, 0], [220, 46]], true, 5), { fill: L.hood, line: 4.5, seed: 967 });
  [0, 1, 2].forEach(k => text(g, 'Z', -40 + k * 46, -84 - k * 40 + Math.sin(twos(t) * 4 + k) * 6, { font: `${40 + k * 14}px Slab`, fill: C.paper, align: 'center', plate: C.ink }));
  g.restore();
}
function eggs(x, y, s, t, stink) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (stink) for (let k = 0; k < 4; k++) { const u = Math.sin(twos(t) * 5 + k) * 10; ink(g, spline([[-150 + k * 100, -130], [-174 + k * 100 + u, -180], [-130 + k * 100 - u, -230], [-152 + k * 100, -280]], false, 8), 9, { seed: 970 + k, color: C.s2 }); }
  shape(g, rect(-240, 90, 480, 26), { fill: '#8B5E3C', line: 4, seed: 975 });
  shape(g, spline([[-220, 92], [-190, 50], [0, 66], [190, 50], [220, 92]], true, 5), { fill: C.cardigan, line: 4, seed: 976 });
  [[-92, -.12], [92, .1]].forEach(([ex, r], i) => { g.save(); g.translate(ex, -10); g.rotate(r); shape(g, spline([[0, -104], [56, -50], [74, 20], [44, 78], [-44, 78], [-74, 20], [-56, -50]], true, 8), { fill: i ? '#F3DFC0' : '#FBF6EA', line: 4.5, seed: 977 + i, shade: [{ pts: [[24, -110], [90, -110], [90, 90], [40, 90]], color: '#D8C09A', alpha: .5 }] });
    [-20, 20].forEach((px, j) => shape(g, ellipse(px, 0, 6, 9, 12), { fill: C.ink, line: 0, seed: 980 + j, off: [0, 0] })); ink(g, spline(stink ? [[-18, 34], [0, 26], [18, 34]] : [[-18, 26], [0, 38], [18, 26]], false, 5), 5, { seed: 983, taper: false }); g.restore(); });
  g.restore();
}
// —— scènes ——
function hook(t) {
  ground(C.hook, t, 1);
  rays(g, 700, 900, 30, 900, '#FBF6EA', { rot: twos(t) * .05, alpha: .35 });
  text(g, 'Les conseils de', 500, 290, { font: '700 64px Oleo', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'Mamie Jo', 500, 410, { font: '700 130px Oleo', fill: C.cardigan, align: 'center', plate: C.ink });
  g.save(); g.translate(905, 300); g.rotate(.12);
  star(g, 0, 0, 92, { n: 14, inner: .8, fill: C.brand, line: 3.5 });
  text(g, 'ÉP.', 0, -14, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, '10', 0, 46, { font: '60px Slab', fill: C.paper, align: 'center', plate: C.ink });
  g.restore();
  shape(g, rrect(100, 462, 880, 214, 20), { fill: C.paper, line: 4, seed: 270 });
  text(g, 'Ton train a du retard ?', 540, 542, { font: '62px Slab', fill: C.ink, align: 'center', plate: C.mustardL, maxW: 830 });
  text(g, 'On te doit peut-être des sous !', 540, 628, { font: '50px Slab', fill: C.cardigan, align: 'center', plate: C.ink, maxW: 820 });
  tag('Envoie ça au pote qui rentre en train', 540, 742, t, -1, { px: 34, maxW: 780, fill: C.paper, seed: 290 });
  const tq = twos(t), roast = t > 4.65, wave = Math.sin(tq * (roast ? 10 : 6)) * .18, pr = 3.85, fl = 8.6;
  if (t < pr) board(545, 915, .82, 'VOIE 3', 'RETARD 2 H', C.cardigan);
  mamie(M(t, { x: 235, y: 1310, s: .86, armF: roast ? { a1: -.1, a2: -.45 + wave } : { a1: 1.2, a2: .5 }, handF: roast ? 'point' : 'open', look: [10, -2], face: roast ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 790, armF: { a1: .1, a2: -1.35 }, handF: 'grip', propF: 'sandwich', smile: false, worry: t < 2.2 || roast, look: [-8, roast ? 2 : 0] }));
  if (t > pr) { const k = back(seg(tq, t < fl ? pr : fl, (t < fl ? pr : fl) + .25), 2.2); g.save(); g.translate(545, 925); g.scale(k, k); g.rotate(-.06 + Math.sin(tq * 5) * .03); star(g, 0, 0, 122, { n: 14, inner: .82, fill: C.paper, line: 4 }); if (t < fl) text(g, '14 €', 0, 24, { font: '70px Slab', fill: C.ink, align: 'center', plate: C.mustardL }); else text(g, 'FLEMME', 0, 14, { font: '38px Slab', fill: C.cardiganD, align: 'center' }); g.restore(); }
  if (t > 5.95 && t < 8.4) tag('pain mou', 800, 1245, t, 5.95, { px: 34, maxW: 420, rot: .03 });
}
function step1(t) {
  const t0 = 10.05, food = 11.75, free = 13.35;
  ground(C.s1, t, 2); seriesPill(); stepHeader(1, 'Mange gratis !', t, t0, C.s1);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], face: t > food ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .3, [470, 880], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s1, .7));
    if (t < food) board(0, 0, 1.08, 'RETARD', '+ DE 1 H', C.mustard);
    else { const k = back(seg(twos(t), food, food + .25), 1.8); g.save(); g.scale(k, k); tray(0, 10, 1.08); g.restore(); }
  });
  stampWord('GRATUIT', 750, 720, t, free, C.cardigan, -.1);
  if (t > 12.2) srcCard('retard de plus d’une heure', 'economie.gouv.fr (juin 2026)', 640, 525, t, 12.2, .02);
  tag('en quantité raisonnable', 660, 1235, t, 12.7, { px: 36, maxW: 620 });
}
function step2(t) {
  const t0 = 14.0, q = 16.0, h = 17.7;
  ground(C.s2, t, 3); seriesPill(); stepHeader(2, 'Récupère ta part', t, t0, C.s2);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], face: t > h ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .3, [480, 860], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s2, .75));
    const p = t < q ? 0 : t < h ? .25 : .5, at = t < h ? q : h, off = eo(seg(twos(t), at, at + .3)) * 34;
    trainTicket(-10, -60, 1, p, off);
    if (p) { const k = back(seg(twos(t), at, at + .25), 2.2); g.save(); g.translate(0, 150); g.scale(k, k); text(g, t < h ? '25 %' : '50 %', 0, 30, { font: '110px Slab', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore(); }
  });
  if (t > 14.9) tag(t < 16.76 ? 'dès 1 h à l’arrivée' : 'plus de 2 h à l’arrivée', 620, 515, t, t < 16.76 ? 14.9 : 16.76, { px: 38, maxW: 620, seed: 291 });
  tag('TER tout seul : autres règles', 660, 1235, t, 15.3, { px: 34, maxW: 640 });
}
function step3(t) {
  const t0 = 18.3, no = 20.15, mo = 21.15;
  ground(C.s3, t, 4); seriesPill(); stepHeader(3, 'Réclame des sous', t, t0, C.s3);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', armB: { a1: 1.9, a2: .9 }, handB: 'grip', look: [10, -3], face: t > no ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .3, [470, 850], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s3, .7));
    banknotes(-100, -50, .98);
    if (t > 19.75) { const k = back(seg(twos(t), 19.75, 20), 2); g.save(); g.translate(125, -40); g.scale(k, k); voucher(0, 0, .82); g.restore(); }
    if (t > no) cross(125, -40, 78);
    if (t > mo) { const k = back(seg(twos(t), mo, mo + .25), 2); g.save(); g.translate(0, 135); g.scale(k, k); shape(g, rrect(-185, -46, 370, 92, 46), { fill: C.cardigan, line: 4, seed: 910 }); text(g, '1 mois maximum', 0, 14, { font: '34px Slab', fill: C.paper, align: 'center', plate: C.ink }); g.restore(); }
  });
  if (t > 19.3) srcCard('en argent, si tu le demandes', 'economie.gouv.fr (2026)', 640, 525, t, 19.3, .02);
  tag('Garde ton billet', 660, 1235, t, 18.95, { px: 36, maxW: 560 });
}
function payoff(t) {
  const tq = twos(t), t0 = 22.55, big = 24.1, st = 25.07, bd = 26.2, c2 = 28.05;
  ground(C.pay, t, 5);
  rays(g, 640, 760, 30, 1100, '#FBF6EA', { rot: tq * .08, alpha: .3 }); seriesPill();
  text(g, t < st ? 'Le chiffre à retenir' : t < bd ? 'Sauf ça…' : 'Mais pas ça !', 640, 350, { font: '700 72px Oleo', fill: C.paper, align: 'center', plate: C.ink, alpha: eo(seg(tq, t0, t0 + .3)) });
  if (t > big - .25 && t < st) {
    const s = back(seg(tq, big - .25, big + .05), 2.2);
    g.save(); g.translate(660, 660); g.scale(s, s); g.rotate(-.05);
    star(g, 0, -10, 270, { n: 16, inner: .78, fill: C.mustard, line: 4 });
    text(g, '50 %', 0, 34, { font: '130px Slab', fill: C.ink, align: 'center', plate: C.paper });
    g.restore();
  }
  if (t > st && t < bd) { const s = back(seg(tq, st, st + .25), 1.9); g.save(); g.translate(650, 640); g.scale(s, s); storm(0, 0, 1.25, t); g.restore(); }
  if (t > bd) { const s = back(seg(tq, bd, bd + .28), 1.9); g.save(); g.translate(650, 700); g.scale(s, s); bed(0, 0, 1.15, t); g.restore(); }
  stampWord('REFUSÉ', 720, 735, t, c2, C.paper, -.1);
  [[big + .35, '✓', 'grève du personnel : on te paie'], [st + .2, '✗', 'météo extrême : pas d’indemnité']].forEach(([tc, n, s], i) => {
    if (t < tc) return;
    const u = back(seg(tq, tc, tc + .25), 1.9), y = 990 + i * 110;
    g.save(); g.translate(675, y); g.scale(u, u);
    shape(g, rrect(-305, -44, 610, 88, 44), { fill: C.paper, line: 3.5, seed: 390 + i });
    shape(g, ellipse(-260, 0, 32, 32, 20), { fill: i ? C.cardigan : C.brand, line: 3, seed: 393 + i });
    if (i) { ink(g, [[-272, -12], [-248, 12]], 7, { seed: 395, color: C.paper, taper: false }); ink(g, [[-248, -12], [-272, 12]], 7, { seed: 396, color: C.paper, taper: false }); } else ink(g, [[-274, 0], [-264, 12], [-246, -12]], 7, { seed: 397, color: C.paper, taper: false });
    text(g, s, 32, 11, { font: '600 33px Jost', fill: C.ink, align: 'center' });
    g.restore();
  });
  if (t > big + .4) text(g, 'economie.gouv.fr · DGCCRF (2026)', 660, 1262, { font: '600 27px Jost', fill: C.ink, align: 'center', alpha: eo(seg(tq, big + .4, big + .7)) });
  const wag = Math.sin(tq * 9) * .28;
  mamie(M(t, { x: 200, armF: { a1: -.9, a2: -1.55 + wag }, handF: 'point', face: t > c2 ? 'wink' : (t > big ? 'sly' : 'neutral'), look: [8, -2] }));
}
function brand(t) {
  const tq = twos(t), app = 31.0;
  ground('#C9955D', t, 6); seriesPill();
  mamie(M(t, { x: 260, s: 1.05, armF: t > app ? { a1: .15, a2: -1.15 } : REST.F, handF: t > app ? 'grip' : 'open', propF: t > app ? 'phone' : null, look: [10, -2], face: t > 33.6 ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 840, s: .8, armF: { a1: 1.2, a2: 1.9 }, handF: 'open', smile: true, look: [-8, 0] }));
  if (t < app) { const k = back(seg(tq, 29.65, 29.9), 1.9); if (k > 0) { g.save(); g.translate(600, 620); g.scale(k, k); star(g, 0, 0, 210, { n: 14, inner: .82, fill: C.paper, line: 4 }); sandwich(0, -20, .82, { rot: -.08 }); text(g, '14 €', 0, 112, { font: '62px Slab', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore(); } }
  if (t > app) callout(690, 610, 250, t, app, [440, 820], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.brand, .55));
    shape(g, rrect(-150, -225, 300, 450, 34), { fill: C.ink, line: 0, seed: 370, off: [0, 0] });
    shape(g, rrect(-132, -203, 264, 406, 16), { fill: '#FBF6EA', line: 0, seed: 371 });
    shape(g, rect(-132, -203, 264, 72), { fill: C.brand, line: 0, seed: 372 });
    text(g, 'BudgetLoyer', 0, -155, { font: '700 36px Jost', fill: '#FBF6EA', align: 'center' });
    text(g, 'Repère « Bêtises »', 0, -88, { font: '600 27px Jost', fill: C.brandD, align: 'center' });
    const k = eo(seg(tq, app + .4, app + 1.5)), over = k > .99;
    text(g, Math.round(14 * k) + ' € / 5 €', 0, -14, { font: '46px Slab', fill: over ? C.cardigan : C.ink, align: 'center' });
    shape(g, rrect(-105, 20, 210, 34, 17), { fill: '#E4DAC2', line: 3, seed: 374 });
    if (k > .1) shape(g, rrect(-105, 20, 210 * Math.min(1, k * 2.8), 34, 17), { fill: k > .36 ? C.cardigan : C.brand, line: 0, seed: 375, off: [0, 0] });
    if (over) text(g, 'Repère dépassé', 0, 98, { font: '600 28px Jost', fill: C.cardigan, align: 'center' });
    text(g, 'montants d’exemple', 0, 146, { font: '500 22px Jost', fill: C.ink, align: 'center' });
  });
}
function end(t) {
  const tq = twos(t), t0 = 35.45, q = 40.9, stk = 38.35;
  ground(C.end, t, 7);
  rays(g, 540, 900, 30, 1100, '#FBF6EA', { rot: tq * .05, alpha: .35 });
  const s = back(seg(tq, t0, t0 + .3), 1.8), old = t < q, s2 = back(seg(tq, q, q + .3), 1.8);
  if (old) { g.save(); g.translate(540, 330); g.scale(s, s);
    text(g, 'De mon temps…', 0, 10, { font: '700 110px Oleo', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore(); }
  else { g.save(); g.translate(540, 330); g.scale(s2, s2);
    text(g, 'Ton pire retard de train…', 0, -40, { font: '60px Slab', fill: C.ink, align: 'center', plate: C.paper, maxW: 900 });
    text(g, '… combien d’heures ?', 0, 56, { font: '70px Slab', fill: C.cardigan, align: 'center', plate: C.ink, maxW: 900 }); g.restore();
    tag('Réponds avec un chiffre', 540, 500, t, q + .3, { px: 38, maxW: 740 }); }
  const k = back(seg(tq, t0 + .3, t0 + .6), 1.8);
  if (k > 0 && old) { g.save(); g.translate(560, 830); g.scale(k, k); eggs(0, 0, .8, t, t > stk); g.restore(); }
  if (!old) { g.save(); g.translate(540, 860); g.scale(s2, s2); board(0, 0, 1.05, 'TON TRAIN', 'RETARD ? H', C.mustard); g.restore(); }
  if (old && t > 40.3) stampWord('GRATUIT', 540, 1010, t, 40.3, C.cardiganD, -.1);
  const wave = Math.sin(tq * 7) * .35;
  mamie(M(t, { x: 230, y: 1300, s: .98, armF: old ? { a1: .95, a2: .35 } : { a1: -.7, a2: -1.6 + wave }, handF: 'open', look: [old ? 10 : 2, -2], face: t > stk && old ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 855, y: 1300, s: .85, smile: !(old && t > stk), worry: old && t > stk, look: [-6, 0] }));
  const b = back(seg(tq, q + .7, q + 1.0), 1.9);
  if (b > 0) { g.save(); g.translate(540, 630); g.scale(b, b); shape(g, rrect(-230, -42, 460, 84, 42), { fill: C.brand, line: 4, seed: 380 }); text(g, 'BudgetLoyer.com', 0, 14, { font: '700 44px Jost', fill: '#FBF6EA', align: 'center' }); g.restore(); }
}
const DRAW = { hook, s1: step1, s2: step2, s3: step3, pay: payoff, brand, end };

// —— événements (son) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id });
for (const [n, a] of SC.slice(1)) ev(a, 'iris', { scene: n });
[10.1, 14.05, 18.35].forEach(t => ev(t, 'stamp'));
ev(3.85, 'pop'); ev(5.95, 'pop'); ev(8.6, 'stamp');
ev(10.35, 'pop'); ev(11.75, 'pop'); ev(12.2, 'pop'); ev(12.7, 'pop'); ev(13.35, 'stamp');
ev(14.3, 'pop'); ev(14.9, 'pop'); ev(16.0, 'ding'); ev(16.76, 'pop'); ev(17.7, 'ding');
ev(18.6, 'pop'); ev(18.95, 'pop'); ev(19.3, 'pop'); ev(19.75, 'pop'); ev(20.15, 'click'); ev(21.15, 'pop');
ev(24.1, 'big'); ev(24.45, 'click'); ev(25.07, 'drop'); ev(25.27, 'click'); ev(26.2, 'pop'); ev(28.05, 'stamp');
ev(29.65, 'pop'); ev(31.0, 'pop'); ev(31.4, 'count', { d: 1.0 }); ev(32.5, 'ding');
ev(35.45, 'end'); ev(35.75, 'pop'); ev(38.35, 'drop'); ev(40.3, 'stamp'); ev(40.9, 'pop'); ev(41.6, 'pop');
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
