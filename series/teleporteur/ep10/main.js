// Le Téléporteur à loyer · ép. 10 « L’appart téléporté » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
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
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.28, ['Notre loyer', 'est trop cher ?']], [1.28, 2.2, ['Pas de problème :']], [2.2, 3.42, ['je TÉLÉPORTE', 'l’appart…']], [3.42, 5.1, ['dans la ville la moins', 'chère de France !']]] },
  { id: 'v1', who: 'VASK', t: 5.7, subs: [[0, 1.35, ['… Avec nous dedans ?']]] },
  { id: 'g2', who: 'GARY', t: 8.5, subs: [[0, 2.1, ['Paris : 39 €', 'le mètre carré !']], [2.1, 3.6, ['Limoges :', 'moins de 13 !']], [3.6, 5.38, ['Saint-Étienne…', '11,40 € !']], [5.38, 6.6, ['Trois fois', 'moins cher !']]] },
  { id: 'v2', who: 'VASK', t: 15.4, subs: [[0, 1.42, ['C’est très bien,', 'Saint-Étienne.']], [1.42, 2.66, ['Mais ton boulot,', 'Gary…']], [2.66, 3.6, ['il est resté à Paris.']]] },
  { id: 'g3', who: 'GARY', t: 19.1, subs: [[0, .72, ['Attends…']], [.72, 2.95, ['Demain matin, je me lève', 'à quelle heure, moi ?!']]] },
  { id: 'v3', who: 'VASK', t: 22.3, subs: [[0, 1.3, ['Hier.']]] },
  { id: 'v4', who: 'VASK', t: 24.5, subs: [[0, 1.1, ['Ou alors…']], [1.1, 2.62, ['on regarde ce qu’il', 'nous reste ce mois.']], [2.62, 4.4, ['Sur BudgetLoyer.com.']]] },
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
function pedestal(x, y) {
  shape(rr(x - 130, y, 260, 150, 12), { fill: '#f6efe0', lw: 7, shade: () => fillOnly(rect(x + 50, y - 5, 90, 160), '#e2d6bd', { boil: .3 }) });
}

// —— props of the episode ——
// INVITATOR: sends the réveillon to the neighbours… or the other way round
function invitator(x, y, s = 1, t = 0, { on = 0, rev = false } = {}) {
  push(); translate(x, y); scale(s);
  const tq = q(t), hum = on ? Math.sin(tq * 30) * 3 : 0;
  translate(hum, 0);
  shape(rr(-170, -300, 340, 300, 22), { fill: '#bfe7c8', lw: 7, shade: () => fillOnly(rect(70, -310, 120, 320), '#9fd3ab', { boil: .3 }) });
  // little house with a star on top, arrows around
  shape([[-70, -170], [0, -245], [70, -170]], { fill: '#e8392b', lw: 6 });
  shape(rr(-55, -172, 110, 82, 6), { fill: '#fff8ec', lw: 6 });
  shape(rr(-16, -140, 32, 50, 4), { fill: '#7c4a2e', lw: 4 });
  const ar = on ? (rev ? -1 : 1) * ((tq * 2) % 1) * 20 : 0;
  stroke([[95 + ar, -200], [140 + ar, -200]], 7); stroke([[125 + ar, -214], [140 + ar, -200], [125 + ar, -186]], 7);
  stroke([[-140 - ar, -200], [-95 - ar, -200]], 7); stroke([[-110 - ar, -214], [-95 - ar, -200], [-110 - ar, -186]], 7);
  shape(rr(-150, -80, 300, 62, 10), { fill: '#1f2a33', lw: 5 });
  text(on ? (rev ? '→ ???' : '→ 3× MOINS CHER') : 'APPART-PORT', 0, -48, { font: '400 38px VT323', fill: on ? (rev ? '#ff5a5a' : '#9dffb0') : '#8a9a86' });
  if (on) { g.globalAlpha = .3 + .25 * Math.sin(tq * 20); fillOnly(ell(0, -170, 110, 100, 20), '#b8fff0', { boil: .4 }); g.globalAlpha = 1; }
  pop();
}
// dimension M-2: the whole flat (torn out of its building) lands in real French cities
// €/m² charges comprises, loyers observés en 2025, villes > 100 000 hab. : Observatoire LocService 2026
const JUMPS = [8.0, 10.1, 10.35, 10.6, 12.1];
const CITY = [['PARIS', '39,26'], ['LE MANS', '13,68'], ['MULHOUSE', '12,75'], ['LIMOGES', '12,72'], ['SAINT-ÉTIENNE', '11,41']];
const PALS = [['#7d93b8', '#93a8c9', '#8a8f9e'], ['#f2a65a', '#f7bd7c', '#7fae5a'], ['#8fc7d9', '#a9d8e6', '#c9a36b'], ['#8fd0c0', '#ade0d2', '#6fae5f'], ['#6cc4e8', '#8fd4f0', '#5da653']];
const JUMP = t => { let k = 0; for (let i = 0; i < JUMPS.length; i++) if (t >= JUMPS[i]) k = i + 1; return k; };
function house(x, y, w, h, wall, roof, o = {}) {
  shape(rect(x, y - h, w, h), { fill: wall, lw: 6, shade: () => fillOnly(rect(x + w * .68, y - h - 5, w * .4, h + 10), 'rgba(30,20,50,.16)', { boil: 0 }) });
  shape(o.mansard ? [[x - 8, y - h], [x + 14, y - h - 62], [x + w - 14, y - h - 62], [x + w + 8, y - h]] : [[x - 14, y - h], [x + w / 2, y - h - w * .5], [x + w + 14, y - h]], { fill: roof, lw: 6 });
  if (o.mansard) for (const cx of [x + w * .25, x + w * .7]) shape(rect(cx, y - h - 92, 20, 32), { fill: '#c9764a', lw: 5 });
  if (o.timber) { stroke([[x, y - h * .5], [x + w, y - h * .5]], 8, { line: '#6b3f26' }); stroke([[x + 8, y - h * .5], [x + w / 2, y - h]], 7, { line: '#6b3f26' }); stroke([[x + w - 8, y - h * .5], [x + w / 2, y - h]], 7, { line: '#6b3f26' }); }
  for (let r = 0; r < Math.floor(h / 95); r++) for (let c = 0; c < 2; c++) shape(rr(x + w * (.16 + c * .42), y - h + 34 + r * 92, w * .24, 46, 5), { fill: '#fff2b8', lw: 4 });
}
function city(t, k) {
  const P = PALS[k];
  bands([P[0], P[1], P[0]], -1400, 1400);
  const hills = (c, y, a) => shape(spline([[X0, y], [-500, y - a], [60, y - 20], [480, y - a * .6], [900, y - 10], [1300, y - a], [X1, y], [X1, 1500], [X0, 1500]]), { fill: c, lw: 7 });
  if (k === 0) {
    const ex = 960; // lattice tower, far away
    shape([[ex - 110, 1250], [ex - 34, 820], [ex - 9, 420], [ex, 350], [ex + 9, 420], [ex + 34, 820], [ex + 110, 1250], [ex + 58, 1250], [ex, 1060], [ex - 58, 1250]], { fill: '#5d6784', lw: 6 });
    stroke([[ex - 58, 1000], [ex + 58, 1000]], 9); stroke([[ex - 36, 800], [ex + 36, 800]], 8);
    [[-260, 170, 560], [-80, 160, 700], [90, 150, 590], [900, 150, 420], [1060, 190, 620], [1260, 180, 520]].forEach(([x, w, h]) => house(x, 1340, w, h, '#e6dcc8', '#5f6c86', { mansard: true }));
  } else if (k === 1) {
    hills('#9cc46a', 1150, 160); [[-120, 170, 260], [60, 150, 330], [890, 160, 300], [1070, 170, 250]].forEach(([x, w, h]) => house(x, 1340, w, h, '#f4e3c2', '#4e5a6e'));
    for (const fx of [70, 1000]) { stroke([[fx, 900], [fx, 620]], 8); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) fillOnly(rect(fx + c * 26, 620 + r * 26 + Math.sin(t * 8 + c) * 5, 26, 26), (r + c) % 2 ? '#fff' : '#1b1422', { boil: 0 }); }
  } else if (k === 2) {
    hills('#6f9c8a', 1120, 190); [[-140, 190, 380, '#e8a04a'], [60, 150, 460, '#d9624a'], [880, 160, 440, '#e3c25a'], [1060, 190, 370, '#7fb0a0']].forEach(([x, w, h, c]) => house(x, 1340, w, h, c, '#a8452f', { timber: true }));
  } else if (k === 3) {
    push(); translate(120, 560); shape(ell(0, 0, 92, 92, 40), { fill: '#fdfdfb', lw: 7 }); stroke(ell(0, 0, 66, 66, 36), 6, { line: '#2f62b8' }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; dot(Math.cos(a) * 78, Math.sin(a) * 78, 6, '#2f62b8'); } pop();
    hills('#7cbf6b', 1130, 200); hills('#5fa656', 1230, 90); [[-100, 170, 250], [70, 140, 320], [900, 150, 300], [1070, 170, 240]].forEach(([x, w, h]) => house(x, 1340, w, h, '#f3ead8', '#c45a3c'));
  } else {
    push(); translate(130, 480); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .4; stroke([[Math.cos(a) * 84, Math.sin(a) * 84], [Math.cos(a) * 118, Math.sin(a) * 118]], 9, { line: '#ffd23c' }); } shape(ell(0, 0, 66, 66, 36), { fill: '#ffd23c', lw: 7 }); pop();
    hills('#79bf66', 1110, 250); hills('#58a04e', 1230, 120);
    // old pit-head tower
    const px = 985; stroke([[px - 60, 1300], [px - 18, 760]], 13); stroke([[px + 60, 1300], [px + 18, 760]], 13); for (let i = 0; i < 5; i++) stroke([[px - 54 + i * 8, 1230 - i * 98], [px + 48 - i * 8, 1150 - i * 98]], 7);
    shape(ell(px, 730, 52, 52, 28), { fill: '#e8c14a', lw: 8 }); push(); translate(px, 730); rotate(t * 2); stroke([[-46, 0], [46, 0]], 6); stroke([[0, -46], [0, 46]], 6); pop();
    [[-120, 170, 270], [60, 130, 340], [1070, 170, 260]].forEach(([x, w, h]) => house(x, 1340, w, h, '#f6e2c0', '#d46a4f'));
  }
  shape(rect(X0, 1340, X1 - X0, 900), { fill: P[2], lw: 7 });
  for (let x = -1500; x < 2800; x += 260) stroke([[x, 1400], [x + 60, 1400]], 5, { line: 'rgba(30,20,50,.35)' });
}
// the flat as a cut-away box; (dy, sq) animate the landing
const BX = 150, BW = 780, BT = 760, BB = 1345;
function flatBox(t, dy, sq, inside) {
  push(); translate(540, BB + dy); scale(1 / Math.sqrt(sq), sq); translate(-540, -BB);
  shape([[BX - 26, BT + 10], [BX - 10, BT - 40], [BX + BW + 10, BT - 40], [BX + BW + 26, BT + 10]], { fill: '#5f6c86', lw: 8 });
  shape(rect(BX, BT, BW, BB - BT), { fill: '#b7a6c9', lw: 11, shade: () => {
    for (let x = BX + 20; x < BX + BW; x += 120) fillOnly(rect(x, BT, 40, BB - BT), '#a996bd', { boil: 0 });
    shape(rr(BX + 40, BT + 70, 150, 190, 8), { fill: '#5d6b8a', lw: 6 }); stroke([[BX + 115, BT + 70], [BX + 115, BT + 260]], 5);
    shape(rr(BX + BW - 340, BB - 190, 300, 130, 30), { fill: '#d46a4f', lw: 6 }); shape(rr(BX + BW - 326, BB - 130, 272, 52, 18), { fill: '#e78367', lw: 5 });
    fillOnly(rect(BX, BB - 46, BW, 60), '#a0784e', { boil: 0 });
  } });
  // torn base: bricks and a pipe
  for (let i = 0; i < 9; i++) shape(rect(BX + 8 + i * 86, BB - 4, 70, 26 + hash(i) * 22), { fill: i % 2 ? '#c9764a' : '#b5633b', lw: 5 });
  inside();
  pop();
}
// billboard on the roof
function board(t, x = 540, y = 540, s = .92) {
  push(); translate(x, y); scale(s);
  for (const px of [-180, 180]) stroke([[px, 150], [px, 205]], 14);
  const st = t < 19.8 ? 0 : 1, hier = t >= 22.3;
  shape(rr(-320, -190, 640, 352, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-320, -190, 640, 92, 26), { fill: st ? '#e8392b' : '#2a9d8f', lw: 8 });
  text(st ? 'RÉVEIL DE DEMAIN' : 'LOYER AU M²', 0, -143, { font: '800 50px "Baloo 2"', fill: '#fff' });
  if (!st) {
    const n = Math.max(1, JUMP(t)), jj = JUMPS[n - 1], k = back(seg(q(t), jj, jj + .18), 2), [nm, pr] = CITY[n - 1];
    push(); translate(0, 2); scale(.75 + .25 * (n === 1 ? 1 : k || .2)); text(pr + ' €', 0, 0, { font: '400 124px Bungee', fill: n === 1 ? '#e8392b' : n === 5 ? '#1f8a5a' : '#2a9d8f' }); pop();
    text(nm, 0, 88, { font: '800 48px "Baloo 2"', fill: INK });
    text('charges comprises · LocService 2026', 0, 134, { font: '700 27px "Baloo 2"', fill: '#6b5f7a' });
    const sk = back(seg(q(t), 13.9, 14.15), 2);
    if (sk > 0 && n === 5) { push(); translate(228, 218); rotate(-.1); scale(sk); shape(rr(-170, -42, 340, 84, 18), { fill: '#ffe066', lw: 7 }); text('3× moins cher !', 0, 4, { font: '800 46px "Baloo 2"', fill: INK }); pop(); }
  } else if (!hier) {
    const f = Math.floor(t * 12); text(`0${Math.floor(hash(f) * 6)}:${Math.floor(hash(f + 9) * 6)}${Math.floor(hash(f + 5) * 10)} ?`, 0, 30, { font: '400 130px Bungee', fill: '#6b5f7a' });
  } else {
    const k = back(seg(q(t), 22.3, 22.55), 2.4);
    push(); translate(0, 34); scale(k || .001); rotate(-.05); text('HIER', 0, 0, { font: '400 170px Bungee', fill: '#e8392b' }); pop();
  }
  pop();
}
function phone(x, y, s = 1, a = 0, amount = 412, bar = 1) {   // « Il te reste ce mois »
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-110, -200, 220, 400, 30), { fill: '#2a2433', lw: 8 });
  shape(rr(-94, -178, 188, 352, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-100, -180, 200, 70), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -144, { font: '800 30px "Baloo 2"', fill: '#fff' });
      text('Il te reste', 0, -84, { font: '700 28px "Baloo 2"', fill: INK });
      text('ce mois', 0, -52, { font: '700 28px "Baloo 2"', fill: INK });
      text(amount == null ? '… €' : `${Math.round(amount)} €`, 0, 14, { font: '800 60px "Baloo 2"', fill: '#2a9d8f' });
      shape(rr(-70, 60, 140, 22, 10), { fill: '#e6e0d4', lw: 4, shade: () => fillOnly(rect(-75, 55, 140 * bar, 30), '#ffb020', { boil: .2 }) });
      text("montant d'exemple", 0, 120, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.4, 7.1, 15.2, 19.0, 23.7, 29.3];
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
  return { x: 300, y: FLOOR, s: 1.15, face: 1, t, nerv: .3, look: [.4, -.4], blink: blinkAt(tq, [2.5, 11.4, 18.2, 25.6]), mouth: { o: m.o * 1.1, w: m.w, sm: .4 }, armR: { h: [-44, 76], bend: 20 }, armL: { h: [44, 76], bend: -20 }, sq: 1 + .012 * Math.sin(tq * 3.1), headTilt: m.talking ? (m.o - .3) * .12 : Math.sin(tq * 1.7) * .03, ...o };
}
function V(t, o = {}) {
  const m = talk('VASK', t), tq = q(t);
  return { x: 840, y: FLOOR, s: .95, face: -1, lid: .55, look: [0, 0], blink: blinkAt(tq, [3.6, 10.0, 21.2, 27.6]), mouth: { o: m.o, w: m.w, sm: -.35 }, sq: 1 + .008 * Math.sin(tq * 2.3), headTilt: .12 + (m.talking ? (m.o - .3) * .07 : 0), ...o };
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
  const out = t > 5.05 ? eo(seg(t, 5.05, 5.4)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 10', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Téléporter son appart', 0, 0, { font: '800 76px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('là où c’est 3× moins cher ?', 0, 92, { font: '800 72px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-370, -32, 740, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça au pote qui paie trop cher', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(3.4, 'zap'); ev(3.5, 'count', { d: 1.2 }); ev(5.4, 'cut_silence'); ev(7.15, 'grab'); ev(7.3, 'suck'); ev(8.0, 'wipe');
ev(8.3, 'land', { who: 'VASK' }); ev(8.35, 'spit');
JUMPS.slice(1).forEach(j => { ev(j - .05, 'zap'); ev(j + .16, 'land', { who: j === 12.1 ? 'GARY' : 'VASK' }); ev(j + .1, 'ding'); });
ev(13.9, 'pop'); ev(14.0, 'ding2');
ev(19.8, 'pop'); ev(19.85, 'count', { d: 2.0 }); ev(22.32, 'logo'); ev(23.1, 'gulp');
ev(23.5, 'portal_open'); ev(23.7, 'wipe'); ev(23.85, 'spit'); ev(24.1, 'land', { who: 'GARY' });
ev(25.3, 'cloth'); ev(25.6, 'ding'); ev(26.2, 'count', { d: .8 }); ev(27.0, 'ding2');
ev(29.3, 'portal_open'); ev(29.6, 'logo'); ev(30.1, 'pop'); ev(30.5, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 5.4: the machine on its pedestal
  const [cx, cy, z] = lerpCam(t, 0, 5.4, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: popOpen(t - .2), sx: .9 });
  pedestal(PX, 1110);
  const on = t > 3.4;
  invitator(PX, 1110, .62, t, { on: on ? 1 : 0 });
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
  if (t < .4) { reset(); screenRect('#eaffd0', .6 * (1 - seg(t, .2, .4)) * (t > .2 ? 1 : 0)); }
}
function shotB(t) {   // 5.4 – 7.1: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 5.4, 7.1, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.1 – 8.0: the whole flat shakes and the portal swallows it
  const u = seg(t, 7.1, 8.0);
  cam(560, lerp(990, 940, u), lerp(1.2, 1.05, u), Math.sin(t * 34) * .018, 8 + 14 * u, t); flat(t);
  portal(PX, PY, 250 * (1 + 1.1 * ei(u)), t * 5, { open: 1, sx: .95 });
  pedestal(PX, 1110); invitator(PX, 1110, .62, t, { on: 1 });
  const tq = q(t);
  vask(V(t, { x: 860, look: [-.4, -.6], lid: .25, mouth: { o: .4, w: .7, sm: -.8 }, lean: -.1 * Math.sin(tq * 14), holdR: 'mug', armR: { h: [40, 100], bend: 44 } }));
  gary(G(t, { x: 250, look: [.6, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, lean: .1 * Math.sin(tq * 16), armR: { h: [80, -170 + Math.sin(tq * 20) * 16], bend: 30 }, armL: { h: [-60, -170], bend: -30 }, nerv: 1 }));
}
function world(t, gopt = {}, vopt = {}) {
  const k = Math.max(1, JUMP(t)), tj = JUMPS[k - 1], tl = tj + (k === 1 ? .34 : .16);
  city(t, k - 1);
  const u = seg(t, tj, tl), dy = t < tl ? -900 * (1 - u * u) : 0, sq = landSq(t, tl), hop = t < tl ? 1 : Math.max(0, 1 - (t - tl) / .3);
  if (t < tl) { push(); translate(0, 0); portal(540, 60, 330, t * 4, { open: 1, sx: 1.2 }); pop(); }
  flatBox(t, dy, sq, () => {
    board(t);
    const b = -Math.sin(hop * Math.PI) * 60;
    vask(V(t, { x: 700, y: BB - 14, s: .70, face: -1, bob: b, ...vopt }));
    gary(G(t, { x: 350, y: BB - 14, s: .76, bob: b, ...gopt }));
  });
  if (t >= tl && t < tl + .45) { const d = seg(t, tl, tl + .45); g.globalAlpha = 1 - d; for (let i = 0; i < 8; i++) { const sd = i % 2 ? 1 : -1; fillOnly(ell(540 + sd * (400 + d * 150 + i * 12), 1345 - hash(i) * 60 * d, 46 * (1 - d * .4), 34, 14), '#f3ead8', { boil: .6 }); } g.globalAlpha = 1; }
}
const jolt = t => JUMPS.some(j => t > j + .14 && t < j + .3) ? 12 : 0;
function shotC(t) {   // 8.0 – 15.2: from city to city, the rent falls
  const c = lerpCam(t, 8.0, 15.2, [540, 935, 1.0], [540, 925, 1.07]);
  cam(...c, 0, jolt(t), t);
  const tq = q(t), win = t > 13.8;
  world(t, { look: [.4, -.9], mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [win ? 70 : 110, -150 - Math.sin(tq * 9) * 18], bend: 30 }, armL: win ? { h: [-70, -160 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, nerv: .4 },
    { look: [-.4, -.5], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.5 } });
  if (t < 10.0) tag(t, 8.5, 'DIMENSION M-2', 'LOYERS AU MÈTRE CARRÉ', '#241339', '#9dffb0');
}
function shotCV(t) {   // 15.2 – 19.0: Vask, deadpan
  const c = lerpCam(t, 15.2, 19.0, [590, 950, 1.22], [600, 965, 1.33]);
  cam(...c);
  const fall = t > 17.6;
  world(t, { look: fall ? [.1, .2] : [.7, -.2], nerv: fall ? 1 : .3, pupil: fall ? 2.6 : undefined, mouth: { ...G(t).mouth, sm: fall ? -.9 : .9 } },
    { look: t > 16.8 ? [-.8, 0] : [.2, -.5], lid: .64, brow: -.3, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.4 } });
}
function shotCR(t) {   // 19.0 – 23.7: the alarm clock
  const c = t < 22.3 ? lerpCam(t, 19.0, 20.0, [540, 950, 1.12], [540, 930, 1.04]) : lerpCam(t, 22.3, 23.7, [540, 925, 1.1], [540, 925, 1.14]);
  cam(...c, 0, t > 22.3 && t < 22.5 ? 9 : 0, t);
  world(t, { look: t < 22.3 ? [.5, -.8] : [0, -.1], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: t < 22.2 ? { h: [80, -130], bend: 30 } : { h: [-44, 76], bend: 20 }, armL: t < 22.2 ? { h: [-60, -120], bend: -20 } : { h: [44, 76], bend: -20 } },
    { look: t > 22.1 ? [0, 0] : [-.6, -.3], lid: .68, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.5 } });
}
function shotE(t) {   // 23.7 – 29.3: the deadpan payoff back home
  let c = lerpCam(t, 23.7, 25.8, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 25.8) c = lerpCam(t, 25.8, 27.1, [690, 900, 1.5], [610, 990, 2.2]);
  cam(...c); flat(t);
  const up = eo(seg(t, 25.2, 25.6));
  let gp = G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: -.7 }, nerv: .6, sweat: 1.3 });
  gp = spit(gp, t, 23.85, 24.1, [PX, PY], 120); if (gp) gary(gp);
  vask(V(t, { x: 840, look: t < 25.2 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 27.3 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    const amt = t < 26.2 ? null : 412 * seg(t, 26.2, 27.0), bar = .6 * seg(t, 26.2, 27.0);
    phone(lerp(760, 600, up), lerp(1180, 990, up), .72 * up, -.1, amt, bar);
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 29.3 – end: end card through the portal (loops back to the year counter)
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 29.3), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 29.6, 29.9), 2.2);
  if (s > 0) {
    reset(); translate(540, 470); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 30.1, 30.4), 2);
  if (ps > 0) { reset(); phone(540, 1010, 1.0 * ps, .05 + Math.sin(t * 2) * .02, 412, .6); }
  const ts = back(seg(q(t), 30.5, 30.75), 2);
  if (ts > 0) { reset(); push(); translate(540, 1380); scale(ts); text('Et toi, ton loyer :', 0, -36, { font: '800 56px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('combien, pour combien de m² ?', 0, 34, { font: '800 56px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.4) shotA(t); else if (t < 7.1) shotB(t); else if (t < 8.0) shotC1(t); else if (t < 15.2) shotC(t);
  else if (t < 19.0) shotCV(t); else if (t < 23.7) shotCR(t); else if (t < 29.3) shotE(t); else shotF(t);
  wipe(t, 8.0); wipe(t, 23.7);
  if (t < 5.4) banner(t);
  if (t < 29.3) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
