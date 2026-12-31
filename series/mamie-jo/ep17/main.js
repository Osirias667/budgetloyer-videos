// Les conseils de Mamie Jo · ép. 17 « Ta mutuelle augmente ? » — Mid-century Cartoon, BudgetLoyer reel (1080×1920, 24 fps)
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
const VO = [ // voix ElevenLabs (flow D5GL9lJ1oelRWevTjD1y, 31 déc. 2026) : Grandma Clo (Mamie), Julien (Léo)
  { id: 'l0', who: 'L', t: 0.3, subs: [[0, 1.02, "Mamie !"], [1.02, 2.75, "Ma mutuelle augmente de 8 %."], [2.75, 4.47, "Tant pis, je paie. C’est la vie !"]] },
  { id: 'm0', who: 'M', t: 5.0, subs: [[0, 0.68, "C’est la vie ?"], [0.68, 2.81, "Tu changes de forfait pour deux gigas de plus…"], [2.81, 5.1, "mais ta mutuelle, tu la gardes comme un vieux pull ?"], [5.1, 6.5, "T’es pas fidèle, mon Léo."], [6.5, 7.44, "T’es une vache à lait."]] },
  { id: 'm1', who: 'M', t: 12.6, subs: [[0, 0.77, "Écoute Mamie."]] },
  { id: 'm2', who: 'M', t: 13.8, subs: [[0, 0.32, "Un."], [0.32, 1.73, "Ton contrat a plus d’un an ?"], [1.73, 3.16, "Tu résilies quand tu veux."], [3.16, 4.91, "Sans frais, sans justificatif."]] },
  { id: 'm3', who: 'M', t: 19.2, subs: [[0, 0.54, "Deux."], [0.54, 3.13, "Ta nouvelle mutuelle peut prévenir l’ancienne pour toi."], [3.13, 4.63, "Toi, tu signes, c’est tout."]] },
  { id: 'm4', who: 'M', t: 24.2, subs: [[0, 0.49, "Trois."], [0.49, 2.45, "La résiliation prend effet un mois"], [2.45, 4.27, "après réception de ta demande."], [4.27, 5.43, "Alors compare avant,"], [5.43, 6.79, "pour pas rester sans mutuelle."]] },
  { id: 'm5', who: 'M', t: 31.45, subs: [[0, 1.9, "Le chiffre à retenir : un an."], [1.9, 3.5, "Après, tu pars quand tu veux."]] },
  { id: 'm6', who: 'M', t: 35.2, subs: [[0, 2.65, "Et ta mutuelle, tu la ranges dans ton repère Santé,"], [2.65, 3.58, "sur BudgetLoyer."]] },
  { id: 'm7', who: 'M', t: 39.0, subs: [[0, 3.43, "De mon temps, la mutuelle, c’était la soupe de légumes."], [3.43, 5.89, "Alors, ta mutuelle… elle augmente de combien ?"]] },
];
const SC = [ // scene boundaries
  ['hook', 0, 13.6], ['s1', 13.6, 19.0], ['s2', 19.0, 24.0], ['s3', 24.0, 31.3], ['pay', 31.3, 35.1], ['brand', 35.1, 38.9], ['end', 38.9, 45.6]];
export const DUR = 45.6;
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
  return { x: 280, y: 1300, s: 1.2, blink: blinkAt(tq, [1.9, 4.4, 8.1, 12.9, 16.6, 20.6, 24.9, 28.6, 33.1, 36.5, 39.6, 42.6, 45.2]), look: [6, 0], mouth: talk(t), ...o };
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
  text(g, 'LES CONSEILS DE MAMIE JO · ÉP. 17', 540, 193, { font: '600 36px Jost', fill: C.paper, align: 'center', track: 3 });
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
  shape(g, rrect(-w / 2, -46, w, 92, 10), { fill: C.paper, line: 0, seed: 429 });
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
  if (P['prop' + which] === 'foie') { g.save(); g.translate(ha[0] + 6, ha[1] - 40); g.rotate(.08); foie(0, 0, .5); g.restore(); }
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
function shopFront(x, y, s, label = 'VENDEUR') {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rect(-180, -60, 360, 220), { fill: '#FBF6EA', line: 4.5, seed: 820 });
  for (let k = 0; k < 6; k++) shape(g, [[-200 + k * 67, -130], [-133 + k * 67, -130], [-133 + k * 67, -50], [-166 + k * 67, -30], [-200 + k * 67, -50]], { fill: k % 2 ? C.paper : C.cardigan, line: 3, seed: 821 + k });
  shape(g, rrect(-150, -196, 300, 62, 10), { fill: C.ink, line: 0, seed: 828, off: [0, 0] });
  text(g, label, 0, -150, { font: '40px Slab', fill: C.paper, align: 'center', track: 3 });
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
// —— ép. 11 : accessoires ——
// bocal de foie gras (couvercle à clip, étiquette)
function foie(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  shape(g, rrect(-86, -70, 172, 160, 26), { fill: '#EFD9B8', line: 4.5, seed: 1000, shade: [{ pts: [[40, -70], [86, -70], [86, 90], [40, 90]], color: '#C79E6C', alpha: .5 }] });
  shape(g, rrect(-92, -104, 184, 40, 12), { fill: C.mustard, line: 4.5, seed: 1001 });
  ink(g, [[-92, -84], [-108, -40], [-86, -20]], 5, { seed: 1002, taper: false });
  shape(g, rrect(-66, -34, 132, 84, 8), { fill: C.paper, line: 3, seed: 1003 });
  text(g, 'FOIE', 0, 2, { font: '32px Slab', fill: C.cardigan, align: 'center' }); text(g, 'GRAS', 0, 36, { font: '32px Slab', fill: C.cardigan, align: 'center' });
  g.restore();
}
// étiquette de rayon
function shelfTag(x, y, s, price, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  shape(g, rrect(-150, -78, 300, 156, 14), { fill: o.fill || C.mustardL, line: 4.5, seed: 1010 });
  text(g, o.label || 'FOIE GRAS', 0, -36, { font: '600 28px Jost', fill: C.ink, align: 'center', track: 2 });
  text(g, price, 0, 48, { font: '76px Slab', fill: o.col || C.ink, align: 'center', plate: C.paper });
  g.restore();
}
// trottinette violette
function scooter(x, y, s, t) {
  const hop = Math.abs(Math.sin(twos(t) * 9)) * -10;
  g.save(); g.translate(x, y + hop); g.scale(s, s); g.rotate(-.06);
  shape(g, rrect(-120, 60, 220, 26, 12), { fill: '#8E5BB5', line: 4.5, seed: 1020 });
  ink(g, [[92, 70], [64, -150]], 20, { seed: 1021, taper: false }); ink(g, [[92, 70], [64, -150]], 11, { seed: 1022, taper: false, color: '#B98AD8' });
  ink(g, [[14, -146], [114, -158]], 18, { seed: 1023, taper: false });
  [-104, 100].forEach((wx, i) => { shape(g, ellipse(wx, 104, 34, 34, 24), { fill: C.ink, line: 0, seed: 1024 + i, off: [0, 0] }); shape(g, ellipse(wx, 104, 15, 15, 16), { fill: '#B98AD8', line: 2.5, seed: 1026 + i }); });
  g.restore();
}
// la poire (avec les cheveux de Léo)
function pear(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(twos(t) * 5) * .05);
  shape(g, spline([[0, -120], [44, -96], [56, -30], [104, 40], [92, 118], [0, 146], [-92, 118], [-104, 40], [-56, -30], [-44, -96]], true, 8), { fill: '#C9CF5A', line: 5, seed: 1030, shade: [{ pts: [[40, -130], [120, -130], [120, 150], [50, 150]], color: '#98A036', alpha: .5 }] });
  shape(g, spline([[-50, -84], [-54, -118], [-30, -142], [-8, -152], [10, -142], [30, -154], [46, -134], [54, -100], [34, -108], [8, -114], [-16, -106], [-34, -104]], true, 5), { fill: L.hair, line: 4, seed: 1031 });
  [-26, 26].forEach((ex, i) => { shape(g, ellipse(ex, 12, 8, 11, 14), { fill: C.ink, line: 0, seed: 1032 + i, off: [0, 0], grain: 0 }); ink(g, [[ex - 14, -14 + (i ? -6 : 6) * -1], [ex + 14, -14 + (i ? 6 : -6) * -1]], 4, { seed: 1034 + i }); });
  ink(g, spline([[-26, 62], [0, 46], [26, 62]], false, 5), 5, { seed: 1036, taper: false });
  g.restore();
}
// caisse enregistreuse
function till(x, y, s, l, col) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-150, 10, 300, 120, 14), { fill: C.brand, line: 4.5, seed: 1040 });
  for (let k = 0; k < 8; k++) shape(g, rrect(-118 + (k % 4) * 62, 34 + Math.floor(k / 4) * 42, 46, 28, 6), { fill: C.paper, line: 2.5, seed: 1041 + k });
  shape(g, rrect(-170, -124, 340, 120, 14), { fill: C.ink, line: 0, seed: 1050, off: [0, 0] });
  text(g, 'À PAYER', 0, -88, { font: '600 26px Jost', fill: C.paper, align: 'center', track: 3 });
  text(g, l, 0, -26, { font: '62px Slab', fill: col, align: 'center' });
  g.restore();
}
// téléphone qui photographie (cadre de visée, flash)
function snap(x, y, s, t, t0, draw) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-200, -165, 400, 330, 34), { fill: C.ink, line: 0, seed: 1060, off: [0, 0] });
  shape(g, rrect(-178, -143, 356, 286, 16), { fill: C.paper, line: 0, seed: 1061 });
  draw();
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b], i) => ink(g, [[a * 160, b * 92], [a * 160, b * 126], [a * 124, b * 126]], 6, { seed: 1062 + i, color: C.cardigan, taper: false }));
  const f = seg(t, t0, t0 + .28); if (f > 0 && f < 1) { g.save(); g.globalAlpha = 1 - f; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-178, -143, 356, 286, 16); g.fill(); g.restore(); }
  g.restore();
}
function pasta(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, ellipse(0, 40, 130, 50, 40), { fill: '#FBF6EA', line: 4.5, seed: 1070 });
  for (let k = 0; k < 7; k++) ink(g, spline([[-90 + k * 8, 30], [-40 + k * 14, -30 - (k % 3) * 14], [10 + k * 8, 10 + (k % 2) * 16], [80 - k * 4, 30 - k * 3]], false, 8), 9, { seed: 1071 + k, color: k % 2 ? '#E8B43A' : '#F3D37F', taper: false });
  shape(g, ellipse(6, -12, 34, 20, 20), { fill: C.cardigan, line: 3.5, seed: 1080 });
  g.restore();
}
// —— ép. 12 : accessoires ——
// page d'éphéméride (jour + mois), o.badge : pastille « × 2 » qui tamponne
function calPage(x, y, s, day, month, col, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -.04); g.scale(s, s);
  shape(g, rrect(-150, -170, 300, 330, 18), { fill: '#FBF6EA', line: 4.5, seed: 1200, shade: [{ pts: [[90, -170], [150, -170], [150, 160], [90, 160]], color: '#E3D6BC', alpha: .6 }] });
  shape(g, rrect(-150, -170, 300, 86, 18), { fill: col, line: 4, seed: 1201 });
  [-80, 80].forEach((rx, i) => shape(g, rrect(rx - 10, -196, 20, 50, 8), { fill: C.ink, line: 0, seed: 1202 + i, off: [0, 0] }));
  text(g, month, 0, -112, { font: '600 40px Jost', fill: C.paper, align: 'center', track: 4 });
  text(g, day, 0, 70, { font: `${day.length > 2 ? 120 : 170}px Slab`, fill: C.ink, align: 'center', plate: C.paper });
  g.restore();
}
// télé à écran plat avec son prix
function tele(x, y, s, price) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.03);
  shape(g, rrect(-210, -140, 420, 250, 16), { fill: C.ink, line: 0, seed: 1210, off: [0, 0] });
  shape(g, rrect(-192, -122, 384, 214, 8), { fill: C.s1, line: 0, seed: 1211, shade: [{ pts: [[-192, -122], [-40, -122], [-120, 92], [-192, 92]], color: tint(C.s1, .45), alpha: .7 }] });
  shape(g, rect(-16, 110, 32, 40), { fill: C.ink, line: 0, seed: 1212, off: [0, 0] }); shape(g, rrect(-90, 146, 180, 18, 9), { fill: C.ink, line: 0, seed: 1213, off: [0, 0] });
  if (price) { g.save(); g.translate(150, -150); g.rotate(.18); shape(g, rrect(-92, -36, 184, 72, 12), { fill: C.mustard, line: 4, seed: 1214 }); text(g, price, 0, 18, { font: '46px Slab', fill: C.ink, align: 'center' }); g.restore(); }
  g.restore();
}
// livret « convention collective »
function convention(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.06);
  shape(g, rrect(-150, -200, 300, 400, 14), { fill: C.dress, line: 4.5, seed: 1220, shade: [{ pts: [[90, -200], [150, -200], [150, 200], [90, 200]], color: C.dressD, alpha: .6 }] });
  shape(g, rect(-118, -150, 236, 120), { fill: C.paper, line: 3.5, seed: 1221 });
  text(g, 'CONVENTION', 0, -100, { font: '600 34px Jost', fill: C.ink, align: 'center', track: 2 });
  text(g, 'COLLECTIVE', 0, -54, { font: '600 34px Jost', fill: C.ink, align: 'center', track: 2 });
  for (let k = 0; k < 5; k++) ink(g, [[-100, 10 + k * 30], [100 - (k % 2) * 40, 10 + k * 30]], 4, { seed: 1222 + k, color: tint(C.dress, .5), taper: false });
  shape(g, ellipse(70, 150, 34, 34, 20), { fill: C.mustard, line: 3, seed: 1230 }); text(g, '§', 70, 166, { font: '44px Slab', fill: C.ink, align: 'center' });
  g.restore();
}
// bulletin de paie
function payslip(x, y, s, t, same) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.04);
  shape(g, rect(-170, -210, 340, 420), { fill: '#FBF6EA', line: 4.5, seed: 1240 });
  shape(g, rect(-170, -210, 340, 70), { fill: C.s3, line: 4, seed: 1241 });
  text(g, 'BULLETIN DE PAIE', 0, -164, { font: '600 28px Jost', fill: C.ink, align: 'center', track: 2 });
  [['Décembre', ''], ['25 déc. (férié)', 'payé'], ['Retenue', '0 €']].forEach(([a, b], i) => { text(g, a, -140, -90 + i * 62, { font: '500 28px Jost', fill: C.ink, align: 'left' }); text(g, b, 140, -90 + i * 62, { font: '600 28px Jost', fill: i ? C.brandD : C.ink, align: 'right' }); });
  ink(g, [[-140, 100], [140, 100]], 4, { seed: 1245, taper: false });
  text(g, 'NET', -140, 160, { font: '600 34px Jost', fill: C.ink, align: 'left' });
  text(g, same ? 'inchangé' : '…', 140, 160, { font: '30px Slab', fill: same ? C.brandD : C.ink, align: 'right' });
  g.restore();
}
// —— scènes ——
// —— ép. 13 : accessoires ——
// chaussette tricotée main (rayures, talon)
function sock(x, y, s, col, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot ?? .1); g.scale(s, s);
  const P = [[-50, -170], [50, -170], [50, 40], [120, 70], [130, 130], [80, 160], [-40, 150], [-60, 100], [-50, 40]];
  shape(g, spline(P, true, 6), { fill: col, line: 4.5, seed: 1300, shade: [{ pts: [[20, -170], [50, -170], [50, 40], [20, 40]], color: shade(col, .2), alpha: .5 }] });
  shape(g, rect(-54, -170, 108, 40), { fill: C.paper, line: 3.5, seed: 1301 });
  [-80, -20].forEach((yy, i) => shape(g, rect(-52, yy, 104, 22), { fill: C.paper, line: 0, seed: 1302 + i, alpha: .9 }));
  shape(g, ellipse(95, 125, 30, 26, 16), { fill: C.mustard, line: 3, seed: 1305 });
  g.restore();
}
// annonce en ligne sur un ordinateur portable
function laptop(x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.03);
  shape(g, rrect(-230, -170, 460, 290, 18), { fill: C.ink, line: 0, seed: 1310, off: [0, 0] });
  shape(g, rrect(-210, -150, 420, 250, 8), { fill: '#FBF6EA', line: 0, seed: 1311 });
  shape(g, [[-280, 130], [280, 130], [250, 160], [-250, 160]], { fill: '#8C8378', line: 4, seed: 1312 });
  shape(g, rect(-210, -150, 420, 48), { fill: C.s1, line: 0, seed: 1313 });
  text(g, 'À VENDRE', 0, -116, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 4 });
  sock(-110, 10, .42, C.cardigan, { rot: .2 });
  text(g, o.title || 'Chaussettes', 70, -30, { font: '600 32px Jost', fill: C.ink, align: 'center' });
  text(g, o.sub || '« faites main »', 70, 10, { font: '500 26px Jost', fill: C.ink, align: 'center' });
  shape(g, rrect(10, 34, 130, 52, 10), { fill: C.mustard, line: 3, seed: 1314 }); text(g, o.price || '5 €', 75, 72, { font: '38px Slab', fill: C.ink, align: 'center' });
  g.restore();
}
// compteur de ventes de l'année (cases qui se cochent)
function saleCounter(x, y, s, n) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-230, -190, 460, 380, 22), { fill: '#FBF6EA', line: 4.5, seed: 1320 });
  text(g, 'VENTES DE L’ANNÉE', 0, -142, { font: '600 28px Jost', fill: C.ink, align: 'center', track: 3 });
  for (let k = 0; k < 30; k++) { const cx = -180 + (k % 6) * 72, cy = -100 + Math.floor(k / 6) * 46; shape(g, rrect(cx - 22, cy - 18, 44, 36, 6), { fill: k < n ? C.brand : tint(C.s2, .6), line: 2.5, seed: 1321 + k }); }
  text(g, `${n} / 30`, 0, 170, { font: '54px Slab', fill: n >= 30 ? C.cardigan : C.ink, align: 'center' });
  g.restore();
}
// lettre « IMPÔTS » (la plateforme prévient)
function taxLetter(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.06);
  shape(g, rect(-190, -120, 380, 240), { fill: '#FBF6EA', line: 4.5, seed: 1360 });
  shape(g, [[-190, -120], [0, 20], [190, -120]], { fill: '#EFE4CC', line: 4, seed: 1361 });
  shape(g, rrect(-130, 40, 260, 62, 10), { fill: C.dress, line: 3.5, seed: 1362 });
  text(g, 'IMPÔTS', 0, 82, { font: '600 34px Jost', fill: C.paper, align: 'center', track: 5 });
  g.restore();
}
// carton de revendeur : plein de boîtes neuves étiquetées
function resaleBox(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (let k = 0; k < 5; k++) { const bx = -150 + (k % 3) * 110, by = -150 - Math.floor(k / 3) * 90; shape(g, rect(bx - 48, by - 40, 96, 80), { fill: k % 2 ? C.s3 : C.s1, line: 3.5, seed: 1340 + k }); shape(g, rrect(bx - 30, by - 14, 60, 28, 6), { fill: C.mustard, line: 2.5, seed: 1346 + k }); text(g, '+', bx, by + 10, { font: '26px Slab', fill: C.ink, align: 'center' }); }
  shape(g, [[-220, -110], [220, -110], [200, 120], [-200, 120]], { fill: '#C9955D', line: 4.5, seed: 1352 });
  text(g, 'ACHETÉ POUR REVENDRE', 0, 20, { font: '600 28px Jost', fill: C.ink, align: 'center', track: 2 });
  g.restore();
}
// —— scènes ——
// —— accessoires de l'ép. 14 ——
// le pull de Noël qui gratte (motif générique : zigzags, flocons, étoile), étiquette « taille XXL »
function uglySweater(x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const body = [[-120, -110], [-60, -130], [-30, -112], [30, -112], [60, -130], [120, -110], [200, -10], [160, 30], [110, -20], [110, 130], [-110, 130], [-110, -20], [-160, 30], [-200, -10]];
  shape(g, body, { fill: '#3E7A4A', line: 5, seed: 1100, shade: [{ pts: [[50, -130], [210, -130], [210, 140], [60, 140]], color: '#2C5A36', alpha: .5 }] });
  shape(g, spline([[-30, -112], [0, -92], [30, -112]], false, 5), { fill: 'none', line: 4, seed: 1101 });
  for (const yy of [-50, 90]) { const pts = []; for (let k = 0; k <= 10; k++) pts.push([-108 + k * 21.6, yy + (k % 2 ? -12 : 12)]); ink(g, pts, 7, { seed: 1102 + yy, color: '#D9443A', taper: false }); }
  for (const [fx, fy] of [[-60, 20], [0, 20], [60, 20]]) star(g, fx, fy, 18, { n: 6, inner: .45, fill: '#FBF6EA', line: 2.5, rot: (t || 0) * .5 });
  star(g, 0, 20, 26, { n: 5, inner: .5, fill: C.mustard, line: 3 });
  if (o.tag !== false) { g.save(); g.translate(130, 100); g.rotate(.25); shape(g, rrect(-48, -22, 96, 44, 8), { fill: C.paper, line: 3, seed: 1110 }); text(g, 'XXL', 0, 11, { font: '30px Slab', fill: C.cardigan, align: 'center' }); g.restore(); }
  g.restore();
}
// la lettre au vendeur (la rétractation se déclare par écrit)
function letter(x, y, s, l2 = 'je me rétracte.') {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(.05);
  shape(g, rect(-150, -190, 300, 380), { fill: '#FBF6EA', line: 4, seed: 1130 });
  text(g, 'Madame, Monsieur,', -120, -128, { font: '600 26px Jost', fill: C.ink });
  text(g, l2, -120, -84, { font: '600 26px Jost', fill: C.cardigan });
  for (let k = 0; k < 5; k++) ink(g, [[-120, -30 + k * 38], [120 - (k % 3) * 40, -30 + k * 38]], 3, { seed: 1131 + k, color: '#B9A882', taper: false });
  ink(g, spline([[30, 150], [60, 130], [80, 158], [110, 136]], false, 5), 4, { seed: 1137, color: C.ink });
  g.restore();
}
// le ticket de caisse
function receipt(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.06);
  const zz = []; for (let k = 0; k <= 8; k++) zz.push([-90 + k * 22.5, 150 + (k % 2 ? 12 : 0)]);
  shape(g, [[-90, -150], [90, -150], ...zz.reverse()], { fill: '#FBF6EA', line: 4, seed: 1120 });
  text(g, 'TICKET', 0, -104, { font: '34px Slab', fill: C.ink, align: 'center', track: 2 });
  for (let k = 0; k < 4; k++) ink(g, [[-64, -56 + k * 34], [64 - (k % 2) * 30, -56 + k * 34]], 3, { seed: 1121 + k, color: '#B9A882', taper: false });
  text(g, 'TOTAL', -40, 110, { font: '600 26px Jost', fill: C.ink, align: 'center' }); text(g, '39 €', 44, 110, { font: '28px Slab', fill: C.cardigan, align: 'center' });
  g.restore();
}
// liste de soldes de Léo (montants d'exemple)
function soldesList(x, y, s, k = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.05);
  shape(g, rrect(-170, -200, 340, 400, 14), { fill: '#FBF6EA', line: 4.5, seed: 1300 });
  shape(g, rrect(-170, -200, 340, 70, 14), { fill: C.s1, line: 4, seed: 1301 });
  text(g, 'MA LISTE SOLDES', 0, -152, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 2 });
  [['Baskets', '120 €'], ['Manteau', '150 €'], ['Console', '130 €']].forEach(([a, b], i) => { if (k * 3 < i + .3) return;
    text(g, a, -140, -70 + i * 66, { font: '600 34px Jost', fill: C.ink });
    text(g, b, 140, -70 + i * 66, { font: '34px Slab', fill: C.ink, align: 'right' }); });
  ink(g, [[-140, 120], [140, 120]], 4, { seed: 1302, taper: false });
  if (k >= 1) text(g, 'TOTAL : 400 €', 0, 172, { font: '36px Slab', fill: C.cardigan, align: 'center' });
  g.restore();
}
// contrat de salle de sport (montants absents ; 12 mois)
function gymContract(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot ?? -.05);
  shape(g, rrect(-170, -210, 340, 420, 12), { fill: '#FBF6EA', line: 4.5, seed: 1400 });
  shape(g, rrect(-170, -210, 340, 74, 12), { fill: C.s2, line: 4, seed: 1401 });
  text(g, 'CONTRAT · SALLE', 0, -160, { font: '600 32px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, '12 MOIS', 0, -84, { font: '54px Slab', fill: C.cardigan, align: 'center' });
  if (o.motifs) {
    text(g, 'Motifs de résiliation :', -140, -22, { font: '600 26px Jost', fill: C.ink });
    [['déménagement', o.k1], ['chômage', o.k2]].forEach(([m, on], i) => { const yy = 34 + i * 56;
      shape(g, rect(-140, yy - 24, 32, 32), { fill: '#FBF6EA', line: 3, seed: 1405 + i });
      if (on) ink(g, [[-134, yy - 8], [-124, yy + 4], [-104, yy - 22]], 6, { seed: 1408 + i, color: C.brandD, taper: false });
      text(g, m, -92, yy + 2, { font: '600 30px Jost', fill: C.ink }); });
    for (let k = 0; k < 2; k++) ink(g, [[-140, 152 + k * 26], [120 - k * 50, 152 + k * 26]], 3, { seed: 1411 + k, color: '#B9A882', taper: false });
  } else for (let k = 0; k < 5; k++) ink(g, [[-130, -20 + k * 40], [130 - (k % 3) * 40, -20 + k * 40]], 3, { seed: 1402 + k, color: '#B9A882', taper: false });
  ink(g, spline([[40, 176], [70, 156], [90, 184], [120, 162]], false, 5), 4, { seed: 1415, color: C.ink });
  g.restore();
}
// haltère (gros plan)
function dumbbell(x, y, s, t = 0) {
  g.save(); g.translate(x, y + Math.sin(twos(t) * 3) * 6); g.scale(s, s); g.rotate(-.22);
  shape(g, rrect(-120, -16, 240, 32, 10), { fill: '#9AA3A8', line: 4, seed: 1420 });
  for (const sx of [-1, 1]) { shape(g, rrect(sx * 120 - 34, -78, 68, 156, 18), { fill: C.ink, line: 0, seed: 1421 + sx, off: [0, 0] }); shape(g, rrect(sx * 120 - 28, -70, 56, 140, 14), { fill: C.dress, line: 3, seed: 1424 + sx }); }
  g.restore();
}
// téléphone : la résiliation en 3 clics (n boutons visibles)
function clickPhone(x, y, s, n, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, rrect(-150, -250, 300, 500, 34), { fill: C.ink, line: 0, seed: 1430, off: [0, 0] });
  shape(g, rrect(-132, -228, 264, 456, 18), { fill: '#FBF6EA', line: 0, seed: 1431 });
  text(g, 'Mon abonnement', 0, -180, { font: '600 28px Jost', fill: C.ink, align: 'center' });
  [['1 · Résilier', C.cardigan], ['2 · Tes infos', C.s1], ['3 · Confirmer', C.brandD]].forEach(([l, c], i) => { if (n < i + 1) return;
    const u = back(clamp(n - i), 2); g.save(); g.translate(0, -90 + i * 110); g.scale(u, u);
    shape(g, rrect(-110, -38, 220, 76, 38), { fill: c, line: 3.5, seed: 1432 + i });
    text(g, l, 0, 11, { font: '600 30px Jost', fill: '#FBF6EA', align: 'center' }); g.restore(); });
  g.restore();
}
// courrier de la mutuelle : cotisation 2027 (montants absents)
function mutuelleCard(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot ?? -.05);
  shape(g, rrect(-170, -210, 340, 420, 12), { fill: '#FBF6EA', line: 4.5, seed: 1500 });
  shape(g, rrect(-170, -210, 340, 74, 12), { fill: o.col || C.s1, line: 4, seed: 1501 });
  text(g, o.head || 'TA MUTUELLE', 0, -160, { font: '600 32px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, o.big || '+8 %', 0, -62, { font: '76px Slab', fill: C.cardigan, align: 'center' });
  text(g, o.sub || 'cotisation 2027', 0, 0, { font: '600 30px Jost', fill: C.ink, align: 'center' });
  for (let k = 0; k < 3; k++) ink(g, [[-130, 60 + k * 40], [130 - (k % 3) * 40, 60 + k * 40]], 3, { seed: 1502 + k, color: '#B9A882', taper: false });
  ink(g, spline([[40, 176], [70, 156], [90, 184], [120, 162]], false, 5), 4, { seed: 1506, color: C.ink });
  g.restore();
}
// la nouvelle mutuelle prévient l'ancienne (deux cartes + flèche)
function switchCards(t, t0) {
  const k = eo(seg(twos(t), t0, t0 + .8));
  g.save(); g.translate(-125, -30); g.rotate(-.06);
  shape(g, rrect(-105, -130, 210, 260, 14), { fill: '#FBF6EA', line: 4, seed: 1510 });
  shape(g, rrect(-105, -130, 210, 60, 14), { fill: C.brand, line: 3.5, seed: 1511 });
  text(g, 'NOUVELLE', 0, -90, { font: '600 28px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, 'toi :', 0, -10, { font: '600 30px Jost', fill: C.ink, align: 'center' }); text(g, 'tu signes', 0, 36, { font: '34px Slab', fill: C.brandD, align: 'center' });
  g.restore();
  g.save(); g.translate(125, 40); g.rotate(.05);
  shape(g, rrect(-105, -130, 210, 260, 14), { fill: '#FBF6EA', line: 4, seed: 1512 });
  shape(g, rrect(-105, -130, 210, 60, 14), { fill: C.cardigan, line: 3.5, seed: 1513 });
  text(g, 'ANCIENNE', 0, -90, { font: '600 28px Jost', fill: C.paper, align: 'center', track: 2 });
  if (k > .9) text(g, 'prévenue', 0, 20, { font: '34px Slab', fill: C.cardigan, align: 'center' });
  g.restore();
  // l'enveloppe qui file de la nouvelle vers l'ancienne
  g.save(); g.translate(lerp(-125, 125, k), lerp(110, 170, k) - Math.sin(k * Math.PI) * 120); g.rotate(.1 - k * .2);
  shape(g, rect(-50, -32, 100, 64), { fill: '#FBF6EA', line: 3.5, seed: 1514 }); ink(g, [[-50, -32], [0, 6], [50, -32]], 3, { seed: 1515 });
  g.restore();
}
function hook(t) {
  ground(C.hook, t, 1);
  rays(g, 700, 900, 30, 900, '#FBF6EA', { rot: twos(t) * .05, alpha: .35 });
  text(g, 'Les conseils de', 500, 290, { font: '700 64px Oleo', fill: C.ink, align: 'center', plate: C.paper });
  text(g, 'Mamie Jo', 500, 410, { font: '700 130px Oleo', fill: C.cardigan, align: 'center', plate: C.ink });
  g.save(); g.translate(905, 300); g.rotate(.12);
  star(g, 0, 0, 92, { n: 14, inner: .8, fill: C.brand, line: 3.5 });
  text(g, 'ÉP.', 0, -14, { font: '600 30px Jost', fill: C.paper, align: 'center', track: 2 });
  text(g, '17', 0, 46, { font: '60px Slab', fill: C.paper, align: 'center', plate: C.ink });
  g.restore();
  shape(g, rrect(100, 462, 880, 214, 20), { fill: C.paper, line: 4, seed: 270 });
  text(g, 'Ta mutuelle augmente\u00a0?', 540, 542, { font: '62px Slab', fill: C.ink, align: 'center', plate: C.mustardL, maxW: 830 });
  text(g, 'Avant de payer, écoute ça', 540, 628, { font: '46px Slab', fill: C.cardigan, align: 'center', plate: C.ink, maxW: 840 });
  tag('Envoie ça au pote qui « paie, c’est la vie »', 540, 742, t, -1, { px: 34, maxW: 800, fill: C.paper, seed: 290 });
  const tq = twos(t), pull = 9.6, vache = 11.85, q = 12.6, wave = Math.sin(tq * 10) * .18;
  const at = t < pull ? -1 : t < q ? pull : q, k = at < 0 ? 1 : back(seg(tq, at, at + .25), 2.2);
  g.save(); g.translate(540, 1000); g.scale(k, k); star(g, 0, 0, 175, { n: 14, inner: .82, fill: C.paper, line: 4, rot: tq * .2 });
  if (t < pull) mutuelleCard(0, -4, .55);
  else if (t < q) { uglySweater(0, -10, .62, t, { tag: false }); if (t > vache) stampWord('VACHE À LAIT', 0, 110, t, vache, C.cardigan, -.12); }
  else mutuelleCard(0, -4, .55);
  g.restore();
  if (t >= q) tag('Écoute Mamie', 540, 1215, t, 12.7, { px: 34, maxW: 420, seed: 292 });
  mamie(M(t, { x: 235, y: 1310, s: .86, armF: { a1: -.1, a2: -.45 + wave }, handF: 'point', look: [10, -2], face: t > 5 && t < q ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 830, armF: t < 5.0 ? { a1: -.4, a2: -1.2 } : { a1: 2.0, a2: 1.4 }, handF: 'open', smile: t < 5.0, worry: t >= 5.0, look: [-8, 2] }));
  if (t > 2.2 && t < pull) srcCard('Mutuelles 2027 : ≈ +8 % (médiane)', 'baromètre Addactis, via jechange.fr (4 oct. 2026)', 540, 1225, t, 2.2, .02);
}
function step1(t) {
  const t0 = 13.6, quand = 15.55, frais = 16.95;
  ground(C.s1, t, 2); seriesPill(); stepHeader(1, 'Plus d’un an\u00a0? Tu pars', t, t0, C.s1);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], face: t > frais ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .3, [470, 880], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s1, .7));
    calPage(0, 10, .95, '1', 'AN', C.s1);
  });
  if (t > 14.5) srcCard('après 1 an : à tout moment, sans frais et sans justificatif', 'selectra.info (mise à jour le 27 août 2025) · inc-conso.fr', 600, 525, t, 14.5, .02);
  stampWord('QUAND TU VEUX', 720, 1150, t, quand, C.brandD, -.08);
  if (t > frais) tag('sans frais · sans justificatif', 690, 1250, t, frais, { px: 32, maxW: 620 });
}
function step2(t) {
  const t0 = 19.0, prev = 19.9, sig = 22.35;
  ground(C.s2, t, 3); seriesPill(); stepHeader(2, 'La nouvelle s’en charge', t, t0, C.s2);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', look: [10, -2], face: t > sig ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .3, [480, 860], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s2, .75));
    switchCards(t, prev);
  });
  if (t > 20.1) srcCard('la nouvelle complémentaire « se charge d’avertir » l’ancienne', 'selectra.info (mise à jour le 27 août 2025)', 600, 525, t, 20.1, .02);
  stampWord('TU SIGNES', 720, 1150, t, sig, C.brandD, -.06);
}
function step3(t) {
  const t0 = 24.0, mois = 25.4, comp = 28.6;
  ground(C.s3, t, 4); seriesPill(); stepHeader(3, 'Effet : un mois après', t, t0, C.s3);
  mamie(M(t, { armF: { a1: -.1, a2: -.5 }, handF: 'point', armB: { a1: 1.9, a2: .9 }, handB: 'grip', look: [10, -3], face: t > comp ? 'sly' : 'neutral' }));
  callout(730, 880, 270, t, t0 + .3, [470, 850], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.s3, .7));
    if (t < comp) { letter(-95, 10, .62, 'je résilie.'); calPage(110, 20, .62, '1', 'MOIS', C.cardigan); }
    else { mutuelleCard(-100, 0, .55, { head: 'ANCIENNE', big: '?', sub: 'compare', col: C.cardigan, rot: -.08 }); mutuelleCard(105, 20, .55, { head: 'NOUVELLE', big: '?', sub: 'compare', col: C.brand, rot: .06 }); }
  });
  if (t > 24.9) srcCard('effet : un mois après réception de la demande', 'selectra.info (27 août 2025) · justice.fr (assurance habitation)', 600, 525, t, 24.9, .02);
  stampWord('1 MOIS', 720, 1150, t, mois, C.cardigan, -.06);
  if (t > comp + .2) tag('compare avant : jamais sans mutuelle', 690, 1250, t, comp + .2, { px: 30, maxW: 660 });
}
function payoff(t) {
  const tq = twos(t), t0 = 31.3, big = 32.6, l1 = 33.4, l2 = 33.7;
  ground(C.pay, t, 5);
  rays(g, 640, 760, 30, 1100, '#FBF6EA', { rot: tq * .08, alpha: .3 }); seriesPill();
  text(g, 'Le chiffre à retenir', 640, 350, { font: '700 72px Oleo', fill: C.paper, align: 'center', plate: C.ink, alpha: eo(seg(tq, t0, t0 + .3)) });
  if (t > big - .25) {
    const s = back(seg(tq, big - .25, big + .05), 2.2);
    g.save(); g.translate(660, 660); g.scale(s, s); g.rotate(-.05);
    star(g, 0, -10, 270, { n: 16, inner: .8, fill: C.mustard, line: 4 });
    text(g, '1 an', 0, 20, { font: '130px Slab', fill: C.ink, align: 'center', plate: C.paper });
    text(g, 'puis pars quand tu veux', 0, 104, { font: '700 34px Oleo', fill: C.cardigan, align: 'center' });
    g.restore();
  }
  [[l1, 'sans frais, sans justificatif'], [l2, 'effet : 1 mois après réception']].forEach(([tc, s_], i) => {
    if (t < tc) return;
    const u = back(seg(tq, tc, tc + .25), 1.9), y = 1000 + i * 108;
    g.save(); g.translate(675, y); g.scale(u, u);
    shape(g, rrect(-340, -44, 680, 88, 44), { fill: C.paper, line: 3.5, seed: 390 + i });
    shape(g, ellipse(-294, 0, 32, 32, 20), { fill: C.brand, line: 3, seed: 393 + i });
    ink(g, [[-308, 0], [-298, 12], [-280, -12]], 7, { seed: 397 + i, color: C.paper, taper: false });
    text(g, s_, 30, 11, { font: '600 30px Jost', fill: C.ink, align: 'center' });
    g.restore();
  });
  const wag = Math.sin(tq * 9) * .28;
  mamie(M(t, { x: 200, armF: { a1: -.9, a2: -1.55 + wag }, handF: 'point', face: t > l2 ? 'wink' : (t > big ? 'sly' : 'neutral'), look: [8, -2] }));
}
function brand(t) {
  const tq = twos(t), app = 36.0;
  ground('#C9955D', t, 6); seriesPill();
  mamie(M(t, { x: 260, s: 1.05, armF: t > app ? { a1: .15, a2: -1.15 } : REST.F, handF: t > app ? 'grip' : 'open', propF: t > app ? 'phone' : null, look: [10, -2], face: t > 37.8 ? 'sly' : 'neutral' }));
  leo(Lp(t, { x: 840, s: .8, armF: { a1: 1.2, a2: 1.9 }, handF: 'open', smile: false, worry: true, look: [-8, 0] }));
  if (t < app) { const k = back(seg(tq, 35.2, 35.45), 1.9); if (k > 0) { g.save(); g.translate(600, 640); g.scale(k, k); star(g, 0, 0, 220, { n: 14, inner: .82, fill: C.paper, line: 4 }); mutuelleCard(0, 0, .5); g.restore(); } }
  if (t > app) callout(690, 610, 250, t, app, [440, 820], u => {
    plane(g, rect(-300, -300, 600, 600), tint(C.brand, .55));
    shape(g, rrect(-150, -225, 300, 450, 34), { fill: C.ink, line: 0, seed: 370, off: [0, 0] });
    shape(g, rrect(-132, -203, 264, 406, 16), { fill: '#FBF6EA', line: 0, seed: 371 });
    shape(g, rect(-132, -203, 264, 72), { fill: C.brand, line: 0, seed: 372 });
    text(g, 'BudgetLoyer', 0, -155, { font: '700 36px Jost', fill: '#FBF6EA', align: 'center' });
    text(g, 'Repère « Santé »', 0, -80, { font: '600 27px Jost', fill: C.brandD, align: 'center' });
    const k = eo(seg(tq, app + .3, app + 1.1));
    shape(g, rrect(-110, -30, 220, 34, 17), { fill: tint(C.brand, .7), line: 2.5, seed: 373 });
    shape(g, rrect(-110, -30, 220 * (.15 + .85 * k * .8), 34, 17), { fill: C.brand, line: 0, seed: 374 });
    text(g, Math.round(48 * k) + ' € / 60 €', 0, 50, { font: '34px Slab', fill: C.ink, align: 'center' });
    if (k > .9) text(g, 'Dans le repère', 0, 100, { font: '600 26px Jost', fill: C.brandD, align: 'center' });
    text(g, 'montants d’exemple', 0, 158, { font: '500 22px Jost', fill: C.ink, align: 'center' });
  });
}
function end(t) {
  const tq = twos(t), q = 39.0;
  ground(C.end, t, 7);
  rays(g, 540, 900, 30, 1100, '#FBF6EA', { rot: tq * .05, alpha: .35 });
  const s2 = back(seg(tq, q, q + .3), 1.8);
  g.save(); g.translate(540, 330); g.scale(s2, s2);
  text(g, 'Et toi… ta mutuelle,', 0, -40, { font: '58px Slab', fill: C.ink, align: 'center', plate: C.paper, maxW: 900 });
  text(g, '… elle augmente de combien\u00a0?', 0, 56, { font: '62px Slab', fill: C.cardigan, align: 'center', plate: C.ink, maxW: 920 }); g.restore();
  tag('Réponds en %', 540, 500, t, q + .5, { px: 38, maxW: 740 });
  g.save(); g.translate(540, 990); g.scale(s2, s2); mutuelleCard(0, 0, .9, { big: '+ ? %' }); g.restore();
  badge('?', 745, 790, t, q + 1.0, C.brand);
  const wave = Math.sin(tq * 7) * .35;
  mamie(M(t, { x: 215, y: 1300, s: .98, armF: { a1: -.7, a2: -1.6 + wave }, handF: 'open', look: [2, -2], face: 'sly' }));
  leo(Lp(t, { x: 865, y: 1300, s: .85, smile: false, worry: true, look: [-6, 0] }));
  const b = back(seg(tq, q + 1.9, q + 2.2), 1.9);
  if (b > 0) { g.save(); g.translate(540, 630); g.scale(b, b); shape(g, rrect(-230, -42, 460, 84, 42), { fill: C.brand, line: 4, seed: 380 }); text(g, 'BudgetLoyer.com', 0, 14, { font: '700 44px Jost', fill: '#FBF6EA', align: 'center' }); g.restore(); }
}
const DRAW = { hook, s1: step1, s2: step2, s3: step3, pay: payoff, brand, end };

// —— événements (son) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id });
for (const [n, a] of SC.slice(1)) ev(a, 'iris', { scene: n });
[13.65, 19.05, 24.05].forEach(t => ev(t, 'stamp'));
ev(.4, 'pop'); ev(2.2, 'pop'); ev(9.6, 'pop'); ev(11.85, 'stamp'); ev(12.65, 'pop'); ev(12.7, 'pop');
ev(14.5, 'pop'); ev(15.55, 'stamp'); ev(16.95, 'pop');
ev(19.9, 'click'); ev(20.1, 'pop'); ev(22.35, 'stamp');
ev(24.9, 'pop'); ev(25.4, 'stamp'); ev(28.6, 'pop'); ev(28.8, 'pop');
ev(32.6, 'big'); ev(33.4, 'click'); ev(33.7, 'click');
ev(35.25, 'pop'); ev(36.0, 'pop'); ev(36.3, 'count', { d: .8 }); ev(37.2, 'ding');
ev(38.9, 'end'); ev(39.0, 'pop'); ev(39.5, 'pop'); ev(40.0, 'pop'); ev(40.9, 'pop');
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
