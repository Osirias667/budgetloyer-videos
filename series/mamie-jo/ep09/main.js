// Les conseils de Mamie Jo · ép. 9 « Ton téléphone est mort ? » — Mid-century Cartoon, BudgetLoyer reel (1080×1920, 24 fps)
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
  { id: 'l0', who: 'L', t: .25, subs: [[0, 1.74, 'Mamie ! Mon téléphone est mort !'], [1.74, 2.98, 'Il a un an et demi…'], [2.98, 4.6, '… donc j’en rachète un à 1 000 € !']] },
  { id: 'm1', who: 'M', t: 4.9, subs: [[0, 2.28, '1 000 €… pour regarder des gens danser ?'], [2.28, 3.5, 'T’es pas fauché, mon Léo.'], [3.5, 4.95, 'T’es juste bête avec tes sous.']] },
  { id: 'm2', who: 'M', t: 10.15, subs: [[0, 1.48, 'Un. Range ta carte bleue !'], [1.48, 2.8, 'Un téléphone acheté neuf…'], [2.8, 4.2, '… la loi le garantit 2 ans.']] },
  { id: 'm3', who: 'M', t: 14.7, subs: [[0, 1.8, 'Deux. Tu retournes voir le vendeur.'], [1.8, 3.88, 'Pas la marque, pas ton influenceur…'], [3.88, 4.85, '… le vendeur !']] },
  { id: 'm4', who: 'M', t: 19.9, subs: [[0, 1.96, 'Trois. Il répare ou il remplace…'], [1.96, 2.76, '… sous 30 jours.'], [2.76, 4.15, 'Et toi, tu paies zéro.']] },
  { id: 'm5', who: 'M', t: 24.4, subs: [[0, 1.94, 'Le chiffre à retenir : 2 ans.'], [1.94, 3.94, 'Sauf si tu l’as fait tomber dans la raclette.'], [3.94, 5.46, 'Ça, c’est pas une panne…'], [5.46, 6.05, '… c’est toi.']] },
  { id: 'l1', who: 'L', t: 30.75, subs: [[0, 1.3, 'Et mes 1 000 €, alors ?']] },
  { id: 'm6', who: 'M', t: 32.15, subs: [[0, 2.42, 'En objectif d’épargne, dans BudgetLoyer.'], [2.42, 4.52, 'Avant qu’un écran plus gros te fasse de l’œil !']] },
  { id: 'm7', who: 'M', t: 37.0, subs: [[0, 2.74, 'De mon temps, le téléphone était vissé au mur.'], [2.74, 4.65, 'Jamais cassé, jamais perdu…'], [4.65, 5.95, '… et personne m’appelait.'], [5.95, 7.08, 'Et toi, ton dernier…'], [7.08, 8.0, '… il a tenu combien de temps ?']] },
];
const SC = [ // scene boundaries
  ['hook', 0, 9.95], ['s1', 9.95, 14.5], ['s2', 14.5, 19.7], ['s3', 19.7, 24.2], ['pay', 24.2, 30.6], ['brand', 30.6, 36.85], ['end', 36.85, 45.5]];
export const DUR = 45.5;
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
  return { x: 280, y: 1300, s: 1.2, blink: blinkAt(tq, [1.9, 4.4, 8.1, 12.4, 16.6, 20.1, 24.9, 28.6, 33.1, 36.5, 39.6, 42.6]), look: [6, 0], mouth: talk(t), ...o };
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
  text(g, 'LES CONSEILS DE MAMIE JO · ÉP. 9', 540, 193, { font: '600 36px Jost', fill: C.paper, align: 'center', track: 3 });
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
// —— scènes ——
function hook(t) {
  ground(C.hook, t, 1);
  rays(g, 700, 900, 30, 900, '#FBF6EA', { rot: twos(t) * .05, alpha: .35 });
  text(g, 'Les conseils de', 500, 290, { font: '700 64px Oleo', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'Mamie Jo', 500, 410, { font: '700 130px Oleo', fill: C.cardigan, align: 'center', plate: C.ink });
  g.save(); g.translate(905, 300); g.rotate(.12);
  star(g, 0, 0, 92, { n: 14, inner: .8, fill: C.brand, line: 3.5 });
  text(g, 'ÉP.', 0, -14, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, '9', 0, 46, { font: '64px Slab', fill: C.paper, align: 'center', plate: C.ink });
  g.restore();
  shape(g, rrect(100, 462, 880, 214, 20), { fill: C.paper, line: 4, seed: 270 });
  text(g, 'Ton téléphone est mort ?', 540, 540, { font: '58px Slab', fill: C.ink, align: 'center', plate: C.mustardL, maxW: 830 });
  text(g, 'N’en rachète pas tout de suite !', 540, 626, { font: '50px Slab', fill: C.cardigan, align: 'center', plate: C.ink, maxW: 820 });
  tag('Envoie ça au pote qui rachète tout', 540, 742, t, -1, { px: 34, maxW: 760, fill: C.paper, seed: 290 });
  const tq = twos(t), roast = t > 4.9, wave = Math.sin(tq * (roast ? 10 : 6)) * .18;
  mamie(M(t, { x: 260, y: 1310, s: .86, armF: roast ? { a1: -.1, a2: -.45 + wave } : { a1: 1.2, a2: .5 }, handF: roast ? 'point' : 'open', look: [10, -2], face: roast ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 820, armF: { a1: -.2, a2: -1.75 }, handF: 'grip', propF: 'dead', smile: false, worry: t < 2.2 || roast, look: [-8, roast ? 2 : 0] }));
  const pr = 4.05; if (t > pr) { const k = back(seg(tq, pr, pr + .25), 2.2); g.save(); g.translate(540, 925); g.scale(k, k); g.rotate(-.06 + Math.sin(tq * 5) * .03); star(g, 0, 0, 118, { n: 14, inner: .82, fill: C.paper, line: 4 }); if (t < 7.2) text(g, '1 000 €', 0, 16, { font: '46px Slab', fill: C.ink, align: 'center', plate: C.mustardL }); else text(g, 'NON !', 0, 20, { font: '64px Slab', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore(); }
  if (t > 8.45) tag('bête avec ses sous', 800, 1245, t, 8.45, { px: 32, maxW: 420, rot: .03 });
}
function step1(t) {
  const t0 = 9.95, card = 10.6, law = 13.4;
  ground(C.s1, t, 2); seriesPill(); stepHeader(1, 'Range ta carte !', t, t0, C.s1);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], face: t > law ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .35, [470, 880], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s1, .7));
    if (t < 11.65) { g.save(); g.rotate(-.1); shape(g, rrect(-180, -115, 360, 230, 24), { fill: C.brand, line: 5, seed: 900 }); shape(g, rect(-180, -70, 360, 44), { fill: C.ink, line: 0, seed: 901, off: [0, 0] }); shape(g, rrect(-150, 20, 70, 50, 8), { fill: C.mustard, line: 3, seed: 902 }); text(g, '1 000 €', 60, 70, { font: '46px Slab', fill: C.paper, align: 'center', plate: C.ink }); g.restore(); if (t > 11.0) cross(0, 0, 150); }
    else { deadPhone(-90, 10, 1.0, { rot: -.08 }); if (t > law) { const k = back(seg(twos(t), law, law + .25), 2.2); g.save(); g.translate(110, 20); g.scale(k, k); star(g, 0, 0, 125, { n: 14, inner: .82, fill: C.mustard, line: 4 }); text(g, '2 ans', 0, 20, { font: '56px Slab', fill: C.ink, align: 'center', plate: C.paper }); g.restore(); } }
  });
  if (t > 12.5) srcCard('garantie légale de conformité', 'service-public.gouv.fr (août 2026)', 640, 525, t, 12.5, .02);
  tag('Acheté neuf, chez un pro', 660, 1235, t, 12.2, { px: 36, maxW: 620 });
}
function step2(t) {
  const t0 = 14.5, a = 16.75, b = 17.6, c = 18.6;
  ground(C.s2, t, 3); seriesPill(); stepHeader(2, 'Va voir le vendeur', t, t0, C.s2);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], face: t > a ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .35, [480, 860], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s2, .75));
    shopFront(0, 40, 1);
  });
  if (t > a && t < c) tag('✗  la marque', 395, 505, t, a, { px: 36, maxW: 420, rot: -.04, seed: 291 });
  if (t > b && t < c) tag('✗  ton influenceur', 780, 505, t, b, { px: 36, maxW: 420, rot: .04, seed: 292 });
  stampWord('PERSONNE D’AUTRE', 620, 508, t, c, C.cardigan, -.05);
  tag('Avec ta facture', 660, 1235, t, 16.1, { px: 36, maxW: 560 });
}
function step3(t) {
  const t0 = 19.7, fx = 20.45, rp = 21.3, d30 = 22.1, zero = 23.25;
  ground(C.s3, t, 4); seriesPill(); stepHeader(3, 'Réparé ou remplacé', t, t0, C.s3);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', armB: { a1: 1.9, a2: .9 }, handB: 'grip', look: [10, -3], face: t > zero ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .35, [470, 850], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s3, .7));
    if (t < zero) {
      g.save(); g.translate(0, t > d30 ? -46 : 0);
      deadPhone(-105, 0, .82, { on: t > fx + .25, rot: -.06 });
      if (t > fx && t < rp + .3) icon(g, 'gear', -20, 110, 90, { main: C.mustard });
      if (t > rp) { const k = back(seg(twos(t), rp, rp + .25), 2); g.save(); g.translate(105, 0); g.scale(k, k); deadPhone(0, 0, .82, { on: true, rot: .06 }); sparkle(g, 70, -140, 34, { fill: C.mustard }); g.restore(); }
      text(g, 'ou', 0, 14, { font: '700 54px Oleo', fill: C.ink, align: 'center', plate: C.paper, alpha: t > rp ? 1 : 0 });
      g.restore();
      if (t > d30) { const k = back(seg(twos(t), d30, d30 + .25), 2); g.save(); g.translate(0, 168); g.scale(k, k); shape(g, rrect(-165, -42, 330, 84, 42), { fill: C.cardigan, line: 4, seed: 910 }); text(g, '30 jours max', 0, 15, { font: '44px Slab', fill: C.paper, align: 'center', plate: C.ink }); g.restore(); }
    } else { const k = back(seg(twos(t), zero, zero + .25), 2.2); g.save(); g.scale(k, k); text(g, '0 €', 0, 70, { font: '210px Slab', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore(); }
  });
  tag('Aucun frais pour toi', 660, 1235, t, zero + .1, { px: 36, maxW: 560 });
  if (t > d30) srcCard('réparation ou remplacement', 'sous 30 jours · service-public.gouv.fr', 640, 525, t, d30, .02);
}
function payoff(t) {
  const tq = twos(t), t0 = 24.2, big = 25.8, rac = 27.35, c1 = 28.4, c2 = 29.85;
  ground(C.pay, t, 5);
  rays(g, 640, 760, 30, 1100, '#FBF6EA', { rot: tq * .08, alpha: .3 }); seriesPill();
  text(g, t < rac ? 'Le chiffre à retenir' : 'Sauf ça…', 640, 350, { font: '700 72px Oleo', fill: C.paper, align: 'center', plate: C.ink, alpha: eo(seg(tq, t0, t0 + .3)) });
  if (t > big - .25 && t < rac) {
    const s = back(seg(tq, big - .25, big + .05), 2.2);
    g.save(); g.translate(660, 660); g.scale(s, s); g.rotate(-.05);
    star(g, 0, -10, 270, { n: 16, inner: .78, fill: C.mustard, line: 4 });
    text(g, '2 ans', 0, 30, { font: '130px Slab', fill: C.ink, align: 'center', plate: C.paper });
    g.restore();
  }
  if (t > rac) { const s = back(seg(tq, rac, rac + .28), 1.9); g.save(); g.translate(640, 660); g.scale(s, s); raclette(0, 40, 1, t); g.restore(); }
  stampWord('C’EST TOI', 690, 860, t, c2, C.paper, -.1);
  [[rac - .95, '✓', 'il s’éteint tout seul : garanti'], [c1, '✗', 'tu l’as abîmé : pas garanti']].forEach(([tc, n, s], i) => {
    if (t < tc) return;
    const u = back(seg(tq, tc, tc + .25), 1.9), y = 990 + i * 110;
    g.save(); g.translate(675, y); g.scale(u, u);
    shape(g, rrect(-300, -44, 600, 88, 44), { fill: C.paper, line: 3.5, seed: 390 + i });
    shape(g, ellipse(-256, 0, 32, 32, 20), { fill: i ? C.cardigan : C.brand, line: 3, seed: 393 + i });
    if (i) { ink(g, [[-268, -12], [-244, 12]], 7, { seed: 395, color: C.paper, taper: false }); ink(g, [[-244, -12], [-268, 12]], 7, { seed: 396, color: C.paper, taper: false }); } else ink(g, [[-270, 0], [-260, 12], [-242, -12]], 7, { seed: 397, color: C.paper, taper: false });
    text(g, s, 30, 11, { font: '600 33px Jost', fill: C.ink, align: 'center' });
    g.restore();
  });
  if (t > big + .4) text(g, 'service-public.gouv.fr (août 2026) · economie.gouv.fr', 660, 1262, { font: '600 25px Jost', fill: C.ink, align: 'center', alpha: eo(seg(tq, big + .4, big + .7)) });
  const wag = Math.sin(tq * 9) * .28;
  mamie(M(t, { x: 200, armF: { a1: -.9, a2: -1.55 + wag }, handF: 'point', face: t > c2 ? 'wink' : (t > big ? 'sly' : 'neutral'), look: [8, -2] }));
}
function brand(t) {
  const tq = twos(t), app = 32.15;
  ground('#C9955D', t, 6); seriesPill();
  mamie(M(t, { x: 260, s: 1.05, armF: t > app ? { a1: .15, a2: -1.15 } : REST.F, handF: t > app ? 'grip' : 'open', propF: t > app ? 'phone' : null, look: [10, -2], face: t > 34.5 ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 840, s: .8, armF: { a1: 1.2, a2: 1.9 }, handF: 'open', smile: true, look: [-8, 0] }));
  if (t < app) { const k = back(seg(tq, 30.95, 31.2), 1.9); if (k > 0) { g.save(); g.translate(620, 640); g.scale(k, k); star(g, 0, 0, 170, { n: 14, inner: .82, fill: C.paper, line: 4 }); text(g, '1 000 €', 0, 22, { font: '68px Slab', fill: C.ink, align: 'center', plate: C.mustardL }); g.restore(); } }
  if (t > app) callout(690, 610, 250, t, app, [440, 820], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.brand, .55));
    shape(g, rrect(-150, -225, 300, 450, 34), { fill: C.ink, line: 0, seed: 370, off: [0, 0] });
    shape(g, rrect(-132, -203, 264, 406, 16), { fill: '#FBF6EA', line: 0, seed: 371 });
    shape(g, rect(-132, -203, 264, 72), { fill: C.brand, line: 0, seed: 372 });
    text(g, 'BudgetLoyer', 0, -155, { font: '700 36px Jost', fill: '#FBF6EA', align: 'center' });
    text(g, 'Objectif d’épargne', 0, -88, { font: '600 27px Jost', fill: C.brandD, align: 'center' });
    const k = eo(seg(tq, app + .4, app + 1.5));
    text(g, Math.round(1000 * k).toLocaleString('fr-FR').replace(/\s/g, ' ') + ' €', 0, 0, { font: '50px Slab', fill: C.ink, align: 'center' });
    shape(g, rrect(-105, 36, 210, 34, 17), { fill: '#E4DAC2', line: 3, seed: 374 });
    if (k > .1) shape(g, rrect(-105, 36, 210 * k, 34, 17), { fill: C.brand, line: 0, seed: 375, off: [0, 0] });
    text(g, 'montant d’exemple', 0, 124, { font: '500 22px Jost', fill: C.ink, align: 'center' });
  });
}
function end(t) {
  const tq = twos(t), t0 = 36.85, q = 42.9;
  ground(C.end, t, 7);
  rays(g, 540, 900, 30, 1100, '#FBF6EA', { rot: tq * .05, alpha: .35 });
  const s = back(seg(tq, t0, t0 + .3), 1.8), old = t < q, s2 = back(seg(tq, q, q + .3), 1.8);
  if (old) { g.save(); g.translate(540, 330); g.scale(s, s);
    text(g, 'De mon temps…', 0, 10, { font: '700 110px Oleo', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore(); }
  else { g.save(); g.translate(540, 330); g.scale(s2, s2);
    text(g, 'Ton dernier téléphone…', 0, -40, { font: '64px Slab', fill: C.ink, align: 'center', plate: C.paper, maxW: 900 });
    text(g, '… il a tenu combien ?', 0, 56, { font: '72px Slab', fill: C.cardigan, align: 'center', plate: C.ink }); g.restore();
    tag('Réponds en années', 540, 500, t, q + .3, { px: 38, maxW: 740 }); }
  const ring = t > 39.8 && t < 41.5 ? 0 : 0, k = back(seg(tq, t0 + .3, t0 + .6), 1.8);
  if (k > 0) { g.save(); g.translate(540, 840 + ring); g.scale(k, k); wallPhone(0, 0, .92, t); g.restore(); }
  if (old) { tag('jamais cassé', 300, 560, t, 39.75, { px: 36, maxW: 380, rot: -.05, seed: 293 }); tag('jamais perdu', 760, 560, t, 40.75, { px: 36, maxW: 380, rot: .05, seed: 294 }); if (t > 41.65) stampWord('0 APPEL', 540, 1010, t, 41.65, C.cardiganD, -.12); }
  const wave = Math.sin(tq * 7) * .35;
  mamie(M(t, { x: 250, y: 1300, s: .98, armF: old ? { a1: -.3, a2: -.75 } : { a1: -.7, a2: -1.6 + wave }, handF: old ? 'point' : 'open', look: [old ? 10 : 2, -2], face: t > 41.6 && old ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 835, y: 1300, s: .85, smile: true, look: [-6, 0] }));
  const b = back(seg(tq, q + .7, q + 1.0), 1.9);
  if (b > 0) { g.save(); g.translate(540, 610); g.scale(b, b); shape(g, rrect(-230, -42, 460, 84, 42), { fill: C.brand, line: 4, seed: 380 }); text(g, 'BudgetLoyer.com', 0, 14, { font: '700 44px Jost', fill: '#FBF6EA', align: 'center' }); g.restore(); }
}
const DRAW = { hook, s1: step1, s2: step2, s3: step3, pay: payoff, brand, end };

// —— événements (son) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id });
for (const [n, a] of SC.slice(1)) ev(a, 'iris', { scene: n });
[10, 14.55, 19.75].forEach(t => ev(t, 'stamp'));
ev(4.05, 'pop'); ev(7.2, 'stamp'); ev(8.45, 'pop');
ev(10.3, 'pop'); ev(11.0, 'click'); ev(11.65, 'pop'); ev(12.2, 'pop'); ev(12.5, 'pop'); ev(13.4, 'ding');
ev(14.85, 'pop'); ev(16.1, 'pop'); ev(16.75, 'click'); ev(17.6, 'click'); ev(18.6, 'stamp');
ev(20.05, 'pop'); ev(20.7, 'ding'); ev(21.3, 'pop'); ev(22.1, 'pop'); ev(23.25, 'ding');
ev(25.8, 'big'); ev(26.4, 'click'); ev(27.35, 'drop'); ev(28.4, 'click'); ev(29.85, 'stamp');
ev(30.95, 'pop'); ev(32.15, 'pop'); ev(32.55, 'count', { d: 1.0 }); ev(33.7, 'ding');
ev(36.85, 'end'); ev(37.15, 'pop'); ev(39.75, 'pop'); ev(40.75, 'pop'); ev(41.65, 'stamp'); ev(42.9, 'pop'); ev(43.6, 'pop');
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
