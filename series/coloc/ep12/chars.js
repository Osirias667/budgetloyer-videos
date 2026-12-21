// La Coloc (2.5D pixel diorama, depuis l'ép. 2) — Inès, Bastien, Momo en sprites pixel originaux (34×50, vue 3/4 tournée vers la droite)
// Mêmes couleurs repères que l'ép. 1 : Inès rousse en rose, Bastien à lunettes avec carnet (pull moutarde), Momo bonnet turquoise et sweat orange.
import * as THREE from 'three';
import { PX, ramp, hex, texOf, billboard, blob } from './px.js';

export const SPX = 1 / 30;
export const FW = 34, FH = 50;
const R = c => ramp(c, .22);
const INK = hex('#1a1016');
const CAST = {
  ines: { skin: R(['#b97a6e', '#e0a58e', '#ffd6c0', '#fff0e6']), hair: R(['#4a0f1e', '#7e2131', '#c2413a', '#ff7a5a']), top: R(['#5c1238', '#c0337e', '#ff5aa5', '#ffb0d6']),
    pants: R(['#141a2e', '#232c4a', '#34406a']), shoe: R(['#2a1420', '#ffffff']), style: 'long' },
  bastien: { skin: R(['#4a2416', '#8a5238', '#b87a56', '#dca07c']), hair: R(['#0c0814', '#141020', '#262236', '#3e3852']), top: R(['#5a2c08', '#b8701c', '#eca23a', '#ffd88a']),
    pants: R(['#1a1a22', '#2e2e3a', '#44445a']), shoe: R(['#120c0a', '#3a2a20']), style: 'short', glasses: true },
  momo: { skin: R(['#8a5040', '#cc8e86', '#f6caa6', '#ffe6d0']), hair: R(['#26140c', '#432a1c', '#6e4a30', '#b08460']), top: R(['#5a2410', '#c85a2a', '#ff8a3c', '#ffc08a']),
    pants: R(['#20242c', '#363c48', '#505868']), shoe: R(['#1a1a1a', '#e8e8e8']), style: 'beanie', beanie: R(['#0b3e3a', '#11786e', '#1fb4a2', '#7ff0e0']) },
};
CAST.hugo = { skin: R(['#a06a50', '#d89a7c', '#f8cfae', '#ffe8d6']), hair: R(['#7a5220', '#b8862e', '#e8bc54', '#ffe49a']), top: R(['#142c5e', '#2450a0', '#3f7be0', '#a0c8ff']),
  pants: R(['#2a2a30', '#44444e', '#62626e']), shoe: R(['#2a1a12', '#f0f0f0']), style: 'short' };
const PAPER = R(['#8a8478', '#d8d2c2', '#f6f2e6']), PHONE = R(['#0a0a10', '#22222c', '#3a3a48']), SCREEN = R(['#1a7a6c', '#20e388', '#b8ffd8']);

// p: { arm:'low'|'up'|'hold'|'point'|'phone'|'hip', talk, blink, bob, sit, closed, prop:'carnet'|'phone', look }
function draw(P, E, C, p) {
  const sit = !!p.sit, by = (p.bob || 0) + (sit ? 7 : 0);
  const top = 22 + by, bot = sit ? 40 : 38, hx = 17, hy = 13 + by;
  // jambes
  if (!sit) {
    const st = p.step ?? -1, legs = st < 0 ? [[13, 0], [18, 0]] : [[[11, 0], [20, -1]], [[14, -1], [17, 0]], [[20, -1], [11, 0]], [[17, 0], [14, -1]]][st];
    legs.forEach(([lx, ly], i) => { for (let y = 37; y < 46 + ly; y++) for (let x = lx; x < lx + 4; x++) P.set(x, y, C.pants((i ? .55 : .8) - (x === lx ? .25 : 0), x, y)); P.rect(lx, 46 + ly, 5, 2, C.shoe(.2, 0, 0)); P.rect(lx + 1, 47 + ly, 4, 1, C.shoe(.9, 0, 0)); });
  } else {
    // assis : cuisses vers l'avant, tibias qui tombent
    for (let y = 38; y < 42; y++) for (let x = 12; x < 25; x++) P.set(x, y, C.pants(.75 - (y - 38) * .1, x, y));
    for (let y = 42; y < 47; y++) for (let x = 22; x < 26; x++) P.set(x, y, C.pants(.5, x, y));
    P.rect(22, 47, 6, 1, C.shoe(.2, 0, 0)); P.rect(23, 46, 5, 1, C.shoe(.9, 0, 0));
  }
  // buste (sweat / pull / haut)
  P.poly([[11, top], [23, top], [24, bot], [10, bot]], (x, y) => { const s = (x - 10) / 14, u = (y - top) / (bot - top); let v = .72 - s * .35 + (1 - u) * .1; if (y === bot - 1) v -= .25; if ((x + y) % 7 === 0 && u > .3) v -= .08; return C.top(v, x, y); });
  if (C.style === 'short') { for (let y = top; y < top + 4; y++) P.set(19, y, hex('#f4f2ec')); P.set(18, top, hex('#f4f2ec')); P.set(20, top, hex('#f4f2ec')); }   // col de chemise
  if (C.style === 'beanie') { P.rect(14, top + 9, 8, 1, C.top(.3, 0, 0)); P.set(15, top + 2, hex('#ffffff')); P.set(15, top + 3, hex('#ffffff')); }  // poche kangourou + cordon
  // cheveux arrière (longs)
  if (C.style === 'long') { P.poly([[9, hy - 4], [15, hy - 6], [15, hy + 13], [10, hy + 12], [8, hy + 6]], (x, y) => C.hair(.55 - (y - hy) * .02 + ((x + y) % 4 === 0 ? -.12 : 0), x, y)); }
  // cou + tête
  P.rect(16, hy + 5, 4, 3, C.skin(.4, 0, 0));
  P.ellipse(hx, hy, 6.2, 6.6, (x, y, dx, dy) => C.skin(.68 - dx * .12 - dy * .25 + (dx > .6 ? -.18 : 0), x, y));
  // cheveux
  if (C.style === 'long') {
    P.ellipse(hx - 1, hy - 3.5, 7, 4.5, (x, y, dx, dy) => C.hair(.7 - dy * .3 - dx * .1, x, y));
    for (let x = hx + 1; x <= hx + 6; x++) P.set(x, hy - 3 + (x - hx) % 2, C.hair(.85, x, 0));   // frange balayée
    for (let y = hy - 2; y < hy + 9; y++) P.set(hx - 5, y, C.hair(.45, 0, y));
  } else if (C.style === 'short') {
    P.ellipse(hx - .5, hy - 4, 6.6, 3.6, (x, y, dx, dy) => C.hair(.6 - dy * .3, x, y));
    for (let y = hy - 3; y < hy + 2; y++) P.set(hx - 5, y, C.hair(.4, 0, y));
  } else {
    for (let y = hy - 10; y <= hy - 3; y++) for (let x = hx - 8; x <= hx + 7; x++) { const dx = (x + .5 - (hx - .5)) / 7, dy = (y + .5 - (hy - 4.5)) / 4.6; if (dx * dx + dy * dy <= 1) P.set(x, y, C.beanie(.72 - dy * .3 - dx * .1, x, y)); }
    P.rect(hx - 7, hy - 3, 14, 2, C.beanie(.45, 0, 0)); P.rect(hx - 7, hy - 3, 14, 1, C.beanie(.8, 0, 0));
    P.set(hx - 1, hy - 10, C.beanie(.9, 0, 0)); P.set(hx, hy - 10, C.beanie(.7, 0, 0));   // pompon
    for (let y = hy - 1; y < hy + 2; y++) P.set(hx - 5, y, C.hair(.5, 0, y));
  }
  // yeux (3/4 vers la droite)
  const ex1 = hx + 2 + (p.look || 0), ex2 = hx + 5 + (p.look || 0), ey = hy;
  if (p.blink || p.closed) { P.set(ex1, ey, C.skin(.15, 0, 0)); P.set(ex2, ey, C.skin(.15, 0, 0)); }
  else { P.set(ex1, ey, INK); P.set(ex1, ey - 1, INK); P.set(ex2, ey, INK); P.set(ex2, ey - 1, INK); }
  if (C.glasses) { const GF = hex('#e8d8a8'); for (const ex of [ex1, ex2]) { P.set(ex - 1, ey - 2, GF); P.set(ex, ey - 2, GF); P.set(ex + 1, ey - 2, GF); P.set(ex - 1, ey + 1, GF); P.set(ex + 1, ey + 1, GF); P.set(ex + 1, ey - 1, hex('#ffffff')); } P.set(hx + 3 + (p.look || 0), ey - 1, GF); }
  P.set(hx + 6, ey + 2, C.skin(.35, 0, 0));
  P.set(ex1 - 1, ey + 3, hex('#e8907a')); P.set(ex2 + 1, ey + 3, hex('#e8907a'));
  // bouche
  const mx = hx + 3, my = hy + 4;
  if (p.talk === 2) { P.rect(mx, my, 3, 2, hex('#5a1a22')); P.set(mx + 1, my + 1, hex('#e86a7a')); }
  else if (p.talk === 1) { P.rect(mx, my, 3, 1, hex('#5a1a22')); }
  else if (p.smile) { P.set(mx, my, hex('#5a1a22')); P.set(mx + 1, my + 1, hex('#5a1a22')); P.set(mx + 2, my, hex('#5a1a22')); }
  else P.rect(mx, my, 2, 1, C.skin(.2, 0, 0));
  // bras (côté caméra)
  const arm = p.arm || 'low', sl = pts => pts.forEach(([x, y]) => { P.set(x, y, C.top(.8, x, y)); P.set(x, y + 1, C.top(.45, x, y)); });
  const hand = (x, y) => P.rect(x, y, 2, 2, C.skin(.65, 0, 0));
  if (arm === 'low') { sl([[22, top + 1], [23, top + 2], [23, top + 4], [23, top + 6], [23, top + 8], [23, top + 10]]); hand(23, top + 12); }
  if (arm === 'hip') { sl([[22, top + 1], [24, top + 3], [25, top + 5], [25, top + 7], [24, top + 9]]); hand(22, top + 10); }
  if (arm === 'up') { sl([[22, top], [23, top - 2], [24, top - 4], [25, top - 6], [25, top - 8], [26, top - 10]]); hand(26, top - 12); }
  if (arm === 'point') { sl([[22, top + 1], [24, top + 2], [26, top + 2], [28, top + 2], [30, top + 2]]); hand(31, top + 2); P.set(33, top + 2, C.skin(.65, 0, 0)); }
  if (arm === 'hold' || arm === 'phone') {
    sl([[22, top + 1], [23, top + 3], [23, top + 5], [24, top + 7], [26, top + 7], [27, top + 7]]); hand(28, top + 7);
    if (p.prop === 'carnet') { for (let y = top + 2; y < top + 9; y++) for (let x = 27; x < 32; x++) P.set(x, y, PAPER(x === 27 ? .2 : .85 - ((y - top) % 2 ? .25 : 0), x, y)); }
    if (p.prop === 'plate') { P.ellipse(29.5, top + 4, 4, 4, (x, y, dx, dy) => { const r = Math.hypot(dx, dy); return r > .72 ? hex('#ffffff') : r > .5 ? hex('#9fc4e8') : hex('#eef4fa'); }); P.rect(27, top + 8, 5, 1, hex('#1fb4a2')); }
    if (p.prop === 'phone') { for (let y = top + 1; y < top + 8; y++) for (let x = 28; x < 32; x++) { const edge = x === 28 || x === 31 || y === top + 1 || y === top + 7; const c = edge ? PHONE(.5, x, y) : SCREEN(.6 + (y % 2) * .2, x, y); P.set(x, y, c); if (!edge) E.set(x, y, c); } }
  }
  // main arrière (un peu visible)
  if (!sit && arm !== 'up') P.set(10, top + 11, C.skin(.35, 0, 0));
}

// poses communes à tous (nom → paramètres)
const BASE = {
  idle0: {}, idle1: { bob: 1 }, blink: { blink: 1 }, t1: { talk: 1 }, t2: { talk: 2 }, smile: { smile: 1 },
  up: { arm: 'up', smile: 1 }, upT1: { arm: 'up', talk: 1 }, upT2: { arm: 'up', talk: 2 },
  point: { arm: 'point' }, pointT1: { arm: 'point', talk: 1 }, pointT2: { arm: 'point', talk: 2 },
  hip: { arm: 'hip' }, hipT1: { arm: 'hip', talk: 1 }, hipT2: { arm: 'hip', talk: 2 },
  w0: { step: 0, arm: 'hold' }, w1: { step: 1, arm: 'hold', bob: -1 }, w2: { step: 2, arm: 'hold' }, w3: { step: 3, arm: 'hold', bob: -1 },
};
const EXTRA = {
  bastien: { carnet: { arm: 'hold', prop: 'carnet', look: 1 }, carnetT1: { arm: 'hold', prop: 'carnet', talk: 1, look: 1 }, carnetT2: { arm: 'hold', prop: 'carnet', talk: 2, look: 1 }, carnetB: { arm: 'hold', prop: 'carnet', blink: 1, look: 1 },
    phone: { arm: 'phone', prop: 'phone', look: 1 }, phoneT1: { arm: 'phone', prop: 'phone', talk: 1, look: 1 }, phoneT2: { arm: 'phone', prop: 'phone', talk: 2, look: 1 } },
  momo: { sit0: { sit: 1 }, sit1: { sit: 1, bob: 1 }, sitB: { sit: 1, blink: 1 }, sitT1: { sit: 1, talk: 1 }, sitT2: { sit: 1, talk: 2 }, sitZ: { sit: 1, closed: 1 }, sitZT: { sit: 1, closed: 1, talk: 2 },
    sitPh: { sit: 1, arm: 'phone', prop: 'phone' } },
  ines: {},
  hugo: { plate: { arm: 'hold', prop: 'plate', smile: 1 }, plateB: { arm: 'hold', prop: 'plate', blink: 1, smile: 1 } },
};
function atlas(kind) {
  const TB = { ...BASE, ...EXTRA[kind] }, names = Object.keys(TB), n = names.length, C = CAST[kind];
  const P = new PX(FW * n, FH), E = new PX(FW * n, FH);
  names.forEach((k, i) => {
    const p1 = new PX(FW, FH), e1 = new PX(FW, FH);
    draw(p1, e1, C, TB[k]); p1.outline(.3);
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) { const c = p1.get(x, y); if (c) P.set(i * FW + x, y, c); const e = e1.get(x, y); if (e) E.set(i * FW + x, y, e); }
  });
  const tex = texOf(P.done()), em = texOf(E.done());
  for (const t of [tex, em]) t.repeat.set(1 / n, 1);
  return { tex, em, names, n };
}
export function makeChar(kind, scale = 1) {
  const A = atlas(kind);
  const mesh = billboard(A.tex, FW * SPX * scale, FH * SPX * scale, { em: A.em, emCol: '#ffffff', emI: 1.6 });
  const root = new THREE.Group(); root.add(mesh); root.userData.char = kind;
  const sh = blob(.36 * scale, .55); sh.position.y = .015; root.add(sh);
  return {
    root, mesh, kind,
    frame(name) { const i = A.names.indexOf(name); if (i < 0) throw new Error('frame ' + kind + ' ' + name); A.tex.offset.x = A.em.offset.x = i / A.n; },
    face(cam, flip = false) { root.rotation.y = Math.atan2(cam.position.x - root.position.x, cam.position.z - root.position.z); mesh.scale.x = flip ? -1 : 1; },
  };
}
