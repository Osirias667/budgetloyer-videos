// La Coloc — cast (original characters, BudgetLoyer series): Inès, Bastien, Momo. 80s cel model sheets: head80 + own hair sets, clothes, arms.
// Local coordinates (head80): cranium centre (0,0), radius 80, chin +114; the face looks to screen right (mirror with face = -1).
import { cel, poly, path, line, TAU, mix, rgba, LWK } from './cel.js';
import { head80 } from './head80.js';

const base = { blush: '#ff9a9a', white_eye: '#fbf8ff', mouth: '#9a3b4a', magenta: { f: '#ff4fa8', s: '#b8327a', l: '#5c1238' },
  phone: { f: '#2a2a34', s: '#16161d', h: '#5c5c70', l: '#08080c' }, lens: { f: '#86e6ff', s: '#3a9fd0', h: '#ffffff', l: '#1d3a58' }, chrome: { f: '#dfe7f3', s: '#646f90', h: '#ffffff', l: '#2b3350' }, strap: { f: '#5a4c66', s: '#3a3044', l: '#16101c' } };

// —— colour models (evening, salon lamp light: warm lit side, violet shadow) ——
export const CAST = {
  INES: { ...base,
    skin: { f: '#ffd6c0', s: '#d999a0', h: '#fff0e6', l: '#5a2e2e' }, hair: { f: '#c2413a', s: '#7e2131', h: '#ff9a78', l: '#4a0f1e' }, lash: '#2a0f16',
    eye: { f: '#2e9a6e', s: '#14573f', h: '#8ff0c0', l: '#0a2a1e' },
    top: { f: '#ff5aa5', s: '#c0337e', h: '#ffb0d6', l: '#5c1238' }, acc: { f: '#ffd23f', s: '#c09020', l: '#5a3c08' } },
  BASTIEN: { ...base,
    skin: { f: '#a8694a', s: '#744432', h: '#cf9070', l: '#38180e' }, hair: { f: '#262236', s: '#141020', h: '#5a5478', l: '#0c0814' }, lash: '#120a0a',
    eye: { f: '#5a3a24', s: '#2e1c10', h: '#c08a5a', l: '#140a04' }, blush: '#c06a5a',
    top: { f: '#e0a83a', s: '#a87420', h: '#ffd88a', l: '#4a2e08' }, shirt: { f: '#f4f2ec', s: '#c0bccc', h: '#ffffff', l: '#4a4658' } },
  MOMO: { ...base,
    skin: { f: '#f6caa6', s: '#cc8e86', h: '#ffe6d0', l: '#5a3024' }, hair: { f: '#6e4a30', s: '#432a1c', h: '#b08460', l: '#26140c' }, lash: '#24140c',
    eye: { f: '#4a6ad0', s: '#24357a', h: '#a8c0ff', l: '#0e1638' },
    top: { f: '#ff8a3c', s: '#c85a2a', h: '#ffc08a', l: '#5a2410' }, beanie: { f: '#1fb4a2', s: '#11786e', h: '#7ff0e0', l: '#0b3e3a' } },
};
export const ACCENT = { INES: '#ff5aa5', BASTIEN: '#e0a83a', MOMO: '#1fb4a2' };

// —— hair sets (3/4 view) ——  locks = [rootx0, rooty0, rootx1, rooty1, tipx, tipy, bend]
const HAIR = {
  INES: {   // big 80s volume, falls past the shoulders, side-swept fringe
    back: [[-96, -50], [-124, 20], [-128, 110], [-108, 178], [-58, 196], [-4, 170], [52, 120], [74, 40], [66, -30], [-10, -76]],
    cap: [[-96, 6], [-104, -50], [-78, -96], [-26, -112], [28, -106], [64, -82], [72, -48], [64, -8], [48, -30], [0, -56], [-62, -34]],
    locks: [[-58, -94, -24, -102, -46, -4, -2], [0, -104, 30, -96, 22, -8, 2], [-104, -56, -66, -80, -102, 30, -10], [-80, -84, -36, -96, -66, 2, -6], [-52, -96, -6, -102, -30, -10, 4], [-22, -102, 18, -100, 14, 16, 6], [6, -100, 46, -90, 40, -6, 8], [30, -90, 66, -72, 60, 8, 8], [50, -76, 76, -54, 74, 14, 8]],
    strays: [[-24, -100, -40, 10, 6], [24, -98, 36, 4, -5]],
    side: [[-86, -44, -62, -60, -96, 170, -16], [58, -44, 66, -32, 70, 110, 12]],
    halo: [-14, -14, 78, 62, Math.PI * 1.12, Math.PI * 1.85, 9, 8],
  },
  BASTIEN: {   // short, neat, a crisp side part
    back: [[-76, -36], [-86, 4], [-80, 40], [-60, 56], [-30, 50], [30, 26], [52, 0], [54, -34], [-10, -64]],
    cap: [[-84, 0], [-88, -46], [-66, -88], [-22, -102], [24, -98], [56, -78], [64, -46], [58, -16], [44, -36], [0, -60], [-58, -40]],
    locks: [[-52, -88, -20, -96, -34, -42, -2], [0, -98, 28, -92, 30, -44, 4], [-88, -48, -58, -70, -82, -4, -4], [-70, -76, -30, -90, -50, -36, -2], [-30, -94, 6, -98, 10, -50, 6], [4, -96, 40, -88, 52, -40, 8], [28, -88, 60, -72, 62, -26, 6]],
    strays: [], side: [[-80, -40, -62, -54, -78, 18, -6], [54, -40, 60, -30, 58, 2, 6]],
    halo: [-10, -14, 70, 56, Math.PI * 1.12, Math.PI * 1.85, 7, 7],
  },
  MOMO: {   // shaggy brown hair escaping a beanie
    back: [[-80, -20], [-96, 30], [-90, 76], [-60, 92], [-20, 84], [36, 60], [60, 20], [58, -20], [-10, -56]],
    cap: [[-90, 6], [-96, -40], [-72, -84], [-26, -100], [24, -96], [60, -74], [68, -42], [62, -6], [48, -28], [0, -50], [-60, -30]],
    locks: [[-60, -80, -26, -86, -50, 4, -8], [-2, -88, 28, -82, 14, -2, 8], [-96, -44, -64, -64, -106, 30, -12], [-74, -70, -34, -80, -66, 10, -10], [-44, -82, -8, -86, -34, -4, 10], [-14, -86, 22, -84, 4, 16, -8], [10, -84, 46, -76, 34, -2, 10], [32, -76, 64, -60, 62, 12, -8], [52, -64, 76, -40, 82, 18, 10]],
    strays: [[-30, -84, -52, 12, 8], [36, -78, 52, 8, -8]],
    side: [[-82, -38, -64, -52, -94, 70, -14], [58, -36, 64, -26, 66, 56, 12]],
    halo: [-12, -10, 70, 56, Math.PI * 1.15, Math.PI * 1.8, 7, 7],
  },
};

// —— limbs ——
export function limb(a, b, wa, wb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return [[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2], [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]];
}
function hand(g, P, x, y, ang, o = {}) {   // mitten hand: palm + thumb; o.point = index finger out
  g.save(); g.translate(x, y); g.rotate(ang);
  const S = { f: P.skin.f, s: P.skin.s, so: [-4, -6], l: P.skin.l, lw: 1.6 };
  if (o.point) cel(g, limb([10, -6], [62, -10], 16, 13), S);
  cel(g, [[-18, -20], [16, -24], [34, -10], [36, 10], [18, 24], [-16, 22], [-24, 2]], S);
  if (!o.point) cel(g, [[14, -22], [40, -16], [44, -4], [30, 0]], S);
  cel(g, [[-4, 14], [12, 30], [24, 28], [14, 12]], S);
  g.restore();
}
// arm from the shoulder: upper arm → elbow → forearm → hand. sh = shoulder, el = elbow, wr = wrist (local head coords)
function arm(g, P, sh, el, wr, sleeve, o = {}) {
  cel(g, limb(sh, el, 62, 50), { ...sleeve, so: [-8, -10], lw: 1.8 });
  cel(g, limb(el, wr, 50, 40), { ...sleeve, so: [-8, -10], lw: 1.8 });
  const a = Math.atan2(wr[1] - el[1], wr[0] - el[0]);
  if (o.prop) o.prop(g, wr, a);
  hand(g, P, wr[0] + Math.cos(a) * 18, wr[1] + Math.sin(a) * 18, a, o);
}

// —— bodies ——
function torso(g, who, P) {
  const T = P.top;
  if (who === 'INES') {   // blouse with 80s shoulder pads, gold hoop
    cel(g, [[-230, 560], [-224, 240], [-200, 176], [-120, 146], [-50, 132], [60, 132], [140, 150], [196, 196], [210, 260], [212, 560]], { f: T.f, s: T.s, so: [-30, -12], h: T.h, ho: [8, 6], l: T.l, lw: 1.9 });
    cel(g, [[-46, 134], [0, 196], [44, 134], [30, 128], [0, 168], [-30, 128]], { f: P.skin.f, s: P.skin.s, so: [0, -6], l: P.skin.l, lw: 1.4 });
  } else if (who === 'BASTIEN') {   // white shirt collar + mustard sweater vest
    cel(g, [[-210, 560], [-206, 230], [-176, 172], [-104, 146], [-40, 134], [52, 134], [120, 150], [170, 186], [190, 240], [192, 560]], { f: P.shirt.f, s: P.shirt.s, so: [-24, -10], l: P.shirt.l, lw: 1.8 });
    cel(g, [[-150, 560], [-152, 220], [-110, 166], [-36, 150], [0, 240], [44, 150], [104, 162], [140, 210], [138, 560]], { f: T.f, s: T.s, so: [-20, -8], h: T.h, ho: [6, 4], l: T.l, lw: 1.8,
      clipFn: gg => { gg.strokeStyle = rgba(T.l, .35); gg.lineWidth = 3; for (let y = 300; y < 560; y += 26) { gg.beginPath(); gg.moveTo(-160, y); gg.lineTo(150, y + 6); gg.stroke(); } } });
  } else {   // orange hoodie, hood behind the neck, drawstrings
    cel(g, [[-120, 160], [-150, 110], [-60, 100], [0, 120], [60, 100], [140, 112], [120, 168], [0, 150]], { f: T.s, l: T.l, lw: 1.8 });
    cel(g, [[-240, 560], [-232, 250], [-200, 186], [-120, 156], [-50, 146], [60, 146], [140, 160], [200, 200], [218, 270], [220, 560]], { f: T.f, s: T.s, so: [-30, -12], h: T.h, ho: [8, 6], l: T.l, lw: 1.9 });
    line(g, [[-24, 160], [-30, 250]], '#fff3e0', 4); line(g, [[24, 160], [28, 246]], '#fff3e0', 4);
    cel(g, [[-120, 380], [110, 380], [96, 470], [-106, 470]], { f: T.f, s: T.s, sh: [[[-120, 380], [110, 380], [110, 392], [-120, 392]]], l: T.l, lw: 1.6 });
  }
}
function collar(g, who, P) {   // drawn over the neck's base
  if (who === 'INES') { g.fillStyle = P.skin.f; g.fillRect(-37, 128, 54, 18); line(g, [[-50, 134], [0, 196], [46, 134]], P.top.l, 1.9); }
  else if (who === 'BASTIEN') {
    cel(g, [[-8, 140], [10, 140], [16, 250], [2, 270], [-12, 250]], { f: '#2e4a8a', s: '#1c2e5a', so: [-3, 0], l: '#0e1a38', lw: 1.5 });
    cel(g, [[-12, 134], [14, 134], [10, 156], [-8, 156]], { f: '#2e4a8a', l: '#0e1a38', lw: 1.5 });
    cel(g, [[-44, 130], [-4, 150], [-26, 196], [-62, 150]], { f: P.shirt.f, s: P.shirt.s, l: P.shirt.l, lw: 1.5 });
    cel(g, [[46, 128], [6, 150], [34, 196], [64, 148]], { f: P.shirt.f, s: P.shirt.s, l: P.shirt.l, lw: 1.5 });
  } else cel(g, [[-64, 126], [-20, 140], [24, 138], [64, 122], [74, 150], [24, 166], [-20, 168], [-74, 152]], { f: P.top.f, s: P.top.s, so: [0, -6], l: P.top.l, lw: 1.7 });
}
function beanie(g, P, slouch = 0) {
  const B = P.beanie;
  cel(g, [[-98, -10], [-100, -60], [-78, -104], [-30, -128], [26, -124], [62, -100], [74, -60], [72, -16], [30, -30], [-20, -32], [-70, -22]], { f: B.f, s: B.s, so: [-10, -8], h: B.h, ho: [4, 4], l: B.l, lw: 1.7,
    clipFn: gg => { gg.strokeStyle = rgba(B.l, .35); gg.lineWidth = 2.5; for (let x = -100; x < 80; x += 14) { gg.beginPath(); gg.moveTo(x, -130); gg.lineTo(x + 6, -10); gg.stroke(); } } });
  cel(g, [[-104, -4], [-100, -34], [-30, -46], [40, -42], [78, -26], [76, 4], [30, -10], [-30, -14]], { f: B.f, s: B.s, so: [0, -6], l: B.l, lw: 1.7 });
  const pom = new Path2D(); pom.ellipse(-36 - slouch * 30, -134 + slouch * 10, 22, 20, 0, 0, TAU);
  cel(g, pom, { f: '#fff3e0', s: '#d8c8b0', so: [-4, -4], l: B.l, lw: 1.5 });
}

// —— a character: o = { x, y, s, face (1 right / -1 left), expr, mouth, open, look, lid, brow (E override), sweat, arms: 'rest'|'wave'|'point'|'notebook'|'phone'|'controller'|'shrug'|'hips', prop, tilt, glint, blush } ——
export function character(g, who, o) {
  const P = CAST[who];
  g.save(); g.translate(o.x, o.y); g.scale((o.face || 1) * o.s, o.s); if (o.tilt) g.rotate(o.tilt);
  const sl = { f: P.top.f, s: P.top.s, h: P.top.h, l: P.top.l };
  const A = o.arms || 'rest';
  // far arm (behind the body) for some poses
  if (A === 'wave') arm(g, P, [140, 210], [230, 120], [250, -10], sl, { prop: o.prop });
  torso(g, who, P);
  const E = { ...(o.E || {}) }; if (o.sweat) E.sweat = true; if (who !== 'INES') E.male = true;
  head80(g, P, { view: 'q', expr: o.expr || 'neutral', mouth: o.mouth, open: o.open, look: o.look, lid: o.lid, E, hair: HAIR[who], ponytail: false, headset: false, body: false,
    blush: o.blush, glasses: who === 'BASTIEN' ? { glint: o.glint || 0 } : null, light: [-1, -.8] });
  collar(g, who, P);
  if (who === 'MOMO') beanie(g, P, o.slouch || 0);
  if (who === 'INES') { g.strokeStyle = P.acc.f; g.lineWidth = 3.5 * LWK.k; g.beginPath(); g.ellipse(-58, 70, 9, 14, 0, 0, TAU); g.stroke(); }
  // near arm
  if (A === 'point') arm(g, P, [120, 220], [210, 250], [300, 170], sl, { point: true });
  else if (A === 'notebook') arm(g, P, [120, 220], [170, 300], [70, 250], sl, { prop: o.prop });
  else if (A === 'phone') arm(g, P, [120, 220], [180, 300], [90, 230], sl, { prop: o.prop });
  else if (A === 'controller') { arm(g, P, [-150, 230], [-140, 330], [-10, 290], sl, {}); arm(g, P, [140, 230], [150, 330], [50, 290], sl, { prop: o.prop }); }
  else if (A === 'shrug') { arm(g, P, [-160, 220], [-250, 300], [-260, 200], sl, {}); arm(g, P, [150, 220], [240, 300], [250, 200], sl, {}); }
  else if (A === 'hips') { arm(g, P, [150, 220], [250, 320], [160, 420], sl, {}); }
  g.restore();
}

// —— lip sync (mouth flaps on threes, 8 fps) ——
export function mouthFor(o, base = 'closed', happy = false) {
  if (o == null || o < .12) return base;
  if (o < .45) return 'talk';
  return happy ? 'smileopen' : 'oh';
}
