// Le Téléporteur à loyer — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
// Characters step at 12 fps (q); camera, portal and wipes move every frame.
import { clamp, lerp, seg, ss, eo, ei, eio, back, spring, hash, TAU } from '/core/lib.js';
import { W, H, INK, init, frame, g, push, pop, translate, rotate, scale, shape, fillOnly, stroke, ell, arc, rr, rect, spline, dot, text, screenRect, bands, reset } from './toon.js';
import { vask, gary, eye, hand, PAL } from './chars.js';
import { portal } from './worlds.js';

init(document.getElementById('c'));
const J = async f => { try { const r = await fetch(f); if (r.ok) return await r.json(); } catch (e) { } return null; };
const DURS = await J('voices/dur.json') || {}, LIPS = await J('voices/lips.json') || {};

export const DUR = 31.6;
const q = t => Math.floor(t * 12 + 1e-6) / 12;
const X0 = -1600, X1 = 2800, FLOOR = 1330;

// —— dialogue ——
const VO = [
  { id: 'g1', who: 'GARY', t: .6, subs: [[0, 4.8, ["J'ai construit un téléporteur", 'pour ne plus JAMAIS payer', 'le loyer !']]] },
  { id: 'v1', who: 'VASK', t: 5.8, subs: [[0, 2.05, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 9.5, subs: [[0, 2.9, ['Tadaaa !', 'Bienvenue chez nous !']]] },
  { id: 'v2', who: 'VASK', t: 12.6, subs: [[0, 1.75, ["C'est un carton."]]] },
  { id: 'g3', who: 'GARY', t: 14.9, subs: [[0, 3.9, ['Bon… il m’a coûté', 'trois mois de loyer.']]] },
  { id: 'v3', who: 'VASK', t: 20.0, subs: [[0, 3.95, ['Ou alors… on faisait', 'juste un budget.']], [3.95, 7.1, ['Sur BudgetLoyer.com.', 'Ça prend deux minutes.']]] },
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
function boxWorld(t, coo = 0) {
  bands(['#2fc4b2', '#4fd3c0', '#7fe3d2'], -1400, 1200);
  shape([[X0, -200], [X1, -200], [X1, 1250], [1500, 1250], [1500, 520], ...arc(540, 520, 960, 700, 0, -Math.PI, 40).slice(1, -1), [-420, 520], [-420, 1250], [X0, 1250]], {
    fill: '#ff7a6b', lw: 8, shade: () => { for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (hash(r * 31 + c) > .55) fillOnly(rect(-1500 + c * 200 + (r % 2) * 100, -200 + r * 110, 180, 90), '#e8604f', { boil: .3 }); }
  });
  shape(rect(X0, 1250, X1 - X0, 900), { fill: '#5e6b7a', lw: 7 });
  stroke([[X0, 1300], [X1, 1300]], 4, { line: '#4c5866' });
  shape([[360, 860], [900, 860], [900, 1300], [360, 1300]], { fill: '#d9a35f', lw: 8, shade: () => { fillOnly(rect(760, 850, 160, 460), '#bf8846', { boil: .3 }); stroke([[360, 1010], [900, 1010]], 4, { line: '#a8743b' }); } });
  shape([[360, 860], [300, 760], [560, 740], [600, 860]], { fill: '#e8b673', lw: 7 });
  shape([[900, 860], [980, 770], [760, 750], [700, 860]], { fill: '#bf8846', lw: 7 });
  shape(rr(440, 920, 380, 110, 10), { fill: '#fff6e0', lw: 6 });
  text('STUDIO · 0 €', 630, 978, { font: '800 56px "Baloo 2"', fill: '#e8392b' });
  shape(rr(480, 1290, 300, 40, 8), { fill: '#6fbf73', lw: 5 });
  text('BIENVENUE', 630, 1311, { font: '800 24px "Baloo 2"', fill: '#fff' });
  push(); translate(470, 770); scale(.42); pigeonLite(t, coo); pop();
}
function pigeonLite(t, coo) {
  const bob = coo > 0 ? (Math.floor(t * 8) % 2 ? 14 : -6) : 0;
  shape(spline([[-150, -60], [-110, -230], [60, -250], [150, -150], [120, -30], [0, 0]]), { fill: '#8c96ad', lw: 8 });
  push(); translate(bob, 0);
  shape(spline([[40, -230], [70, -330], [150, -350], [190, -300], [160, -210], [90, -190]]), { fill: '#7a84a0', lw: 8 });
  shape([[185, -310], [245, -296], [186, -284]], { fill: '#e8b43c', lw: 6 });
  eye(150, -305, 18, 18, { look: [coo > 0 ? .9 : .6, 0], pupil: 4, skin: '#7a84a0', lid: .45 });
  pop();
  shape([[40, -190], [80, -190], [70, -110], [60, -60], [50, -110]], { fill: '#e8392b', lw: 6 });
}
function receipt(x0, y0, x1, y1, u) {   // u = 0..1 how far it has unrolled
  if (u <= 0) return;
  const pts = spline([[x0, y0], [x0 + 60, y0 + 160], [x1 - 80, y1 - 200], [x1, y1]], false, 10);
  const n = Math.max(2, Math.round(pts.length * u)), P = pts.slice(0, n);
  const L = P.map(([x, y]) => [x - 70, y]), R = P.map(([x, y]) => [x + 70, y]);
  shape([...L, ...R.reverse()], { fill: '#fbf8f1', lw: 6 });
  const lines = ['FACTURE', 'Portail .... 1 200 €', 'Fluide vert .. 340 €', '——————', 'TOTAL :', '3 MOIS', 'DE LOYER'];
  lines.forEach((s, i) => { const j = 2 + i * 4; if (j >= n) return; const p = pts[j]; text(s, p[0], p[1], { font: `${i >= 4 ? 800 : 400} ${i >= 4 ? 34 : 24}px ${i >= 4 ? '"Baloo 2"' : 'VT323'}`, fill: i >= 4 ? '#e8392b' : INK }); });
}
function phone(x, y, s = 1, a = 0, amount = 640, bar = 1) {
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Ton loyer max', 0, -70, { font: '700 24px "Baloo 2"', fill: INK });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, -10, { font: '800 64px "Baloo 2"', fill: '#2a9d8f' });
      shape(rr(-70, 50, 140, 22, 10), { fill: '#e6e0d4', lw: 4, shade: () => fillOnly(rect(-75, 45, 95 * bar, 30), '#ffb020', { boil: .2 }) });
      text('33 % du salaire', 0, 110, { font: '700 22px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.4, 8.5, 14.3, 18.8, 27.1];
function subs(t) {
  for (const v of VO) for (const [a, b, lines] of v.subs) {
    const t0 = v.t + a; let t1 = v.t + b; const c = CUTS.find(x => x > t0 + .1); if (c && t1 > c) t1 = c;
    if (t < t0 || t >= t1) continue;
    const pop_ = back(seg(q(t), t0, t0 + .12), 2), y = 1560;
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
  for (const v of VO) for (const [a, b, lines] of v.subs) { const t0 = v.t + a; let t1 = v.t + b; const c = CUTS.find(x => x > t0 + .1); if (c && t1 > c) t1 = c; if (t >= t0 && t < t1) out.push({ id: v.id + a, text: lines.join(' '), x0: 60, y0: 1400, x1: 1020, y1: 1600 }); }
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

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.25, 'portal_open'); ev(5.4, 'cut_silence'); ev(7.95, 'grab'); ev(8.05, 'suck'); ev(8.5, 'wipe'); ev(8.62, 'spit');
ev(8.95, 'land', { who: 'GARY' }); ev(9.12, 'land', { who: 'VASK' }); ev(9.35, 'portal_close'); ev(9.3, 'typing', { d: .9 });
ev(13.35, 'coo'); ev(13.75, 'portal_open'); ev(14.05, 'suck'); ev(14.3, 'wipe'); ev(14.42, 'spit'); ev(14.7, 'land', { who: 'GARY' }); ev(14.8, 'land', { who: 'VASK' });
ev(15.3, 'printer', { d: 2.3 }); ev(18.75, 'sad'); ev(19.1, 'gulp'); ev(19.65, 'cloth'); ev(20.0, 'ding');
ev(24.0, 'count', { d: .9 }); ev(24.95, 'ding2'); ev(27.1, 'portal_open'); ev(27.45, 'logo'); ev(28.1, 'pop'); ev(28.7, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;   // portal in the flat
function shotA(t) {   // 0 – 5.4: the reveal
  const [cx, cy, z] = lerpCam(t, 0, 5.4, [560, 1010, 1.2], [560, 960, 1.32]);
  cam(cx, cy, z, 0, t > .25 && t < .55 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .25), sx: .9 });
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 280, bob: -hop, look: [.7, -.6], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [70, -160 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  const lookP = t < 3 ? [-.6, -.4] : [-.7, .1];
  vask(V(t, { x: 860, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: lookP, lid: t < .4 ? .3 : .55 }));
  if (t < .45) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .25, .45)) * (t > .25 ? 1 : 0)); }
}
function shotB(t) {   // 5.4 – 7.9: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 5.4, 7.9, [860, 700, 2.3], [860, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 860, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.9 – 8.5: Gary drags Vask into the portal
  cam(560, 980, 1.2, 0, 6, t); flat(t);
  portal(PX, PY, 250 * (1 + .25 * seg(t, 7.9, 8.4)), t * 4, { open: 1, sx: .9 });
  const gp = sucked(G(t, { x: 380, look: [.8, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [130, -40], bend: 10 }, armL: { h: [-60, -160], bend: -30 }, nerv: 1 }), t, 8.0, 8.4, PX, PY);
  const vp = sucked(V(t, { x: 760, look: [-.4, -.6], lid: .2, mouth: { o: .5, w: .7, sm: -.8 }, armR: { h: [-150, -10], bend: 10 }, lean: -.25 }), t, 8.05, 8.45, PX, PY);
  vask(vp); gary(gp);
}
function shotC(t) {   // 8.5 – 14.3: dimension L-0
  let c = lerpCam(t, 8.5, 12.4, [590, 1060, .98], [600, 1050, 1.08]);
  if (t >= 12.5 && t < 13.3) c = [900, 900, 1.75];              // snap to Vask for "C'est un carton."
  if (t >= 13.3) c = lerpCam(t, 13.3, 14.3, [470, 900, 1.6], [560, 900, 1.3]);   // the pigeon, then the portal
  cam(...c); boxWorld(t, t > 13.3 && t < 13.8 ? 1 : 0);
  const open = t < 9.4 ? 1 - seg(t, 9.15, 9.4) : (t > 13.75 ? popOpen(t - 13.75) : 0);
  const PP = [620, 500];
  portal(PP[0], PP[1], 200, t * 3.1, { open, sx: .9 });
  const tq = q(t), present = t > 9.5 && t < 12.4;
  let gp = G(t, { x: 180, s: 1, look: [.8, -.3], mouth: { ...G(t).mouth, sm: 1 }, armR: present ? { h: [110, -40 - Math.sin(tq * 5) * 10], bend: 20 } : { h: [-44, 76], bend: 20 }, armL: { h: [-40, 70], bend: -20 }, nerv: .2 });
  let vp = V(t, { x: 1010, s: .85, face: -1, look: t > 12.4 ? [-.1, .2] : [-.4, -.5], lid: t > 12.4 ? .72 : .6, mouth: { ...V(t).mouth, sm: -.7 } });
  if (t > 13.85) { gp = sucked(gp, t, 13.95, 14.3, PP[0], PP[1] - 200); vp = sucked(vp, t, 14.0, 14.3, PP[0], PP[1] - 200); }
  gp = spit(gp, t, 8.62, 8.95, PP, 200); vp = spit(vp, t, 8.7, 9.12, PP, 160);
  if (gp) gary(gp); if (vp) vask(vp);
  if (t < 12.4) tag(t, 9.3, 'DIMENSION L-0', 'LOYER : 0 €', '#ff7a6b', '#fff');
}
function shotD(t) {   // 14.3 – 18.8: the bill
  const [cx, cy, z] = lerpCam(t, 14.3, 18.8, [400, 1000, 1.7], [400, 980, 2.0]);
  cam(cx, cy, z, -.03); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1 - seg(t, 14.6, 14.9), sx: .9 });
  let gp = G(t, { x: 360, s: 1.15, look: [-.3, .6], pupil: 2.6, nerv: 1, sweat: t > 16 ? 1 + (t * 1.5) % 1 : 0, mouth: { ...G(t).mouth, sm: -.9 }, armR: { h: [80, -20], bend: 30 }, armL: { h: [-40, 60], bend: -20 } });
  gp = spit(gp, t, 14.42, 14.7, [PX, PY], 120);
  if (gp) gary(gp);
  receipt(470, 760, 540, 1240, seg(t, 15.3, 17.6));
}
function shotE(t) {   // 18.8 – 27.1: the deadpan payoff
  let c = lerpCam(t, 18.8, 23.6, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 23.6) c = lerpCam(t, 23.6, 25.2, [690, 900, 1.5], [610, 990, 2.2]);   // push into the phone on "BudgetLoyer.com"
  cam(...c); flat(t);
  const up = eo(seg(t, 19.6, 20.0));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: t < 20 ? { o: t > 19.1 && t < 19.3 ? .3 : 0, w: .6, sm: -.7 } : { o: .3, w: .7, sm: -.5 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 19.6 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 26.2 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 24.0 ? null : 640 * seg(t, 24.0, 24.9), bar = .4 + .6 * seg(t, 24.0, 24.9);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1220, 1100, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 27.1 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 27.1), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 27.45, 27.75), 2.2);
  if (s > 0) {
    reset(); translate(540, 520); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 28.1, 28.4), 2);
  if (ps > 0) { reset(); phone(540, 1130, 1.2 * ps, .05 + Math.sin(t * 2) * .02); }
  const ts = back(seg(q(t), 28.7, 28.95), 2);
  if (ts > 0) { reset(); push(); translate(540, 1480); scale(ts); text('Ton loyer max en 2 minutes', 0, 0, { font: '800 54px "Baloo 2"', fill: '#fff', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.4) shotA(t); else if (t < 7.9) shotB(t); else if (t < 8.5) shotC1(t); else if (t < 14.3) shotC(t);
  else if (t < 18.8) shotD(t); else if (t < 27.1) shotE(t); else shotF(t);
  wipe(t, 8.5); wipe(t, 14.3);
  if (t < 27.1) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç')));
render(0);
window.READY = true;
