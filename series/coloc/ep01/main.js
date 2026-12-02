// La Coloc · ép. 1 « La facture d'élec » — 80s cel anime, BudgetLoyer series (1080×1920, 24 fps)
// Characters step on twos (12 fps), lip flaps on threes (8 fps); camera and light on ones. Picture → videotape/CRT pass (post.js), subtitles recorded on the tape.
import { canvas, W, H, cel, poly, path, line, rgba, mix, airbrush, vgrad, rng, hash, TAU, LWK } from './cel.js';
import { makePost } from './post.js';
import { skylinePlate } from './bg.js';
import { lamp } from './fx.js';
import { character, mouthFor, CAST, ACCENT } from './chars.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (x) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};
await Promise.all(['italic 900 60px Kanit', 'italic 800 60px Kanit', '600 50px "Barlow SC"', '700 50px "Barlow SC"', '800 50px "Barlow SC"', '800 50px "Baloo 2"', '400 50px Bungee'].map(f => document.fonts.load(f, 'ÉéèàçÀ€°²')));

export const DUR = 45.2;
const q2 = t => Math.floor(t * 12 + 1e-6) / 12;   // twos
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
const eo = u => 1 - Math.pow(1 - u, 3);
const back = (u, s = 1.7) => { u = clamp(u); return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); };
const lerp = (a, b, u) => a + (b - a) * u;

// —— dialogue ——
const VO = [
  { id: 'i1', who: 'INES', t: .35, subs: [[0, 4.3, "Les gars ! La facture d'électricité est arrivée : 80 € !"]] },
  { id: 'b1', who: 'BASTIEN', t: 4.85, subs: [[0, 1.75, 'Pas de panique, ya fohi.'], [1.75, 3.72, "J'ai compté les prises de chaque chambre."]] },
  { id: 'i2', who: 'INES', t: 8.75, subs: [[0, 1.73, 'Tu as compté mes prises ?!']] },
  { id: 'b2', who: 'BASTIEN', t: 10.65, subs: [[0, 2.22, 'Onze prises, Inès. Tu paies la moitié.']] },
  { id: 'i3', who: 'INES', t: 13.0, subs: [[0, 1.25, "C'est que ma guirlande !"], [1.25, 3.68, 'Et mon sèche-cheveux… et ma deuxième guirlande.']] },
  { id: 'm1', who: 'MOMO', t: 16.85, subs: [[0, 2.06, 'Moi, je verrai ça demain.']] },
  { id: 'b3', who: 'BASTIEN', t: 19.05, subs: [[0, 3.12, 'Momo. Ta console est allumée depuis mardi.']] },
  { id: 'i4', who: 'INES', t: 22.3, subs: [[0, 1.75, 'Et ton mini-frigo, Bastien ?'], [1.75, 3.39, 'Il ronronne toute la nuit !']] },
  { id: 'b4', who: 'BASTIEN', t: 25.9, subs: [[0, 1.45, 'Bon.'], [1.45, 5.0, 'On met la facture en frais commun sur BudgetLoyer, mode Foyer.'], [5.0, 6.55, 'Reste à choisir :'], [6.55, 9.47, 'parts égales… ou selon la taille des chambres.']] },
  { id: 'i5', who: 'INES', t: 35.55, subs: [[0, 1.5, 'Selon les chambres !'], [1.5, 3.78, "Et c'est qui, la plus grande chambre ?"]] },
  { id: 'm2', who: 'MOMO', t: 39.75, subs: [[0, 3.33, "Les parts égales, c'est correct aussi, hein."]] },
];
const NAME = { INES: 'INÈS', BASTIEN: 'BASTIEN', MOMO: 'MOMO' };
function talk(who, t) {
  for (const v of VO) {
    if (v.who !== who) continue;
    const d = DURS[v.id] ?? 2; if (t < v.t || t >= v.t + d) continue;
    const k = Math.floor(Math.floor((t - v.t) * 8) / 8 * 24), lp = LIPS[v.id];
    return lp ? (lp[k] ?? 0) : .4;
  }
  return null;
}
const blinkAt = (t, list) => list.some(b => t >= b && t < b + 1 / 8);

// —— painted plate: the salon at night (colour + emissive), painted once at 2× ——
const PS = 2, A = {};
{
  const [c, p] = canvas(W * PS, H * PS), [ec, pe] = canvas(W * PS, H * PS);
  p.scale(PS, PS); pe.scale(PS, PS); pe.fillStyle = '#000'; pe.fillRect(0, 0, W, H);
  vgrad(p, 0, 0, W, 1300, [[0, '#1e1638'], [.5, '#33224e'], [1, '#4a2e58']]);
  airbrush(p, 980, 560, 420, 520, '#ffb070', .22);           // wall lamp pool
  airbrush(p, 120, 900, 300, 420, '#ff6fb0', .10);
  // window: sky + skyline
  const WX = 130, WY = 200, WW = 820, WH = 820;
  p.save(); p.beginPath(); p.rect(WX, WY, WW, WH); p.clip();
  vgrad(p, WX, WY, WW, WH, [[0, '#0a0826'], [.45, '#22144a'], [.8, '#5a2266'], [1, '#8a2e6a']]);
  const R = rng(7); for (let i = 0; i < 120; i++) { p.fillStyle = rgba('#e8e0ff', .3 + R() * .5); p.beginPath(); p.arc(WX + R() * WW, WY + R() * WH * .5, R() < .1 ? 1.6 : .8, 0, TAU); p.fill(); }
  airbrush(p, WX + 640, WY + 150, 46, 46, '#fff4d8', 1, .25); airbrush(p, WX + 640, WY + 150, 140, 140, '#ffe0b0', .18);
  const sky = skylinePlate(1600, 560, 4, 'night');
  p.drawImage(sky.c, 0, 0, 1600, 560, WX - 200, WY + WH - 520, 1300, 520 * 1300 / 1600 * 1.2);
  pe.save(); pe.beginPath(); pe.rect(WX, WY, WW, WH); pe.clip(); pe.drawImage(sky.e, 0, 0, 1600, 560, WX - 200, WY + WH - 520, 1300, 520 * 1300 / 1600 * 1.2);
  const mg = pe.createRadialGradient(WX + 640, WY + 150, 0, WX + 640, WY + 150, 70); mg.addColorStop(0, rgba('#fff4d8', .9)); mg.addColorStop(1, rgba('#fff4d8', 0)); pe.fillStyle = mg; pe.fillRect(WX, WY, WW, WH); pe.restore();
  p.restore();
  // window frame + mullions
  const FR = { f: '#e9d6bc', s: '#a88e7a', h: '#fff4e4', l: '#5a3e3a', lw: 3 };
  for (const [x, y, w, h] of [[WX - 22, WY - 22, WW + 44, 26], [WX - 22, WY + WH - 4, WW + 44, 30], [WX - 22, WY - 22, 26, WH + 50], [WX + WW - 4, WY - 22, 26, WH + 50], [WX + WW / 2 - 10, WY, 20, WH], [WX, WY + WH * .42 - 9, WW, 18]])
    cel(p, poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), { ...FR, so: [-4, -4] });
  // curtains
  for (const [x0, dir] of [[WX - 60, 1], [WX + WW + 60, -1]]) {
    const pts = [[x0 - dir * 40, WY - 60], [x0 + dir * 90, WY - 60], [x0 + dir * 70, WY + 300], [x0 + dir * 110, WY + 700], [x0 + dir * 60, WY + WH + 120], [x0 - dir * 40, WY + WH + 120]];
    cel(p, pts, { f: '#b03a78', s: '#7a2256', sh: [[[x0 + dir * 10, WY - 60], [x0 + dir * 30, WY - 60], [x0 + dir * 20, WY + WH + 120], [x0, WY + WH + 120]]], l: '#3e0e2a', lw: 3 });
  }
  // fairy lights along the top of the window (Inès's garland): backlit dots
  const NEON = ['#ff3fa4', '#35e7ff', '#ffd23f', '#4dff9a', '#b36bff'];
  for (let i = 0; i <= 26; i++) {
    const x = WX - 30 + i * (WW + 60) / 26, y = WY - 40 + Math.sin(i / 26 * Math.PI * 3) * 26 + 30 * Math.sin(i / 26 * Math.PI);
    if (i) line(p, [[x - (WW + 60) / 26, WY - 40 + Math.sin((i - 1) / 26 * Math.PI * 3) * 26 + 30 * Math.sin((i - 1) / 26 * Math.PI)], [x, y]], '#2a1a2a', 2);
    lamp(p, pe, x, y + 8, 7, NEON[i % 5], .9);
  }
  // wall lamp (right) and a shelf with a plant
  cel(p, [[960, 470], [1050, 470], [1070, 560], [940, 560]], { f: '#ffe2a8', s: '#e0a860', so: [-6, -6], l: '#6a4020', lw: 3 });
  lamp(null, pe, 1005, 540, 40, '#ffb060', .8);
  cel(p, poly([[930, 1030], [1080, 1030], [1080, 1050], [930, 1050]]), { f: '#8a5a3a', s: '#5a3a22', so: [0, -4], l: '#2e1a0e', lw: 3 });
  cel(p, poly([[975, 960], [1035, 960], [1028, 1030], [982, 1030]]), { f: '#e07850', s: '#a84a32', so: [-5, -3], l: '#4a1a10', lw: 3 });
  for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .35; cel(p, [[1005, 965], [1005 + Math.cos(a - .15) * 70, 965 + Math.sin(a - .15) * 90], [1005 + Math.cos(a) * 110, 965 + Math.sin(a) * 120, 1], [1005 + Math.cos(a + .15) * 70, 965 + Math.sin(a + .15) * 90]], { f: '#3aa86a', s: '#1e6a44', so: [-4, -4], l: '#0e3a22', lw: 2.4 }); }
  // floor
  vgrad(p, 0, 1300, W, 620, [[0, '#5a3428'], [1, '#2e1a16']]);
  for (let k = 0; k < 9; k++) line(p, [[0, 1330 + k * k * 8 + k * 20], [W, 1330 + k * k * 8 + k * 20]], rgba('#1e100c', .5), 2);
  A.plate = c; A.plateE = ec;
}

// —— camera ——
let CAM = [540, 960, 1];
function cam(cx, cy, z, shake = 0, t = 0) {
  CAM = [cx, cy, z];
  let sx = 0, sy = 0; if (shake) { const f = Math.floor(t * 24); sx = (hash(f) - .5) * shake * 2; sy = (hash(f + 77) - .5) * shake * 2; }
  for (const x of [g, e]) x.setTransform(z, 0, 0, z, W / 2 - cx * z + sx, H / 2 - cy * z + sy);
  LWK.k = 1 / Math.max(1, z * .8);
}
const lc = (t, a, b, A_, B_) => { const u = eio(seg(t, a, b)); return [lerp(A_[0], B_[0], u), lerp(A_[1], B_[1], u), lerp(A_[2], B_[2], u)]; };
function plate() { g.drawImage(A.plate, 0, 0, W, H); e.drawImage(A.plateE, 0, 0, W, H); }
function both(fn) { fn(g); e.save(); e.filter = 'brightness(0)'; fn(e); e.restore(); }   // stamp cels black on the glow layer

// —— props (cels) ——
function sofaBack() { both(x => cel(x, [[-200, 1200], [-160, 1170], [1240, 1170], [1280, 1200], [1280, 1500], [-200, 1500]], { f: '#6a3a72', s: '#46224e', so: [0, -18], h: '#9a62a2', ho: [0, 6], l: '#24102a', lw: 3,
  clipFn: gg => { gg.strokeStyle = rgba('#24102a', .6); gg.lineWidth = 3; for (const xx of [300, 820]) { gg.beginPath(); gg.moveTo(xx, 1180); gg.lineTo(xx + 10, 1500); gg.stroke(); } } })); }
function sofaFront() {
  both(x => {
    cel(x, [[-200, 1470], [1280, 1470], [1280, 1530], [-200, 1530]], { f: '#84508c', s: '#5a3062', so: [0, -10], h: '#b07ab8', ho: [0, 4], l: '#24102a', lw: 3 });
    cel(x, poly([[-200, 1530], [1280, 1530], [1280, 1870], [-200, 1870]]), { f: '#5a2e62', s: '#3a1a40', so: [0, -14], l: '#1a0a1e', lw: 3 });
    cel(x, poly([[-200, 1870], [1280, 1870], [1280, 1960], [-200, 1960]]), { f: '#2e1a16', l: '#1a0a0a', lw: 2 });
  });
}
function table(t, o = {}) {
  both(x => {
    cel(x, poly([[60, 1700], [1020, 1700], [1060, 1760], [20, 1760]]), { f: '#9a6a44', s: '#6a4428', h: '#c89a6a', ho: [0, 3], so: [0, -6], l: '#2e1a0e', lw: 3 });
    cel(x, poly([[20, 1760], [1060, 1760], [1060, 1800], [20, 1800]]), { f: '#6a4428', l: '#2e1a0e', lw: 3 });
    cel(x, poly([[60, 1800], [100, 1800], [100, 1920], [60, 1920]]), { f: '#5a3a22', l: '#2e1a0e', lw: 3 });
    cel(x, poly([[980, 1800], [1020, 1800], [1020, 1920], [980, 1920]]), { f: '#5a3a22', l: '#2e1a0e', lw: 3 });
    // console box with its LED, mug, bill
    cel(x, poly([[640, 1660], [860, 1660], [880, 1712], [620, 1712]]), { f: '#2a2a34', s: '#16161d', so: [0, -6], h: '#5c5c70', ho: [0, 2], l: '#08080c', lw: 3 });
    cel(x, [[200, 1650], [262, 1650], [258, 1712], [204, 1712]], { f: '#f4f0e8', s: '#c0b8ac', so: [-6, 0], l: '#4a4238', lw: 3 });
  });
  lamp(g, e, 840, 1686, 6, '#4dff9a', .9 + .1 * Math.sin(t * 6));
}
function bill(x, y, s, a, o = {}) {   // the electricity bill (example amount)
  for (const c of [g]) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    cel(c, poly([[-150, -200], [150, -200], [150, 200], [-150, 200]]), { f: '#fbf8f1', s: '#d8d0c4', so: [-8, -8], l: '#4a4238', lw: 3 });
    cel(c, poly([[-150, -200], [150, -200], [150, -130], [-150, -130]]), { f: '#ffd23f', l: '#4a4238', lw: 3 });
    tx(c, 'FACTURE', 0, -165, '800 40px "Barlow SC"', '#2a1a10');
    tx(c, 'ÉLECTRICITÉ', 0, -90, '700 36px "Barlow SC"', '#2a1a10');
    for (let k = 0; k < 4; k++) { c.fillStyle = '#d8d0c4'; c.fillRect(-110, -40 + k * 30, 220 - k * 30, 10); }
    tx(c, '80,00 €', 0, 110, '800 76px "Barlow SC"', '#e0304a');
    tx(c, 'montant d\'exemple', 0, 168, '600 24px "Barlow SC"', '#6a5a4a');
    c.restore();
  }
}
function tx(c, s, x, y, font, fill, o = {}) {
  c.save(); c.font = font; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (o.ow) { c.strokeStyle = o.oc || '#120a1e'; c.lineWidth = o.ow; c.strokeText(s, x, y); }
  c.fillStyle = fill; c.fillText(s, x, y); c.restore();
}

// —— cast in the salon (world coordinates) ——
const POS = { INES: { x: 250, y: 760, s: 1.45, face: 1 }, BASTIEN: { x: 845, y: 745, s: 1.45, face: -1 }, MOMO: { x: 560, y: 1085, s: 1.35, face: 1 } };
const BL = { INES: [2.4, 7.3, 11.8, 18.2, 27.6, 34.1, 41.9], BASTIEN: [3.1, 9.6, 14.6, 21.3, 24.8, 33.2, 38.2, 42.6], MOMO: [5.5, 12.7, 20.2, 26.5, 31.1, 37.4] };
function C(who, t, o = {}) {
  const tq = q2(t), m = talk(who, t), P = POS[who];
  const happy = who === 'INES' && (o.happy ?? true);
  const bob = Math.round(Math.sin(tq * (who === 'MOMO' ? 1.6 : 2.4) + (who === 'BASTIEN' ? 1 : 0)) * 3);
  const base = { ...P, y: P.y + bob, expr: o.expr || 'neutral', look: o.look, lid: o.lid, open: blinkAt(tq, BL[who]) ? 0 : o.open, sweat: o.sweat, arms: o.arms, prop: o.prop, glint: o.glint, slouch: o.slouch, blush: o.blush,
    tilt: (o.tilt || 0) + (m != null ? (m - .3) * .04 : 0), E: o.E };
  base.mouth = m != null ? mouthFor(m, 'closed', happy) : (o.mouth || undefined);
  return { ...base, ...(o.pos || {}) };
}
const notebook = (g_, wr, a) => { g_.save(); g_.translate(wr[0] - 10, wr[1] - 70); g_.rotate(-.15); cel(g_, poly([[-60, -80], [60, -80], [60, 80], [-60, 80]]), { f: '#fff6c8', s: '#d8c890', so: [-6, -6], l: '#4a3a10', lw: 2.4 }); for (let k = 0; k < 5; k++) line(g_, [[-46, -50 + k * 26], [46, -50 + k * 26]], '#8ab0e0', 2); g_.restore(); };
const phoneProp = (g_, wr, a) => { g_.save(); g_.translate(wr[0] - 6, wr[1] - 60); g_.rotate(-.1); cel(g_, poly([[-34, -64], [34, -64], [34, 64], [-34, 64]]), { f: '#2a2a34', l: '#08080c', lw: 2.4 }); g_.fillStyle = '#20e388'; g_.fillRect(-28, -56, 56, 112); g_.restore(); };
const pad = (g_, wr, a) => { g_.save(); g_.translate(wr[0] - 20, wr[1] - 10); cel(g_, [[-60, -20], [60, -20], [70, 16], [30, 30], [-30, 30], [-70, 16]], { f: '#3a3a48', s: '#22222c', so: [0, -6], l: '#0a0a10', lw: 2.4 }); g_.restore(); };
function cast(t, o = {}) {
  const I = C('INES', t, o.INES || {}), B = C('BASTIEN', t, o.BASTIEN || {}), M = C('MOMO', t, o.MOMO || {});
  both(x => character(x, 'INES', I)); both(x => character(x, 'BASTIEN', B));
  sofaBack();
  both(x => character(x, 'MOMO', M));
  sofaFront(); table(t);
}

// —— overlays drawn on the tape layer (screen coordinates) ——
function card(c, x, y, w, h, fill = 'rgba(16,10,30,.86)', edge = '#35e7ff') {
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, 18); c.fillStyle = fill; c.fill(); c.strokeStyle = edge; c.lineWidth = 4; c.stroke(); c.restore();
}
function chromeText(c, s, x, y, size) {
  c.save(); c.font = `italic 900 ${size}px Kanit`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  c.strokeStyle = '#ff3fa4'; c.lineWidth = size * .2; c.strokeText(s, x + 6, y + 6);
  c.strokeStyle = '#140a24'; c.lineWidth = size * .14; c.strokeText(s, x, y);
  const gr = c.createLinearGradient(0, y - size * .8, 0, y + size * .1);
  gr.addColorStop(0, '#7fe8ff'); gr.addColorStop(.46, '#ffffff'); gr.addColorStop(.5, '#6a3a9a'); gr.addColorStop(.75, '#ff6fb0'); gr.addColorStop(1, '#ffd23f');
  c.fillStyle = gr; c.fillText(s, x, y); c.restore();
}
function title(c, t) {
  if (t < 4.65) {
    const k = t < .05 ? 1 : 1;   // complete from frame 0
    chromeText(c, 'LA COLOC', W / 2, 330, 168);
    tx(c, '· ÉPISODE 1 ·', W / 2, 400, '700 46px "Barlow SC"', '#fff0a0', { ow: 9 });
    card(c, 110, 450, 860, 190, 'rgba(16,10,30,.84)', '#ffd23f');
    tx(c, "Facture d'élec : 80 €.", W / 2, 510, '800 64px "Barlow SC"', '#ffffff');
    tx(c, 'Qui paie quoi ?', W / 2, 590, '800 64px "Barlow SC"', '#ffd23f');
    tx(c, '(tague ton coloc)', W / 2, 690, '700 44px "Barlow SC"', '#ffffff', { ow: 9 });
  } else {
    c.save(); c.beginPath(); c.roundRect(40, 150, 300, 64, 14); c.fillStyle = 'rgba(16,10,30,.8)'; c.fill(); c.strokeStyle = '#ff3fa4'; c.lineWidth = 3; c.stroke(); c.restore();
    tx(c, 'LA COLOC · ÉP. 1', 190, 183, 'italic 800 34px Kanit', '#ffffff');
  }
}
// cut points (subtitles yield at cuts)
const CUTS = [4.65, 8.6, 10.5, 12.9, 16.75, 18.95, 22.2, 25.75, 35.45, 39.6, 43.2];
function wrap(c, s, maxW) { const words = s.split(' '), out = []; let cur = ''; for (const w_ of words) { const tr = cur ? cur + ' ' + w_ : w_; if (c.measureText(tr).width > maxW && cur) { out.push(cur); cur = w_; } else cur = tr; } if (cur) out.push(cur); return out; }
function subSpans() {
  const S = [];
  for (const v of VO) for (const [a, b, s] of v.subs) S.push({ id: v.id + '_' + a, who: v.who, s, a: v.t + a - .05, b: v.t + b + .25 });
  S.forEach((x, i) => { if (S[i + 1]) x.b = Math.min(x.b, S[i + 1].a); });
  return S;
}
const SPANS = subSpans();
const SUB_Y = 1440;
function subs(c, t) {
  const v = SPANS.find(s => t >= s.a && t < s.b); if (!v) return;
  c.save(); c.font = '700 58px "Barlow SC"'; const lines = wrap(c, v.s, 900); c.restore();
  const pop = back(seg(q2(t), v.a, v.a + .12), 2), y0 = SUB_Y - (lines.length - 1) * 68;
  c.save(); c.translate(W / 2, y0 - 70); c.scale(pop, pop);
  c.font = '800 30px "Barlow SC"'; const nw = c.measureText(NAME[v.who]).width + 36;
  c.beginPath(); c.roundRect(-nw / 2, -24, nw, 48, 12); c.fillStyle = ACCENT[v.who]; c.fill(); c.strokeStyle = '#120a1e'; c.lineWidth = 4; c.stroke();
  tx(c, NAME[v.who], 0, 1, '800 30px "Barlow SC"', '#120a1e');
  c.restore();
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
  lines.forEach((l, k) => tx(c, l, W / 2, y0 + k * 68, '700 58px "Barlow SC"', '#fff0a0', { ow: 11 }));
  c.restore();
}
window.TEXTS = t => {
  const out = [];
  const v = SPANS.find(s => t >= s.a && t < s.b);
  if (v) out.push({ id: v.id, text: v.s, x0: 70, y0: 1300, x1: 1010, y1: 1500 });
  if (t < 4.65) out.push({ id: 'title', text: "LA COLOC ÉPISODE 1 Facture d'élec : 80 €. Qui paie quoi ? (tague ton coloc)", x0: 100, y0: 200, x1: 980, y1: 720 });
  for (const o of OVT) if (t >= o.a && t < o.b) out.push({ id: o.id, text: o.text, x0: 60, y0: 300, x1: 1020, y1: 1300, pass: o.pass });
  return out;
};
const OVT = [];   // overlay texts for readcheck (filled below)
const ovt = (id, a, b, text, pass = false) => OVT.push({ id, a, b, text, pass });

// —— insert & overlay cards ——
function popIn(t, a, d = .25) { return back(seg(q2(t), a, a + d), 2); }
function stamp(c, s, x, y, t, a, col = '#e0304a', rot = -.12, size = 70) {
  if (t < a) return; const k = 1 + 1.6 * (1 - eo(seg(t, a, a + .16)));
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.globalAlpha = seg(t, a, a + .08);
  c.font = `800 ${size}px "Barlow SC"`; const w = c.measureText(s).width + 50;
  c.beginPath(); c.roundRect(-w / 2, -size * .7, w, size * 1.4, 12); c.strokeStyle = col; c.lineWidth = 8; c.stroke();
  tx(c, s, 0, 4, `800 ${size}px "Barlow SC"`, col); c.restore();
}
ovt('tally', 6.55, 8.6, 'PRISES COMPTÉES PAR BASTIEN INÈS 11 BASTIEN 4 MOMO 3', true);
function tallyCard(c, t) {
  const s = popIn(t, 6.55); if (s <= 0) return;
  c.save(); c.translate(W / 2, 760); c.scale(s, s); c.rotate(-.04);
  cel(c, poly([[-330, -300], [330, -300], [330, 300], [-330, 300]]), { f: '#fff6c8', s: '#d8c890', so: [-10, -10], l: '#4a3a10', lw: 4 });
  for (let k = 0; k < 9; k++) line(c, [[-300, -200 + k * 60], [300, -200 + k * 60]], '#8ab0e0', 2);
  line(c, [[-250, -300], [-250, 300]], '#e08080', 3);
  tx(c, 'PRISES (par Bastien)', 20, -245, '800 46px "Barlow SC"', '#2a1a10');
  const rows = [['INÈS', 11, '#c0337e'], ['BASTIEN', 4, '#a87420'], ['MOMO', 3, '#11786e']];
  rows.forEach(([n, k, col], i) => {
    const y = -130 + i * 150, shown = Math.floor(clamp((t - 6.75 - i * .35) * 14, 0, k));
    tx(c, n, -230, y, '800 48px "Barlow SC"', col, { align: 'left' });
    for (let j = 0; j < shown; j++) { const grp = Math.floor(j / 5), r = j % 5; if (r === 4) line(c, [[-10 + grp * 100 - 6, y + 30], [-10 + grp * 100 + 70, y - 30]], '#2a1a10', 5); else line(c, [[-10 + grp * 100 + r * 17, y - 34], [-6 + grp * 100 + r * 17, y + 34]], '#2a1a10', 5); }
  });
  c.restore();
}
ovt('half', 11.9, 12.9, '11 PRISES = 50 %');
function iconsInes(c, t) {   // what Inès plugs in
  const items = [[13.1, 'GUIRLANDE', 250, 520, 'garland'], [14.3, 'SÈCHE-CHEVEUX', 790, 760, 'dryer'], [15.85, 'GUIRLANDE N°2', 300, 1000, 'garland']];
  for (const [a, lab, x, y, kind] of items) {
    const s = popIn(t, a); if (s <= 0) continue;
    c.save(); c.translate(x, y); c.scale(s, s);
    card(c, -200, -120, 400, 240, 'rgba(16,10,30,.86)', '#ff5aa5');
    if (kind === 'garland') { line(c, [[-150, -40], [-60, 10], [40, -20], [150, 20]], '#2a1a2a', 4); ['#ff3fa4', '#35e7ff', '#ffd23f', '#4dff9a', '#b36bff'].forEach((col, i) => { const px = -150 + i * 75, py = -40 + [0, 40, 25, 10, 40][i]; c.fillStyle = col; c.beginPath(); c.arc(px, py + 16, 14, 0, TAU); c.fill(); }); }
    else { cel(c, [[-110, -60], [40, -70], [70, -30], [40, 10], [-110, 0]], { f: '#ff8ab8', s: '#c0337e', so: [0, -8], l: '#5c1238', lw: 3 }); cel(c, poly([[-40, 0], [0, 0], [-10, 70], [-40, 70]]), { f: '#ff8ab8', l: '#5c1238', lw: 3 }); for (let k = 0; k < 3; k++) line(c, [[80, -50 + k * 20], [140, -56 + k * 22]], '#fff0a0', 4); }
    tx(c, lab, 0, 80, '800 40px "Barlow SC"', '#ffffff');
    c.restore();
  }
}
ovt('ic1', 13.1, 16.75, 'GUIRLANDE SÈCHE-CHEVEUX GUIRLANDE N°2', true);

// full-screen inserts (drawn on g/e in screen coordinates)
function insertBg(col1, col2) { g.setTransform(1, 0, 0, 1, 0, 0); e.setTransform(1, 0, 0, 1, 0, 0); vgrad(g, 0, 0, W, H, [[0, col1], [1, col2]]); const R = rng(3); for (let i = 0; i < 14; i++) { const x = R() * W, y = R() * H, r = 40 + R() * 90, col = ['#ff3fa4', '#35e7ff', '#ffd23f'][i % 3]; airbrush(g, x, y, r, r, col, .12); airbrush(e, x, y, r * .6, r * .6, col, .1); } }
function sweep(t, a, b) { const u = seg(t, a, b); if (u <= 0 || u >= 1) return; g.save(); g.globalCompositeOperation = 'source-atop'; const x = lerp(-400, W + 400, u); const gr = g.createLinearGradient(x - 120, 0, x + 120, 0); gr.addColorStop(0, rgba('#ffffff', 0)); gr.addColorStop(.5, rgba('#ffffff', .22)); gr.addColorStop(1, rgba('#ffffff', 0)); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
function shotBill(t) {   // 2.6 – 4.65
  insertBg('#2a1a4a', '#4a2058');
  const wob = Math.sin(q2(t) * 9) * .04;
  bill(W / 2, 1010, 1.45, -.06 + wob);
  e.fillStyle = '#000'; e.fillRect(W / 2 - 260, 690, 520, 640);
  sweep(t, 2.9, 3.8);
}
function shotConsole(t) {   // 20.4 – 22.2
  insertBg('#0e1a2e', '#1a2a4a');
  g.save(); g.translate(W / 2, 1000); g.scale(2.2, 2.2);
  cel(g, poly([[-200, -40], [200, -40], [230, 60], [-230, 60]]), { f: '#2a2a34', s: '#16161d', so: [0, -10], h: '#5c5c70', ho: [0, 4], l: '#08080c', lw: 3 });
  cel(g, poly([[-230, 60], [230, 60], [230, 90], [-230, 90]]), { f: '#1a1a22', l: '#08080c', lw: 3 });
  for (let k = 0; k < 6; k++) line(g, [[-150 + k * 20, -20], [-150 + k * 20, 40]], '#3a3a48', 3);
  g.restore();
  lamp(g, e, W / 2 + 380, 1000, 14, '#4dff9a', 1);
  e.fillStyle = 'rgba(0,0,0,0)';
}
ovt('cons', 20.4, 22.2, 'ALLUMÉE DEPUIS MARDI');
function shotFridge(t) {   // 24.1 – 25.75
  insertBg('#1a1238', '#2e1a48');
  const sh = Math.floor(t * 24) % 2 ? 3 : -3;
  g.save(); g.translate(W / 2 + sh, 1000); g.scale(2, 2);
  cel(g, poly([[-150, -200], [150, -200], [150, 200], [-150, 200]]), { f: '#e8eef8', s: '#a8b4cc', so: [-14, -10], h: '#ffffff', ho: [4, 4], l: '#2e3a58', lw: 3 });
  line(g, [[-150, -60], [150, -60]], '#2e3a58', 3); cel(g, poly([[100, -40], [116, -40], [116, 40], [100, 40]]), { f: '#8a96b0', l: '#2e3a58', lw: 2 });
  cel(g, poly([[-100, -170], [60, -170], [60, -110], [-100, -110]]), { f: '#ffd23f', l: '#5a3c08', lw: 2.4 });
  g.restore();
  for (let k = 0; k < 3; k++) { const off = ((t * 3 + k / 3) % 1); line(g, [[W / 2 - 360 - off * 60, 900 + k * 90], [W / 2 - 400 - off * 60, 940 + k * 90]], rgba('#fff0a0', 1 - off), 6); line(g, [[W / 2 + 360 + off * 60, 900 + k * 90], [W / 2 + 400 + off * 60, 940 + k * 90]], rgba('#fff0a0', 1 - off), 6); }
}
ovt('frig', 24.1, 25.75, 'RRRRRR…', true);
function shotPhone(t) {   // 28.9 – 31.4: the one app shot (≤ 2.5 s)
  insertBg('#122a2a', '#1a3a3a');
  const s = popIn(t, 28.9, .3);
  g.save(); g.translate(W / 2, 820); g.scale(s * .88, s * .88); g.rotate(-.04);
  cel(g, poly([[-280, -520], [280, -520], [280, 520], [-280, 520]]), { f: '#2a2a34', s: '#16161d', so: [-10, -10], l: '#08080c', lw: 4 });
  g.fillStyle = '#fbf8f1'; g.fillRect(-250, -480, 500, 960);
  g.fillStyle = '#20b878'; g.fillRect(-250, -480, 500, 130);
  tx(g, 'BudgetLoyer', 0, -440, '800 50px "Baloo 2"', '#ffffff'); tx(g, 'Mode Foyer', 0, -385, '700 38px "Baloo 2"', '#eafff4');
  tx(g, 'Frais commun', 0, -270, '700 40px "Baloo 2"', '#5a5a6a');
  g.fillStyle = '#eef8f2'; g.beginPath(); g.roundRect(-220, -220, 440, 150, 20); g.fill();
  tx(g, '⚡ Électricité', -190, -175, '800 42px "Baloo 2"', '#2a2a34', { align: 'left' }); tx(g, '80,00 €', 190, -115, '800 54px "Baloo 2"', '#20b878', { align: 'right' });
  tx(g, 'Membres du foyer', 0, 0, '700 38px "Baloo 2"', '#5a5a6a');
  [['Inès', '#ff5aa5'], ['Bastien', '#e0a83a'], ['Momo', '#1fb4a2']].forEach(([n, col], i) => { const y = 90 + i * 110, a = seg(t, 29.3 + i * .2, 29.5 + i * .2); if (a <= 0) return; g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(-170, y, 34, 0, TAU); g.fill(); tx(g, n[0], -170, y + 2, '800 36px "Baloo 2"', '#ffffff'); tx(g, n, -110, y, '700 44px "Baloo 2"', '#2a2a34', { align: 'left' }); g.globalAlpha = 1; });
  g.restore();
  e.fillStyle = '#000'; e.fillRect(W / 2 - 270, 350, 540, 940);
}
ovt('app', 28.9, 31.4, 'BudgetLoyer Mode Foyer Frais commun Électricité 80,00 € Membres du foyer Inès Bastien Momo', true);
// the choice card: two real ways to split (example figures from Selectra)
function choiceCard(c, t, reveal) {
  const s = popIn(t, 31.5, .3); if (s <= 0) return;
  c.save(); c.translate(W / 2, 800); c.scale(s, s); c.translate(-W / 2, -800);
  card(c, 60, 300, 960, 1000, 'rgba(16,10,30,.9)', '#ffd23f');
  tx(c, 'SUR UN AN : 960 € (exemple)', W / 2, 380, '800 50px "Barlow SC"', '#ffffff');
  const L = seg(t, 32.0, 32.2), R = seg(t, 33.6, 33.8);
  c.globalAlpha = L; card(c, 100, 440, 400, 620, 'rgba(53,231,255,.12)', '#35e7ff');
  tx(c, 'PARTS', 300, 510, '800 52px "Barlow SC"', '#35e7ff'); tx(c, 'ÉGALES', 300, 568, '800 52px "Barlow SC"', '#35e7ff');
  for (let k = 0; k < 3; k++) tx(c, '320 €', 300, 680 + k * 120, '800 64px "Barlow SC"', '#ffffff');
  c.globalAlpha = R; card(c, 580, 440, 400, 620, 'rgba(255,90,165,.12)', '#ff5aa5');
  tx(c, 'SELON LES', 780, 510, '800 52px "Barlow SC"', '#ff5aa5'); tx(c, 'CHAMBRES', 780, 568, '800 52px "Barlow SC"', '#ff5aa5');
  const rows = [['11 m²', '264 €', 'INÈS'], ['13 m²', '312 €', 'BASTIEN'], ['16 m²', '384 €', 'MOMO']];
  rows.forEach(([m2, eur, who], k) => {
    const y = 680 + k * 120;
    tx(c, m2, 690, y, '700 46px "Barlow SC"', '#ffd6e8'); tx(c, eur, 870, y, '800 56px "Barlow SC"', '#ffffff');
    if (reveal) { const a = seg(t, reveal + k * .35, reveal + k * .35 + .12); if (a > 0) { c.save(); c.globalAlpha = a * R; tx(c, who, 780, y + 46, '800 30px "Barlow SC"', ACCENT[['INES', 'BASTIEN', 'MOMO'][k]]); c.restore(); } }
  });
  if (reveal && t > reveal + .9) { c.globalAlpha = 1; c.save(); c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.roundRect(600, 866, 360, 136, 16); c.stroke(); c.restore(); }
  c.globalAlpha = 1;
  tx(c, 'Calcul d\'exemple de Selectra (août 2026)', W / 2, 1120, '600 34px "Barlow SC"', '#d8d0f0');
  tx(c, 'L\'appli garde la facture commune ; la règle, c\'est vous.', W / 2, 1180, '600 32px "Barlow SC"', '#d8d0f0');
  c.restore();
}
ovt('choice', 31.5, 35.45, 'SUR UN AN : 960 € (exemple) PARTS ÉGALES 320 € 320 € 320 € SELON LES CHAMBRES 11 m² 264 € 13 m² 312 € 16 m² 384 €');
ovt('choice2', 37.0, 39.6, 'INÈS BASTIEN MOMO', true);
ovt('src', 31.5, 35.45, "Calcul d'exemple de Selectra (août 2026) L'appli garde la facture commune ; la règle, c'est vous.", true);
function endCard(c, t) {   // 43.2 – 45.2
  const s = popIn(t, 43.25, .3);
  c.save(); c.translate(W / 2, 640); c.scale(s, s); c.rotate(-.04);
  tx(c, 'BUDGETLOYER', 8, 8, '400 104px Bungee', '#ff3fa4', { ow: 18 }); tx(c, 'BUDGETLOYER', 0, 0, '400 104px Bungee', '#fff3d6', { ow: 18 });
  tx(c, '.COM', 0, 110, '400 74px Bungee', '#ffd23f', { ow: 14 });
  c.restore();
  const s2 = popIn(t, 43.6, .3);
  c.save(); c.translate(W / 2, 1040); c.scale(s2, s2);
  card(c, -440, -150, 880, 300, 'rgba(16,10,30,.88)', '#35e7ff');
  tx(c, 'Toi : parts égales', 0, -70, '800 62px "Barlow SC"', '#ffffff'); tx(c, 'ou selon les chambres ?', 0, 0, '800 62px "Barlow SC"', '#ffffff');
  tx(c, 'Tague ton coloc 👇', 0, 86, '800 54px "Barlow SC"', '#ffd23f');
  c.restore();
}
ovt('end', 43.25, 45.2, 'BUDGETLOYER.COM Toi : parts égales ou selon les chambres ? Tague ton coloc', true);

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.15, 'paper'); ev(2.6, 'whoosh'); ev(2.62, 'paper'); ev(4.65, 'whoosh'); ev(6.55, 'pop'); for (let i = 0; i < 18; i++) ev(6.75 + i / 14 + Math.floor(i / 11) * .35, 'tick');
ev(8.75, 'impact'); ev(11.9, 'stamp'); ev(13.1, 'pop'); ev(14.3, 'pop'); ev(15.85, 'pop'); ev(16.75, 'whoosh');
ev(20.4, 'whoosh'); ev(20.6, 'beep'); ev(22.2, 'whoosh'); ev(24.1, 'hum', { d: 1.6 }); ev(25.75, 'whoosh');
ev(28.9, 'ding'); ev(31.5, 'pop'); ev(32.0, 'tick'); ev(33.6, 'tick'); ev(37.0, 'pop'); ev(37.3, 'tick'); ev(37.65, 'tick'); ev(38.0, 'tick'); ev(38.3, 'boing');
ev(39.35, 'silence'); ev(40.0, 'gulp'); ev(43.25, 'logo'); ev(43.6, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  ov.setTransform(1, 0, 0, 1, 0, 0); ov.clearRect(0, 0, W, H);
  let over = {};
  const ines = { expr: 'smileopen' }, look = (x, y) => [x, y];
  if (t < 2.6) {   // wide: Inès waves the bill
    cam(...lc(t, 0, 2.6, [540, 1000, 1.06], [520, 980, 1.12]));
    plate();
    cast(t, { INES: { expr: 'smile', arms: 'wave', prop: (c, wr, a) => { c.save(); c.translate(wr[0] + 10, wr[1] - 70); c.rotate(.2 + Math.sin(q2(t) * 10) * .15); c.scale(.4, .4); cel(c, poly([[-150, -200], [150, -200], [150, 200], [-150, 200]]), { f: '#fbf8f1', l: '#4a4238', lw: 6 }); c.fillStyle = '#ffd23f'; c.fillRect(-148, -198, 296, 66); c.restore(); } },
      BASTIEN: { look: [-.6, 0], arms: 'notebook', prop: notebook }, MOMO: { lid: .55, look: [.2, .5], arms: 'controller', prop: pad } });
    over = { power: 1 };
  } else if (t < 4.65) shotBill(t);
  else if (t < 8.6) {   // Bastien, methodical (notebook insert 6.55–8.6)
    cam(...lc(t, 4.65, 8.6, [810, 860, 2.0], [815, 850, 2.1])); plate();
    cast(t, { BASTIEN: { expr: 'neutral', look: [-.2, -.1], lid: .2, arms: 'notebook', prop: notebook, glint: t > 5.1 && t < 5.6 ? 1 : 0 }, INES: { expr: 'neutral' }, MOMO: { lid: .55 } });
    if (t > 6.55) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,6,20,.55)'; g.fillRect(0, 0, W, H); tallyCard(g, t); }
  } else if (t < 10.5) {   // Inès outraged (impact frame on "?!")
    const imp = t >= 8.75 && t < 8.75 + 2 / 24;
    cam(...lc(t, 8.6, 10.5, [290, 830, 2.3], [290, 820, 2.15]), t < 9.1 ? 14 : 0, t); plate();
    cast(t, { INES: { expr: 'surprised', look: [.5, 0], arms: 'point', happy: false, E: { brow: [6, -4, 2] } }, BASTIEN: {}, MOMO: {} });
    if (imp) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'difference'; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; line(g, [[W / 2 + Math.cos(a) * 300, 800 + Math.sin(a) * 300], [W / 2 + Math.cos(a) * 1400, 800 + Math.sin(a) * 1400]], '#120a1e', 6); } }
  } else if (t < 12.9) {   // Bastien: "11 prises, tu paies la moitié"
    cam(...lc(t, 10.5, 12.9, [830, 850, 2.1], [830, 840, 2.25])); plate();
    cast(t, { BASTIEN: { expr: 'smile', look: [-.4, 0], lid: .25, arms: 'point', glint: t > 11.9 && t < 12.3 ? 1 : 0 }, INES: {}, MOMO: {} });
    stamp(ov, '11 PRISES = 50 %', W / 2, 640, t, 11.9);
  } else if (t < 16.75) {   // Inès defends her plugs
    cam(...lc(t, 12.9, 16.75, [300, 860, 1.9], [310, 840, 2.05])); plate();
    cast(t, { INES: { expr: 'smileopen', look: [.3, -.2], arms: 'shrug', blush: .5, E: { brow: [-6, 2, 3] } }, BASTIEN: {}, MOMO: {} });
    iconsInes(ov, t);
  } else if (t < 18.95) {   // Momo, half asleep on the sofa
    cam(...lc(t, 16.75, 18.95, [560, 1180, 2.1], [560, 1170, 2.2])); plate();
    cast(t, { MOMO: { expr: 'neutral', lid: .62, look: [0, .4], arms: 'controller', prop: pad, slouch: .5 } });
    g.setTransform(1, 0, 0, 1, 0, 0); airbrush(g, W / 2, 1900, 900, 500, '#35e7ff', .12); airbrush(e, W / 2, 1900, 700, 400, '#35e7ff', .12);
  } else if (t < 22.2) {   // Bastien turns on Momo, then the console insert
    if (t < 20.4) { cam(...lc(t, 18.95, 20.4, [700, 950, 1.5], [690, 940, 1.6])); plate(); cast(t, { BASTIEN: { expr: 'neutral', lid: .4, look: [-.5, .5], arms: 'point' }, MOMO: { lid: .5, look: [.4, -.3], arms: 'controller', prop: pad }, INES: { expr: 'smile', look: [.5, .4] } }); }
    else { shotConsole(t); stamp(ov, 'ALLUMÉE DEPUIS MARDI', W / 2, 680, t, 20.6, '#4dff9a', -.06, 64); }
  } else if (t < 25.75) {   // Inès strikes back, fridge insert
    if (t < 24.1) { cam(...lc(t, 22.2, 24.1, [300, 850, 2.0], [290, 850, 2.15])); plate(); cast(t, { INES: { expr: 'smileopen', look: [.6, 0], arms: 'point', E: { brow: [5, -4, 2] } }, BASTIEN: {}, MOMO: {} }); }
    else { shotFridge(t); const wg = Math.floor(t * 12) % 2 ? 4 : -4; tx(ov, 'rrrrrrr…', W / 2 + wg, 520, 'italic 800 90px Kanit', '#fff0a0', { ow: 14 }); }
  } else if (t < 35.45) {   // Bastien sighs → app → the choice
    if (t < 28.9) { cam(...lc(t, 25.75, 28.9, [700, 960, 1.35], [760, 900, 1.6])); plate(); cast(t, { BASTIEN: { expr: 'neutral', lid: .55, look: [0, .3], arms: t > 27.6 ? 'phone' : 'rest', prop: phoneProp, E: { brow: [-4, 4, 1] } }, INES: { look: [.5, .1] }, MOMO: { lid: .6 } }); }
    else if (t < 31.4) shotPhone(t);
    else { cam(540, 980, 1.1); plate(); cast(t, { BASTIEN: { look: [-.5, 0] }, INES: { look: [.5, 0] }, MOMO: { lid: .5 } }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,6,20,.5)'; g.fillRect(0, 0, W, H); choiceCard(ov, t, 0); }
  } else if (t < 39.6) {   // Inès, sly → everyone turns to Momo (card with names)
    if (t < 37.0) { cam(...lc(t, 35.45, 37.0, [290, 840, 2.0], [300, 830, 2.2])); plate(); cast(t, { INES: { expr: 'smile', look: [.7, .3], lid: .35, arms: 'point', E: { brow: [4, -6, 2] } }, BASTIEN: {}, MOMO: {} }); }
    else { cam(...lc(t, 37.0, 39.6, [540, 1000, 1.08], [560, 1080, 1.3])); plate(); cast(t, { INES: { expr: 'smile', look: [.8, .8], lid: .3 }, BASTIEN: { expr: 'neutral', look: [-.8, .8], lid: .3 }, MOMO: { expr: 'surprised', look: [0, -.3], open: 1, arms: 'controller', prop: pad } }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,6,20,.35)'; g.fillRect(0, 0, W, H); choiceCard(ov, Math.max(t, 31.9 + 3), 37.3); }
  } else if (t < 43.2) {   // Momo: nervous laugh
    cam(...lc(t, 39.6, 43.2, [560, 1170, 2.2], [560, 1150, 2.5])); plate();
    cast(t, { MOMO: { expr: 'smileopen', lid: .15, look: [.3, -.2], arms: 'shrug', sweat: true, slouch: 1, blush: .5, E: { brow: [-8, 4, 3] } } });
    stamp(ov, 'MOMO · 16 m²', W / 2, 290, t, 39.7, '#ffd23f', -.08, 66);
  } else {   // end card over the wide salon (held)
    cam(540, 980, 1.1); plate(); cast(t, { INES: { expr: 'smileopen', look: [.6, .6] }, BASTIEN: { expr: 'smile', look: [-.6, .6] }, MOMO: { expr: 'smileopen', lid: .3, slouch: 1, sweat: true } });
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,6,20,.55)'; g.fillRect(0, 0, W, H);
    endCard(ov, t);
  }
  if (t < 43.2) title(ov, t);
  if (!qs.get('nosub') && t < 43.2) subs(ov, t);
  post.render(sc, gc, Math.round(t * 24), ovc, qs.get('raw') ? { bloom: 0, halo: 0, soft: 0, flick: 0, lift: 0, contrast: 0, fade: 0, sat: 1, tint: [1, 1, 1], scan: 0, grille: 0, bleed: 1, rshift: 0, glow: 0, corner: 0, noiseA: 0, power: 1, track: 0, expo: 1 } : { scan: .12, grille: .04, bleed: 5, rshift: 1.5, corner: .22, noiseA: .012, ...over });
}
window.render = render;
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
