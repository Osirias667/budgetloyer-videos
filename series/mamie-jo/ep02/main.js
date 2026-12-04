// Les conseils de Mamie Jo · ép. 2 « Chasser les abonnements fantômes » — Mid-century Cartoon, BudgetLoyer reel (1080×1920, 24 fps)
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
  { id: 'm0', t: .3, subs: [[0, 3.6, 'Un abonnement fantôme, ça te suit pendant des années.'], [3.6, 5.12, 'Sauf si tu écoutes Mamie.']] },
  { id: 'm1', t: 6.1, subs: [[0, 2.65, 'Un. Tu sors tes trois derniers relevés.'], [2.65, 5.12, 'Tout ce qui revient chaque mois, tu le surlignes.']] },
  { id: 'm2', t: 11.9, subs: [[0, 4.7, 'Deux. Sur le site, cherche le bouton « résilier votre contrat ».'], [4.7, 7.85, 'Il doit être bien visible, et sans créer de compte.']] },
  { id: 'm3', t: 20.4, subs: [[0, 2.45, 'Trois. Il se renouvelle tout seul ?'], [2.45, 6.3, 'Ils doivent te prévenir entre 1 et 3 mois avant la date limite.'], [6.3, 9.65, 'Sinon, tu résilies tout de suite, gratuitement, en recommandé.']] },
  { id: 'm4', t: 30.7, subs: [[0, 2.6, 'Le chiffre à retenir : 3 clics.'], [2.6, 6.15, 'Le bouton, le récapitulatif, la notification.'], [6.15, 7.67, 'Et ils doivent te confirmer.']] },
  { id: 'm5', t: 39.0, subs: [[0, 3.85, 'Et l’argent récupéré, tu le suis sur BudgetLoyer.'], [3.85, 6.47, 'De mon temps, on se désabonnait avec un timbre.']] },
  { id: 'm6', t: 46.1, subs: [[0, 2.94, 'Alors, ton fantôme à toi, il te coûtait combien ?']] },
];
const SC = [ // scene boundaries
  ['hook', 0, 5.8], ['s1', 5.8, 11.6], ['s2', 11.6, 20.1], ['s3', 20.1, 30.4], ['pay', 30.4, 38.7], ['brand', 38.7, 45.8], ['end', 45.8, 50.2]];
export const DUR = 50.2;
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
  } else if (kind === 'letter') {
    g.save(); g.translate(x - 6, y - 24); g.rotate(.18);
    shape(g, rect(-62, -40, 124, 82), { fill: '#FBF6EA', line: 3.5, seed: 325 });
    ink(g, [[-62, -40], [0, 6], [62, -40]], 3, { seed: 326 });
    shape(g, rect(28, -32, 26, 30), { fill: C.cardigan, line: 2.5, seed: 327 });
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
  return { x: 280, y: 1300, s: 1.2, blink: blinkAt(tq, [1.9, 4.6, 8.9, 14.4, 18.6, 23.1, 27.8, 33.1, 37.1, 41.7, 44.6, 48.2]), look: [6, 0], mouth: talk(t), ...o };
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
  text(g, 'LES CONSEILS DE MAMIE JO · ÉP. 2', 540, 193, { font: '600 36px Jost', fill: C.paper, align: 'center', track: 3 });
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

function ghost(x, y, s, t, seed = 0, label = '€') {
  const tq = twos(t), bob = Math.sin(tq * 3 + seed) * 10;
  g.save(); g.translate(x, y + bob); g.scale(s, s);
  const P = [[-60, 40], [-60, -30], [-40, -70], [0, -84], [40, -70], [60, -30], [60, 40], [40, 26], [20, 44], [0, 26], [-20, 44], [-40, 26]];
  shape(g, spline(P, true, 6), { fill: '#FBF6EA', line: 4, seed: 400 + seed, alpha: .95 });
  shape(g, ellipse(-20, -30, 8, 11, 12), { fill: C.ink, line: 0, seed: 410 + seed, grain: 0 });
  shape(g, ellipse(20, -30, 8, 11, 12), { fill: C.ink, line: 0, seed: 412 + seed, grain: 0 });
  text(g, label, 0, 18, { font: '44px Slab', fill: C.cardigan, align: 'center' });
  g.restore();
}
function hook(t) {
  ground(C.hook, t, 1);
  rays(g, 700, 900, 30, 900, '#FBF6EA', { rot: twos(t) * .05, alpha: .35 });
  text(g, 'Les conseils de', 540, 300, { font: '700 64px Oleo', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'Mamie Jo', 540, 420, { font: '700 130px Oleo', fill: C.cardigan, align: 'center', plate: C.ink });
  shape(g, rrect(110, 470, 860, 190, 20), { fill: C.paper, line: 4, seed: 270 });
  text(g, 'Chasser les', 540, 545, { font: '60px Slab', fill: C.ink, align: 'center', plate: C.mustardL, maxW: 800 });
  text(g, 'abonnements fantômes', 540, 625, { font: '60px Slab', fill: C.ink, align: 'center', plate: C.mustardL, maxW: 800 });
  g.save(); g.translate(910, 300); g.rotate(.12);
  star(g, 0, 0, 92, { n: 14, inner: .8, fill: C.brand, line: 3.5 });
  text(g, 'ÉP.', 0, -14, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, '2', 0, 46, { font: '64px Slab', fill: C.paper, align: 'center', plate: C.ink });
  g.restore();
  [['1', 'Relevés'], ['2', 'Bouton'], ['3', 'Rappel']].forEach(([n, s], i) => {
    const x = 560 + i * 170, y = 840 + (i % 2) * 70, bob = Math.sin(twos(t) * 4 + i) * 6;
    shape(g, ellipse(x, y + bob, 70, 70, 36), { fill: C.paper, line: 4, seed: 280 + i });
    text(g, n, x, y + bob + 4, { font: '64px Slab', fill: C.cardigan, align: 'center', base: 'middle', plate: C.ink });
    text(g, s, x, y + bob + 112, { font: '600 34px Jost', fill: C.ink, align: 'center' });
  });
  ghost(905, 1080 - 10, .8, t, 1);
  tag('Envoie ça à ton pote qui paie encore sa salle de sport', 700, 1190, t, -1, { px: 31, maxW: 560, fill: C.paper, seed: 290 });
  const tq = twos(t), wave = Math.sin(tq * 6) * .25;
  mamie(M(t, { y: 1330, s: 1.02, armF: { a1: -.75, a2: -1.35 + wave }, handF: 'point', look: [8, -4], face: t > 3.9 ? 'sly' : 'neutral' }));
}
function step1(t) {
  const t0 = 5.8, tq = twos(t), hl = [6.1 + 2.9, 6.1 + 3.4, 6.1 + 3.9];
  ground(C.s1, t, 2); seriesPill(); stepHeader(1, 'Tes 3 derniers relevés', t, t0, C.s1);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], armB: REST.B }));
  callout(730, 860, 270, t, t0 + .5, [470, 860], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s1, .7));
    shape(g, rect(-190, -230, 380, 470), { fill: '#FBF6EA', line: 4.5, seed: 302 });
    text(g, 'RELEVÉ DE COMPTE', 0, -186, { font: '600 26px Jost', fill: C.ink, align: 'center', track: 2 });
    const rows = ['Loyer', 'Courses', 'Streaming', 'Carburant', 'Salle de sport', 'Resto', 'Appli photo'];
    const rec = { 2: 0, 4: 1, 6: 2 };
    rows.forEach((r, k) => {
      const y = -130 + k * 54;
      const i = rec[k];
      if (i !== undefined && t > hl[i]) { const w = eo(seg(t, hl[i], hl[i] + .3)); plane(g, rect(-170, y - 24, 340 * w, 40), C.mustardL); }
      text(g, r, -160, y + 6, { font: '500 28px Jost', fill: C.ink });
      ink(g, [[60, y], [160, y]], 3, { seed: 330 + k, color: '#B9A882', taper: false });
    });
  });
  if (t > hl[2] + .3) ghost(930, 560, .7, t, 2, '?');
  tag('Tout ce qui revient chaque mois', 740, 1235, t, 6.1 + 2.8, { px: 36, maxW: 600 });
}
function step2(t) {
  const t0 = 11.6, tq = twos(t), press = 11.9 + 3.5;
  ground(C.s2, t, 3); seriesPill(); stepHeader(2, 'Le bouton « Résilier »', t, t0, C.s2);
  const pointing = t > press - .4;
  mamie(M(t, { armF: pointing ? { a1: -.2, a2: -.45 } : { a1: .15, a2: -1.15 }, handF: pointing ? 'point' : 'grip', propF: pointing ? null : 'phone', look: [10, -2] }));
  callout(730, 860, 270, t, t0 + .45, [480, 840], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s2, .75));
    shape(g, rrect(-210, -200, 420, 380, 18), { fill: '#FBF6EA', line: 4.5, seed: 340 });
    shape(g, rect(-210, -200, 420, 56), { fill: C.ink, line: 0, seed: 341 });
    [-180, -156, -132].forEach((x, i) => shape(g, ellipse(x, -172, 8, 8, 10), { fill: [C.cardigan, C.mustard, C.s2][i], line: 0, seed: 342 + i, grain: 0 }));
    text(g, 'Mon abonnement', 0, -90, { font: '600 34px Jost', fill: C.ink, align: 'center' });
    for (let k = 0; k < 2; k++) ink(g, [[-150, -40 + k * 34], [150, -40 + k * 34]], 2.5, { seed: 345 + k, color: '#D4C29F', taper: false });
    const pulse = 1 + .05 * Math.sin(tq * 8) * (t < press ? 1 : 0), dn = t > press && t < press + .2 ? .94 : 1;
    g.save(); g.translate(0, 80); g.scale(pulse * dn, pulse * dn);
    shape(g, rrect(-170, -42, 340, 84, 42), { fill: C.cardigan, line: 4, seed: 348 });
    text(g, 'Résilier votre contrat', 0, 12, { font: '600 32px Jost', fill: '#FBF6EA', align: 'center' });
    g.restore();
    if (t > press) star(g, 150, 30, 46 * back(seg(tq, press, press + .2)), { n: 10, inner: .45, fill: C.mustardL, line: 3 });
  });
  tag('Bien visible · sans créer de compte', 740, 1235, t, 11.9 + 4.7, { px: 34, maxW: 620 });
  if (t > 11.9 + 1.2) {
    const u = back(seg(tq, 13.1, 13.4), 1.9);
    g.save(); g.translate(880, 560); g.rotate(.06); g.scale(u, u);
    shape(g, rrect(-170, -64, 340, 128, 16), { fill: C.paper, line: 3.5, seed: 349 });
    text(g, 'loi du 16 août 2022', 0, -6, { font: '600 30px Jost', fill: C.ink, align: 'center' });
    text(g, 'service-public.fr', 0, 34, { font: '500 24px Jost', fill: C.ink, align: 'center' });
    g.restore();
  }
}
function step3(t) {
  const t0 = 20.1, tq = twos(t), br = 20.4 + 2.5, stamp = 20.4 + 6.4;
  ground(C.s3, t, 4); seriesPill(); stepHeader(3, 'Le rappel obligatoire', t, t0, C.s3);
  const late = t > stamp - .3;
  mamie(M(t, { armF: late ? { a1: .1, a2: -1.1 } : { a1: 1.0, a2: 2.4 }, handF: 'grip', propF: late ? 'letter' : null, armB: { a1: 1.9, a2: .9 }, handB: 'grip', look: [10, -3] }));
  callout(730, 860, 270, t, t0 + .45, [470, 830], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s3, .7));
    shape(g, rrect(-200, -210, 400, 320, 16), { fill: '#FBF6EA', line: 4.5, seed: 350 });
    shape(g, rect(-200, -210, 400, 70), { fill: C.cardigan, line: 4, seed: 351 });
    text(g, 'CALENDRIER', 0, -164, { font: '600 28px Jost', fill: C.paper, align: 'center', track: 3 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) shape(g, rect(-180 + c * 60, -120 + r * 70, 48, 52), { fill: '#F1E6CF', line: 2, seed: 352 + r * 6 + c, grain: 0 });
    // date limite (dernière case), entourée
    shape(g, rect(120, 20, 48, 52), { fill: C.mustardL, line: 2.5, seed: 380 });
    if (t > 20.4 + 1.0) ink(g, ellipse(144, 46, 44 * eo(seg(t, 21.4, 21.8)) + 1, 40, 28), 5, { closed: true, seed: 381, color: C.cardigan });
    if (t > br) {
      const k = eo(seg(t, br, br + .6));
      ink(g, [[-150, 140], [-150 + 260 * k, 140]], 5, { seed: 382, color: C.brandD, taper: false });
      text(g, '1 à 3 mois avant', -20, 190, { font: '600 30px Jost', fill: C.brandD, align: 'center', alpha: k });
    }
    if (t > stamp) {
      const s = back(seg(tq, stamp, stamp + .18), 2.2);
      g.save(); g.translate(0, -10); g.rotate(-.18); g.scale(1.6 - .6 * s, 1.6 - .6 * s); g.globalAlpha = clamp(s * 1.2);
      ink(g, rrect(-180, -40, 360, 80, 10), 6, { closed: true, color: C.cardigan, seed: 383, breaks: .2 });
      text(g, 'RECOMMANDÉ', 0, 16, { font: '46px Slab', fill: C.cardigan, align: 'center' });
      g.restore();
    }
  });
  tag('Contrat qui se renouvelle tout seul', 740, 1235, t, 20.4 + .9, { px: 34, maxW: 620 });
  if (t > stamp + .4) {
    const u = back(seg(tq, stamp + .4, stamp + .7), 1.9);
    g.save(); g.translate(860, 560); g.rotate(-.06); g.scale(u, u);
    shape(g, rrect(-190, -70, 380, 140, 16), { fill: C.paper, line: 3.5, seed: 384 });
    text(g, 'pas prévenu ? résiliation', 0, -12, { font: '600 28px Jost', fill: C.cardigan, align: 'center' });
    text(g, 'immédiate et gratuite · justice.fr', 0, 28, { font: '500 24px Jost', fill: C.ink, align: 'center' });
    g.restore();
  }
}
function payoff(t) {
  const tq = twos(t), t0 = 30.4, big = 30.7 + 1.6, c1 = 30.7 + 2.8, c2 = 30.7 + 3.6, c3 = 30.7 + 5.0;
  ground(C.pay, t, 5); seriesPill();
  rays(g, 640, 760, 30, 1100, '#FBF6EA', { rot: tq * .08, alpha: .3 });
  text(g, 'Le chiffre à retenir', 640, 380, { font: '700 72px Oleo', fill: C.paper, align: 'center', plate: C.ink, alpha: eo(seg(tq, t0, t0 + .3)) });
  if (t > big - .25) {
    const s = back(seg(tq, big - .25, big + .05), 2.2);
    g.save(); g.translate(660, 640); g.scale(s, s); g.rotate(-.05);
    star(g, 0, -10, 250, { n: 16, inner: .78, fill: C.mustard, line: 4 });
    text(g, '3 clics', 0, 40, { font: '130px Slab', fill: C.ink, align: 'center', plate: C.paper });
    g.restore();
  }
  [[c1, '1', 'Résilier votre contrat'], [c2, '2', 'Récapitulatif'], [c3, '3', 'Notification de la résiliation']].forEach(([tc, n, s], i) => {
    if (t < tc) return;
    const u = back(seg(tq, tc, tc + .25), 1.9), y = 940 + i * 96;
    g.save(); g.translate(660, y); g.scale(u, u);
    shape(g, rrect(-330, -40, 660, 80, 40), { fill: C.paper, line: 3.5, seed: 390 + i });
    shape(g, ellipse(-286, 0, 30, 30, 20), { fill: C.cardigan, line: 3, seed: 393 + i });
    text(g, n, -286, 13, { font: '38px Slab', fill: C.paper, align: 'center' });
    text(g, s, 20, 12, { font: '600 34px Jost', fill: C.ink, align: 'center' });
    g.restore();
  });
  if (t > c3 + .6) text(g, 'engagement et préavis restent valables · DGCCRF', 660, 1262, { font: '500 26px Jost', fill: C.paper, align: 'center', alpha: eo(seg(tq, c3 + .6, c3 + .9)) });
  const wag = Math.sin(tq * 9) * .28, wink = t > 36.9 && t < 38.3;
  mamie(M(t, { x: 210, armF: { a1: -.9, a2: -1.55 + wag }, handF: 'point', face: wink ? 'wink' : (t > big ? 'sly' : 'neutral'), look: [8, -2] }));
}
function brand(t) {
  const tq = twos(t), t0 = 38.7, timbre = 39.0 + 3.85;
  ground('#C9955D', t, 6); seriesPill();
  mamie(M(t, { armF: { a1: .15, a2: -1.15 }, handF: 'grip', propF: 'phone', armB: t > timbre ? { a1: 2.3, a2: 2.9 } : REST.B, handB: t > timbre ? 'grip' : 'open', propB: t > timbre ? 'letter' : null, look: [10, -2], face: t > timbre ? 'sly' : 'neutral' }));
  callout(730, 820, 280, t, t0 + .3, [470, 820], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.brand, .55));
    shape(g, rrect(-150, -250, 300, 500, 36), { fill: C.ink, line: 0, seed: 370, off: [0, 0] });
    shape(g, rrect(-130, -224, 260, 446, 18), { fill: '#FBF6EA', line: 0, seed: 371 });
    shape(g, rect(-130, -224, 260, 80), { fill: C.brand, line: 0, seed: 372 });
    text(g, 'BudgetLoyer', 0, -172, { font: '700 36px Jost', fill: '#FBF6EA', align: 'center' });
    text(g, 'Il te reste ce mois', 0, -80, { font: '600 28px Jost', fill: C.ink, align: 'center' });
    const amt = Math.round(268 * eo(seg(t, 41.0, 41.8)));
    text(g, amt + ' €', 0, 10, { font: '80px Slab', fill: C.brandD, align: 'center' });
    shape(g, rrect(-100, 50, 200, 22, 10), { fill: '#E6D8BC', line: 2.5, seed: 373 });
    plane(g, rrect(-100, 50, 200 * .55 * eo(seg(t, 41.0, 41.8)), 22, 10), C.mustard);
    text(g, 'montant d’exemple', 0, 130, { font: '500 22px Jost', fill: C.ink, align: 'center' });
  });
  tag('Ton budget, en plus léger.', 740, 1235, t, 40.0, { px: 38, maxW: 560, star: C.brand });
}
function end(t) {
  const tq = twos(t), t0 = 45.8;
  ground(C.end, t, 7);
  rays(g, 540, 900, 30, 1100, '#FBF6EA', { rot: tq * .05, alpha: .35 });
  const s = back(seg(tq, t0, t0 + .3), 1.8);
  g.save(); g.translate(540, 330); g.scale(s, s);
  text(g, 'Ton fantôme à toi,', 0, -40, { font: '76px Slab', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'il coûtait combien ?', 0, 56, { font: '76px Slab', fill: C.cardigan, align: 'center', plate: C.ink });
  g.restore();
  tag('Réponds en commentaire', 540, 500, t, t0 + .5, { px: 38, maxW: 600 });
  ghost(870, 760, .7, t, 3, '?');
  const wave = Math.sin(tq * 7) * .35;
  mamie(M(t, { x: 540, y: 1300, s: 1.1, armF: { a1: -.7, a2: -1.6 + wave }, handF: 'open', look: [0, -2] }));
  const b = back(seg(tq, t0 + .8, t0 + 1.1), 1.9);
  if (b > 0) { g.save(); g.translate(540, 1215); g.scale(b, b); shape(g, rrect(-260, -46, 520, 92, 46), { fill: C.brand, line: 4, seed: 380 }); text(g, 'BudgetLoyer.com', 0, 15, { font: '700 48px Jost', fill: '#FBF6EA', align: 'center' }); g.restore(); }
}
const DRAW = { hook, s1: step1, s2: step2, s3: step3, pay: payoff, brand, end };

// —— événements (son) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id });
for (const [n, a] of SC.slice(1)) ev(a, 'iris', { scene: n });
[5.85, 11.65, 20.15].forEach(t => ev(t, 'stamp'));
ev(6.3, 'pop'); ev(9.0, 'pop'); ev(9.5, 'pop'); ev(10.0, 'pop'); ev(10.4, 'ding');
ev(12.35, 'pop'); ev(13.1, 'pop'); ev(15.4, 'click'); ev(16.6, 'pop');
ev(20.85, 'pop'); ev(21.4, 'pop'); ev(22.9, 'pop'); ev(26.8, 'stamp'); ev(27.2, 'pop');
ev(32.3, 'big'); ev(33.5, 'click'); ev(34.3, 'click'); ev(35.7, 'click'); ev(36.3, 'ding');
ev(39.3, 'pop'); ev(40.0, 'pop'); ev(41.0, 'count', { d: .8 }); ev(42.85, 'pop');
ev(45.8, 'end'); ev(46.3, 'pop'); ev(46.6, 'pop');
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
