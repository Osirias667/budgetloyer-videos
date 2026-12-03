// Le Téléporteur à loyer · ép. 2 « Le duplicateur de cadeaux » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 32.0;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .5, subs: [[0, 1.5, ['Sept cadeaux à faire ?']], [1.5, 4.0, ["J'en achète UN…", 'et je le DUPLIQUE !']]] },
  { id: 'v1', who: 'VASK', t: 5.2, subs: [[0, 1.9, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 8.4, subs: [[0, 1.2, ['Tadaaa !']], [1.2, 3.85, ['Une écharpe pour Mamie,', 'une pour Papa…']], [3.85, 5.3, ['une pour TOUT le monde !']]] },
  { id: 'v2', who: 'VASK', t: 14.0, subs: [[0, 1.7, ['Il a dupliqué', 'le ticket aussi.']]] },
  { id: 'g3', who: 'GARY', t: 16.2, subs: [[0, 3.8, ['Bon… sept écharpes,', 'sept tickets.']], [3.8, 5.5, ['Plus la machine.']]] },
  { id: 'v3', who: 'VASK', t: 22.6, subs: [[0, 2.85, ['Ou alors… on posait', 'un repère Cadeaux.']], [2.85, 5.3, ['Sur BudgetLoyer.com.']]] },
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
function scarf(x, y, sc = 1, a = 0) {
  push(); translate(x, y); scale(sc); rotate(a);
  shape(rr(-120, -22, 240, 44, 18), { fill: '#e8392b', lw: 6, shade: () => { for (let k = -100; k < 120; k += 48) fillOnly(rect(k, -24, 18, 48), '#2fa36b', { boil: .2 }); } });
  shape(rr(70, -10, 44, 150, 16), { fill: '#e8392b', lw: 6, shade: () => { for (let k = 10; k < 140; k += 40) fillOnly(rect(66, k, 52, 14), '#2fa36b', { boil: .2 }); } });
  for (let k = 0; k < 4; k++) stroke([[76 + k * 11, 140], [76 + k * 11, 172]], 5);
  pop();
}
function pedestal(x, y, label) {
  shape(rr(x - 110, y, 220, 150, 12), { fill: '#f6efe0', lw: 7, shade: () => fillOnly(rect(x + 40, y - 5, 80, 160), '#e2d6bd', { boil: .3 }) });
  if (label) { shape(rr(x - 96, y + 52, 192, 46, 10), { fill: '#2a2433', lw: 5 }); text(label, x, y + 76, { font: '400 36px VT323', fill: '#7dffb0' }); }
}
function copyWorld(t) {
  bands(['#ffd166', '#ffdf8a', '#ffeab0'], -1400, 1200);
  for (let x = -1500; x < 2800; x += 220) shape(ell(x + (Math.floor(x / 220) % 2) * 110, 120 + (x % 3) * 40, 16, 16, 12), { fill: '#ff7a6b', lw: 4 });
  shape(rect(X0, 1250, X1 - X0, 900), { fill: '#7a5fb3', lw: 7 });
  stroke([[X0, 1300], [X1, 1300]], 4, { line: '#5e4690' });
  // seven identical gifts on a stepped shelf
  const pos = [[-60, 1040], [190, 980], [440, 1040], [690, 980], [940, 1040], [1190, 980], [1440, 1040]];
  pos.forEach(([x, y], i) => {
    const b = Math.abs(Math.sin(q(t) * 5 + i)) * 10;
    shape(rr(x - 90, y - 120 - b, 180, 140, 10), { fill: '#2fc4b2', lw: 7, shade: () => fillOnly(rect(x - 14, y - 125 - b, 28, 150), '#e8392b', { boil: .2 }) });
    scarf(x - 10, y - 150 - b, .55, -.08);
    shape(rr(x - 60, y + 30, 120, 40, 8), { fill: '#fff6e0', lw: 5 }); text('n°' + (i + 1), x, y + 51, { font: '800 28px "Baloo 2"', fill: INK });
  });
}
function falling(t, t0) {   // copied receipts raining down
  if (t < t0) return;
  for (let i = 0; i < 14; i++) {
    const u = (t - t0) * (260 + hash(i) * 120) - hash(i + 9) * 500, x = -200 + hash(i + 3) * 1500, y = -200 + u;
    if (y < -260 || y > 1500) continue;
    push(); translate(x, y); rotate(Math.sin(t * 3 + i) * .4);
    shape(rr(-50, -70, 100, 140, 6), { fill: '#fbf8f1', lw: 5 });
    for (let k = 0; k < 4; k++) stroke([[-34, -40 + k * 22], [30, -40 + k * 22]], 3, { line: '#9a8fa8' });
    text('TICKET', 0, -56, { font: '400 26px VT323', fill: INK });
    pop();
  }
}
function receipt(x0, y0, x1, y1, u) {   // u = 0..1 how far it has unrolled
  if (u <= 0) return;
  const pts = spline([[x0, y0], [x0 + 60, y0 + 160], [x1 - 80, y1 - 200], [x1, y1]], false, 10);
  const n = Math.max(2, Math.round(pts.length * u)), P = pts.slice(0, n);
  const L = P.map(([x, y]) => [x - 100, y]), R = P.map(([x, y]) => [x + 100, y]);
  shape([...L, ...R.reverse()], { fill: '#fbf8f1', lw: 6 });
  const lines = ['TICKETS', 'Écharpe 25 €', '× 7 = 175 €', 'Machine 900 €', '——————', 'TOTAL :', '1 075 €', '(exemple)'];
  lines.forEach((s, i) => { const j = 2 + i * 3.5 | 0; if (j >= n) return; const p = pts[j]; const big = i === 5 || i === 6; text(s, p[0], p[1], { font: `${big ? 800 : 400} ${big ? 38 : 30}px ${big ? '"Baloo 2"' : 'VT323'}`, fill: big ? '#e8392b' : INK }); });
}
function phone(x, y, s = 1, a = 0, amount = 150, bar = 1) {
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Repère Cadeaux', 0, -70, { font: '700 24px "Baloo 2"', fill: INK });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, -10, { font: '800 64px "Baloo 2"', fill: '#2a9d8f' });
      shape(rr(-70, 50, 140, 22, 10), { fill: '#e6e0d4', lw: 4, shade: () => fillOnly(rect(-75, 45, 95 * bar, 30), '#ffb020', { boil: .2 }) });
      text('7 cadeaux · ≈ 21 €', 0, 110, { font: '700 22px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [4.8, 7.6, 15.6, 21.9, 28.4];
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
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 10.9, 16.8, 22.4]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 11.4, 21.6, 25.3]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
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
  const out = t > 4.4 ? eo(seg(t, 4.4, 4.8)) : 0; if (out >= 1) return;
  reset(); translate(0, -260 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 2', 540, 188, { font: '400 44px Bungee', fill: '#ffe066' });
  push(); translate(540, 300); rotate(-.03);
  text('1 cadeau acheté', 0, 0, { font: '800 84px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('= 7 offerts ?', 0, 92, { font: '800 84px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  const c = back(seg(q(t), 1.6, 1.85), 2);
  if (c > 0) { push(); translate(540, 470); scale(c); shape(rr(-460, -32, 920, 64, 20), { fill: '#fff6e0', lw: 5 }); text('7 cadeaux en moyenne cette année (Cofidis / CSA, oct. 2026)', 0, 2, { font: '700 31px "Baloo 2"', fill: INK }); pop(); }
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(1.6, 'pop'); ev(4.8, 'cut_silence'); ev(7.05, 'grab'); ev(7.15, 'suck'); ev(7.6, 'wipe'); ev(7.72, 'spit');
ev(8.05, 'land', { who: 'GARY' }); ev(8.22, 'land', { who: 'VASK' }); ev(8.45, 'portal_close'); ev(8.4, 'typing', { d: .9 });
ev(13.0, 'printer', { d: 1.0 }); ev(15.05, 'portal_open'); ev(15.35, 'suck'); ev(15.6, 'wipe'); ev(15.72, 'spit'); ev(16.0, 'land', { who: 'GARY' }); ev(16.1, 'land', { who: 'VASK' });
ev(16.6, 'printer', { d: 2.3 }); ev(21.5, 'sad'); ev(21.9, 'gulp'); ev(22.25, 'cloth'); ev(22.6, 'ding');
ev(26.1, 'count', { d: .9 }); ev(27.05, 'ding2'); ev(28.4, 'portal_open'); ev(28.75, 'logo'); ev(29.4, 'pop'); ev(30.0, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;   // portal in the flat
function shotA(t) {   // 0 – 4.8: the duplicator
  const [cx, cy, z] = lerpCam(t, 0, 4.8, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1080, 'x7'); scarf(PX - 10, 1060, .7, -.05);
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 250, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 4.8 – 7.0: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 4.8, 7.0, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.0 – 7.6: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 7.0, 7.5)), t * 4, { open: 1, sx: .9 });
  pedestal(PX, 1080, 'x7');
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 7.1, 7.5, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 7.15, 7.55, PX, PY);
  vask(vp); gary(gp);
}
function shotC(t) {   // 7.6 – 15.6: dimension C-7
  let c = lerpCam(t, 7.6, 13.8, [620, 1000, .92], [620, 990, 1.02]);
  if (t >= 13.9 && t < 15.0) c = [930, 880, 1.6];                 // snap to Vask for "le ticket aussi"
  if (t >= 15.0) c = lerpCam(t, 15.0, 15.6, [700, 900, 1.3], [620, 900, 1.2]);
  cam(...c); copyWorld(t);
  const open = t < 8.5 ? 1 - seg(t, 8.25, 8.5) : (t > 15.05 ? popOpen(t - 15.05) : 0);
  const PP = [620, 420];
  portal(PP[0], PP[1], 200, t * 3.1, { open, sx: .9 });
  const tq = q(t), present = t > 8.6 && t < 13.7;
  let gp = G(t, { x: 230, s: 1, look: [.8, -.3], mouth: { ...G(t).mouth, sm: t > 13.6 ? -.6 : 1 }, armR: present ? { h: [110, -60 - Math.sin(tq * 5) * 14], bend: 20 } : { h: [-44, 76], bend: 20 }, armL: present ? { h: [-60, -150], bend: -30 } : { h: [-40, 70], bend: -20 }, nerv: t > 13.6 ? .9 : .2, sweat: t > 14 ? 1 : 0 });
  let vp = V(t, { x: 1000, s: .85, face: -1, look: t > 13.2 ? [-.1, -.6] : [-.4, -.4], lid: t > 13.2 ? .72 : .6, mouth: { ...V(t).mouth, sm: -.7 } });
  if (t > 15.15) { gp = sucked(gp, t, 15.25, 15.6, PP[0], PP[1] - 200); vp = sucked(vp, t, 15.3, 15.6, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 7.72, 8.05, PP, 200); vp = spit(vp, t, 7.8, 8.22, PP, 160);
  if (gp) gary(gp); if (vp) vask(vp);
  falling(t, 13.0);
  if (t < 13.6) tag(t, 8.4, 'DIMENSION C-7', 'COPIER-COLLER', '#7a5fb3', '#fff');
}
function shotD(t) {   // 15.6 – 21.9: the receipt
  const [cx, cy, z] = lerpCam(t, 15.6, 21.9, [420, 1000, 1.6], [420, 990, 1.9]);
  cam(cx, cy, z, -.03); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1 - seg(t, 15.9, 16.2), sx: .9 });
  let gp = G(t, { x: 360, s: 1.15, look: [-.3, .6], pupil: 2.6, nerv: 1, sweat: t > 17 ? 1 + (t * 1.5) % 1 : 0, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -20], bend: 30 }, armL: { h: [-40, 60], bend: -20 } });
  gp = spit(gp, t, 15.72, 16.0, [PX, PY], 120);
  if (gp) gary(gp);
  receipt(470, 700, 540, 1250, seg(t, 16.6, 18.9));
}
function shotE(t) {   // 21.9 – 28.4: the deadpan payoff
  let c = lerpCam(t, 21.9, 25.6, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 25.6) c = lerpCam(t, 25.6, 27.2, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 22.2, 22.6));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: t < 22.6 ? { o: t > 21.9 && t < 22.1 ? .3 : 0, w: .6, sm: -.7 } : { o: .3, w: .7, sm: -.5 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 22.2 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 27.6 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 26.1 ? null : 150 * seg(t, 26.1, 27.0), bar = .3 + .7 * seg(t, 26.1, 27.0);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1220, 1100, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 28.4 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 28.4), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 28.75, 29.05), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 29.4, 29.7), 2);
  if (ps > 0) { reset(); phone(540, 1040, 1.1 * ps, .05 + Math.sin(t * 2) * .02, 150, 1); }
  const ts = back(seg(q(t), 30.0, 30.25), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Et toi, tu offres', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('combien de cadeaux ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 4.8) shotA(t); else if (t < 7.0) shotB(t); else if (t < 7.6) shotC1(t); else if (t < 15.6) shotC(t);
  else if (t < 21.9) shotD(t); else if (t < 28.4) shotE(t); else shotF(t);
  wipe(t, 7.6); wipe(t, 15.6);
  if (t < 4.8) banner(t);
  if (t < 28.4) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç')));
render(0);
window.READY = true;
