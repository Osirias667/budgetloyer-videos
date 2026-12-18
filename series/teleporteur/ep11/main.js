// Le Téléporteur à loyer · ép. 11 « Le loyer divisé par 8 » — Sci-Fi Sitcom Toon, BudgetLoyer reel (1080×1920, 24 fps)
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
  { id: 'g1', who: 'GARY', t: .3, subs: [[0, 1.25, ['Le loyer', 'est trop cher ?']], [1.25, 2.2, ['Pas de problème :']], [2.2, 4.05, ['j’invite nos DOUBLES', 'des autres dimensions…']], [4.05, 4.9, ['et on DIVISE !']]] },
  { id: 'v1', who: 'VASK', t: 5.5, subs: [[0, 1.5, ['… Ça a coûté combien ?']]] },
  { id: 'g2', who: 'GARY', t: 8.0, subs: [[0, 1.28, ['À deux :', '400 € chacun.']], [1.28, 2.67, ['À quatre…', '200 €.']], [2.67, 4.34, ['À huit…', '100 € !']], [4.34, 5.75, ['Je suis un génie !']]] },
  { id: 'v2', who: 'VASK', t: 14.05, subs: [[0, 1.66, ['Gary.', 'On est huit.']], [1.66, 2.9, ['Et y a', 'une seule douche.']], [2.9, 4.3, ['Ton tour…', 'c’est jeudi.']]] },
  { id: 'g3', who: 'GARY', t: 18.5, subs: [[0, .54, ['Attends…']], [.54, 2.4, ['pourquoi ils construisent', 'tous une machine ?!']], [2.4, 3.32, ['Huit machines…']], [3.32, 4.6, ['Huit FACTURES ?!']]] },
  { id: 'v4', who: 'VASK', t: 24.2, subs: [[0, .97, ['Ou alors…']], [.97, 2.4, ['on partage les frais', 'à deux.']], [2.4, 4.4, ['Mode Foyer,', 'sur BudgetLoyer.com.']]] },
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
// DOUBLEUR: a two-head dial that calls the doubles from the other dimensions
function invitator(x, y, s = 1, t = 0, { on = 0 } = {}) {
  push(); translate(x, y); scale(s);
  const tq = q(t), hum = on ? Math.sin(tq * 30) * 3 : 0;
  translate(hum, 0);
  for (const sx of [-1, 1]) { stroke([[sx * 70, -300], [sx * 100, -372]], 7); shape(ell(sx * 100, -380, 17, 17, 14), { fill: on && Math.floor(tq * 8) % 2 ? '#ffe066' : '#ff4fa3', lw: 5 }); }
  shape(rr(-170, -300, 340, 300, 22), { fill: '#ffc9e0', lw: 7, shade: () => fillOnly(rect(70, -310, 120, 320), '#f0a6c6', { boil: .3 }) });
  for (const [sx, c] of [[-1, '#ef5b3f'], [1, '#2a9d8f']]) {
    const dx = on ? Math.sin(tq * 9) * 8 * sx : 0;
    shape(ell(sx * 62 + dx, -222, 30, 32, 20), { fill: '#fff8ec', lw: 5 }); dot(sx * 62 + dx - 9, -224, 4); dot(sx * 62 + dx + 9, -224, 4);
    shape(spline([[sx * 62 - 48 + dx, -122], [sx * 62 - 36 + dx, -182], [sx * 62 + 36 + dx, -182], [sx * 62 + 48 + dx, -122]]), { fill: c, lw: 5 });
  }
  shape(rr(-150, -96, 300, 78, 10), { fill: '#1f2a33', lw: 5 });
  text(on ? 'LOYER ÷ 8' : 'DOUBLEUR', 0, -55, { font: '400 60px VT323', fill: on ? '#9dffb0' : '#ffd36e' });
  pop();
}
// dimension ×8: the doubles move in. Example amounts: rent 800 €, machine 900 € → 8 × 900 = 7 200 €
const JUMPS = [9.28, 10.67];           // « À quatre », « À huit »
const N_AT = t => t < JUMPS[0] ? 2 : t < JUMPS[1] ? 4 : 8;
// [kind, x, y, scale, arrival, palette, hat]
const PV = [
  null,
  { robe: '#e8b93c', robeS: '#b98a1d', pj: '#f3d9b0', pjS: '#d8b27c', slip: '#8fd0ff', slipS: '#5ea8dd' },
  { robe: '#8a4fd0', robeS: '#6433a3', pj: '#b7f0c8', pjS: '#7fce98', slip: '#ffd23c', slipS: '#d9a916' },
  { robe: '#e2553f', robeS: '#ad3524', pj: '#cfd8ee', pjS: '#9aa8cc', slip: '#9df03c', slipS: '#6fbd1d' },
];
const PG = [
  null,
  { helm: '#3b8fe0', helmS: '#2767ad', vest: '#f08a3c', vestS: '#c46520', shorts: '#6b6f86', shortsS: '#4d5168', shoe: '#e8392b', shoeS: '#b02418' },
  { helm: '#46b85a', helmS: '#2f8a40', vest: '#ff6fae', vestS: '#d24786', shorts: '#3f4a78', shortsS: '#2c355c', shoe: '#ffd23c', shoeS: '#d9a916' },
  { helm: '#f5c93c', helmS: '#c99a18', vest: '#3fae9f', vestS: '#26857a', shorts: '#b5563f', shortsS: '#8c3b28', shoe: '#8a4fd0', shoeS: '#6433a3' },
];
const CAST = [   // back row first
  ['V', 250, 1040, .58, JUMPS[1], 2, 'top'], ['G', 548, 1040, .68, JUMPS[1] + .08, 2, 'crown'], ['V', 835, 1040, .57, JUMPS[1] + .16, 3, 'party'], ['G', 1010, 1040, .62, JUMPS[1] + .24, 3, 'antenna'],
  ['G', 120, 1320, .80, JUMPS[0], 1, 'crown'], ['V', 955, 1320, .70, JUMPS[0] + .1, 1, 'antenna'],
];
function withPal(P, fn) { if (!P) return fn(); const old = {}; for (const k in P) { old[k] = PAL[k]; PAL[k] = P[k]; } fn(); Object.assign(PAL, old); }
function hat(kind, x, y, s) {
  push(); translate(x, y); scale(s);
  if (kind === 'crown') shape([[-52, 0], [-60, -62], [-28, -30], [0, -74], [28, -30], [60, -62], [52, 0]], { fill: '#ffd23c', lw: 6 });
  else if (kind === 'top') { shape(rr(-46, -96, 92, 92, 8), { fill: '#3a3340', lw: 6 }); fillOnly(rect(-44, -34, 88, 18), '#e8392b', { boil: .2 }); shape(rr(-78, -10, 156, 20, 8), { fill: '#3a3340', lw: 6 }); }
  else if (kind === 'party') { shape([[-44, 0], [0, -112], [44, 0]], { fill: '#ff4fa3', lw: 6 }); shape(ell(0, -116, 15, 15, 12), { fill: '#ffe066', lw: 5 }); }
  else for (const sx of [-1, 1]) { stroke([[sx * 14, 0], [sx * 38, -72]], 7); shape(ell(sx * 40, -80, 15, 15, 12), { fill: '#9dffb0', lw: 5 }); }
  pop();
}
function double(t, i, o = {}) {
  const [k, x, y, s, t0, p, h] = CAST[i];
  if (t < t0) return;
  const u = seg(t, t0, t0 + .28), fly = u < 1, tq = q(t);
  const px = lerp(540, x, u), py = lerp(760, y, u) - Math.sin(u * Math.PI) * 190, sc = s * lerp(.35, 1, eo(u * 1.6)), sq = fly ? 1.18 : landSq(t, t0 + .28);
  const bob = fly ? 0 : -Math.abs(Math.sin(tq * 4.2 + i * 1.3)) * (o.hop ?? 14), face = x > 540 ? -1 : 1;
  withPal((k === 'V' ? PV : PG)[p], () => {
    if (k === 'V') vask({ x: px, y: py, s: sc, sq, face, t, bob, lid: .5, look: o.look || [.3, -.4], mouth: { o: 0, w: 1, sm: o.sm ?? -.2 }, blink: blinkAt(tq, [9.9 + i * .37, 12.6 + i * .3, 16.2 + i * .31, 20.1 + i * .3]), headTilt: .1, lean: .02, ...(o.V || {}) });
    else gary({ x: px, y: py, s: sc, sq, face, t, bob, nerv: .2, look: o.look || [.3, -.4], mouth: { o: .15, w: 1, sm: o.sm ?? .9 }, blink: blinkAt(tq, [10.4 + i * .31, 13.1 + i * .27, 15.6 + i * .33, 21.3 + i * .2]), headTilt: Math.sin(tq * 2 + i) * .05, ...(o.G || { armR: { h: [60, -110 + Math.sin(tq * 8 + i) * 16], bend: 24 } }) });
  });
  const hy = k === 'V' ? -572 : -398, hx = k === 'V' ? 66 * face : 0;
  hat(h, px + hx * sc, py + bob * 1 + hy * sc * sq, sc * (k === 'V' ? .95 : .9));
}
// small home-made machines of the doubles
const GCOL = ['#ffc9e0', '#bfe7c8', '#ffd98a', '#b9c8ff', '#ffb59c', '#c9f0f4', '#e3c4ff', '#f4f1ea'];
const GAD = [[540, 1325, .52, 18.4], [250, 1325, .46, 19.5], [830, 1325, .46, 19.7], [400, 1050, .40, 19.95], [700, 1050, .40, 20.15], [130, 1050, .38, 20.35], [20, 1050, .36, 20.6], [925, 1050, .34, 20.8]];
function gadget(t, i) {
  const [x, y, s, t0] = GAD[i]; if (t < t0) return;
  const k = back(seg(q(t), t0, t0 + .2), 2.4), tq = q(t);
  push(); translate(x + Math.sin(tq * 28 + i) * 2, y); scale(s * k);
  for (let j = 0; j < 3; j++) { const u = (t * .9 + j / 3 + i * .21) % 1; g.globalAlpha = (1 - u) * .8; fillOnly(ell(60 + Math.sin(u * 5 + j) * 22, -270 - u * 170, 22 + u * 34, 20 + u * 30, 14), '#f3ead8', { boil: .6 }); g.globalAlpha = 1; }
  shape(rr(44, -270, 34, 60, 6), { fill: '#8a8f9e', lw: 6 });
  shape(rr(-120, -220, 240, 220, 24), { fill: GCOL[i], lw: 8, shade: () => fillOnly(rect(50, -230, 90, 240), 'rgba(40,20,60,.14)', { boil: .3 }) });
  shape(ell(-38, -134, 46, 46, 26), { fill: '#fff8ec', lw: 7 }); const a = tq * 6 + i; stroke([[-38, -134], [-38 + Math.cos(a) * 34, -134 + Math.sin(a) * 34]], 7, { line: '#e8392b' });
  for (let j = 0; j < 3; j++) shape(ell(64, -176 + j * 42, 14, 14, 12), { fill: Math.floor(tq * 6 + j + i) % 3 ? '#8a8f9e' : ['#e8392b', '#ffd23c', '#46b85a'][j], lw: 5 });
  shape(rr(-96, -66, 192, 46, 8), { fill: '#1f2a33', lw: 5 }); text('N° ' + (i + 1), 0, -42, { font: '400 46px VT323', fill: '#9dffb0' });
  pop();
}
// hanging board: rent per person → shower rota → bills
const DAYS = [['LUN', 'Vask 3'], ['MAR', 'Gary 2'], ['MER', 'Vask 1'], ['JEU', 'GARY']];
function board(t, x = 540, y = 474, s = .98) {
  push(); translate(x, y); scale(s);
  for (const px of [-200, 200]) stroke([[px, -500], [px, -180]], 8);
  const st = t < 13.9 ? 0 : t < 18.4 ? 1 : 2;
  shape(rr(-330, -190, 660, 352, 26), { fill: '#fbf8f1', lw: 9 });
  shape(rr(-330, -190, 660, 92, 26), { fill: ['#2a9d8f', '#5b6fd6', '#e8392b'][st], lw: 8 });
  text(['LOYER PAR PERSONNE', 'PLANNING DOUCHE', 'FACTURE DES MACHINES'][st], 0, -143, { font: '800 48px "Baloo 2"', fill: '#fff' });
  if (st === 0) {
    const n = N_AT(t), tj = n === 2 ? 7.7 : n === 4 ? JUMPS[0] : JUMPS[1], show = n === 2 || t > tj + .68 ? 1 : 0, kk = n === 2 ? 1 : back(seg(q(t), tj + .68, tj + .86), 2.2);
    if (show) { push(); translate(0, 0); scale(.7 + .3 * kk); text(`${800 / n} €`, 0, 0, { font: '400 140px Bungee', fill: n === 2 ? '#e8392b' : n === 4 ? '#e8912a' : '#1f8a5a' }); pop(); }
    else { const f = Math.floor(t * 14); text(`${100 + Math.floor(hash(f) * 300)} €`, 0, 0, { font: '400 140px Bungee', fill: '#b9b0c6' }); }
    text(`800 € ÷ ${n} colocs`, 0, 92, { font: '800 50px "Baloo 2"', fill: INK });
    text('montants d’exemple', 0, 136, { font: '700 26px "Baloo 2"', fill: '#6b5f7a' });
  } else if (st === 1) {
    DAYS.forEach(([d, n], i) => {
      const cx = -237 + i * 158, hot = i === 3 && t > 17.72, kk = hot ? 1 + .12 * Math.max(0, 1 - (t - 17.72) * 3) : 1;
      push(); translate(cx, 26); scale(kk);
      shape(rr(-70, -100, 140, 210, 16), { fill: hot ? '#ffe066' : '#eef0fb', lw: 6 });
      text(d, 0, -66, { font: '400 40px Bungee', fill: hot ? '#e8392b' : '#5b6fd6' });
      shape(spline([[0, -32], [20, 2], [12, 22], [-12, 22], [-20, 2]]), { fill: '#6cc4e8', lw: 5 });
      text(i === 3 && !hot ? '?' : n, 0, 72, { font: '800 34px "Baloo 2"', fill: INK });
      pop();
    });
  } else {
    const n = GAD.filter(v => t >= v[3]).length, tot = t > 21.8, kk = tot ? back(seg(q(t), 21.8, 22.02), 2.4) : 1;
    text(`${n} machine${n > 1 ? 's' : ''} × 900 €`, 0, tot ? -57 : -20, { font: '800 50px "Baloo 2"', fill: INK });
    if (tot) { push(); translate(0, 46); scale(kk || .001); rotate(-.03); text('7 200 €', 0, 0, { font: '400 128px Bungee', fill: '#e8392b' }); pop(); }
    text('montants d’exemple', 0, 136, { font: '700 26px "Baloo 2"', fill: '#6b5f7a' });
  }
  pop();
}
function phone(x, y, s = 1, a = 0, k = 1) {   // « Mode Foyer » : frais communs partagés
  push(); translate(x, y); scale(s); rotate(a);
  shape(rr(-125, -215, 250, 430, 32), { fill: '#2a2433', lw: 8 });
  shape(rr(-108, -192, 216, 384, 18), {
    fill: '#fff8ec', lw: 5, shade: () => {
      fillOnly(rect(-115, -195, 230, 72), '#2a9d8f', { boil: .2 });
      text('BudgetLoyer', 0, -157, { font: '800 33px "Baloo 2"', fill: '#fff' });
      text('Foyer · à deux', 0, -96, { font: '800 29px "Baloo 2"', fill: INK });
      text('Loyer 800 €', 0, -54, { font: '700 29px "Baloo 2"', fill: '#6b5f7a' });
      [['Gary', '#ef5b3f'], ['Vask', '#2a9d8f']].forEach(([n, c], i) => {
        const y0 = -22 + i * 82, v = Math.round(400 * clamp(k * 1.4 - i * .4, 0, 1));
        shape(rr(-94, y0, 188, 70, 14), { fill: '#fff', lw: 4 }); shape(ell(-76, y0 + 35, 12, 12, 14), { fill: c, lw: 4 });
        text(n, -58, y0 + 37, { font: '700 25px "Baloo 2"', fill: INK, align: 'left' }); text(v + ' €', 86, y0 + 37, { font: '800 29px "Baloo 2"', fill: '#2a9d8f', align: 'right' });
      });
      text("montants d'exemple", 0, 168, { font: '700 20px "Baloo 2"', fill: '#6b5f7a' });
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
const CUTS = [5.25, 7.05, 13.9, 18.4, 23.3, 29.0];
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
  const out = t > 4.95 ? eo(seg(t, 4.95, 5.25)) : 0; if (out >= 1) return;
  reset(); translate(0, -320 * out);
  shape(rr(70, 150, 940, 74, 37), { fill: '#241339', lw: 6 });
  text('LE TÉLÉPORTEUR À LOYER · ÉP. 11', 540, 188, { font: '400 43px Bungee', fill: '#ffe066' });
  shape(rr(40, 236, 1000, 270, 40), { fill: 'rgba(36,19,57,.72)', lw: 0, stroke: false });
  push(); translate(540, 300); rotate(-.03);
  text('Diviser son loyer par 8 ?', 0, 0, { font: '800 76px "Baloo 2"', fill: '#fff', outlineW: 16 });
  text('Il invite ses doubles…', 0, 92, { font: '800 72px "Baloo 2"', fill: '#ffe066', outlineW: 16 });
  pop();
  push(); translate(540, 472); shape(rr(-370, -32, 740, 64, 32), { fill: '#ff4fa3', lw: 5 }); text('Envoie ça à ton coloc', 0, 2, { font: '800 36px "Baloo 2"', fill: '#fff' }); pop();
}

// —— events (sound) ——
const EV = [];
const ev = (t, type, o = {}) => EV.push({ t: +t.toFixed(3), type, ...o });
for (const v of VO) ev(v.t, 'voice', { id: v.id, who: v.who });
ev(.2, 'portal_open'); ev(2.5, 'zap'); ev(4.6, 'ding2'); ev(5.25, 'cut_silence'); ev(7.1, 'grab'); ev(7.2, 'suck'); ev(7.7, 'wipe');
JUMPS.forEach((j, i) => { ev(j - .05, 'portal_open'); ev(j + .05, 'spit'); });
CAST.forEach(c => ev(c[4] + .28, 'land', { who: c[0] === 'G' ? 'GARY' : 'VASK' }));
ev(9.96, 'ding'); ev(11.35, 'ding'); ev(11.45, 'ding2'); ev(13.9, 'pop'); ev(17.74, 'ding2');
GAD.slice(1).forEach(v => ev(v[3], 'pop')); ev(20.2, 'count', { d: .7 }); ev(21.82, 'logo'); ev(22.75, 'gulp');
ev(23.1, 'suck'); ev(23.3, 'wipe'); ev(25.0, 'cloth'); ev(25.4, 'ding'); ev(25.9, 'count', { d: .8 }); ev(26.8, 'ding2');
ev(29.0, 'portal_open'); ev(29.3, 'logo'); ev(29.8, 'pop'); ev(30.2, 'pop');
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// —— shots ——
const PX = 560, PY = 760;
function shotA(t) {   // 0 – 5.25: the machine on its pedestal, a silhouette already waits in the portal
  const [cx, cy, z] = lerpCam(t, 0, 5.25, [560, 1060, 1.12], [560, 1010, 1.24]);
  cam(cx, cy, z, 0, t > .2 && t < .5 ? 10 : 0, t); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: t < .2 ? 1 : popOpen(t - .2 + .2), sx: .9 });
  const pk = eo(seg(t, 2.6, 3.4));   // two doubles peek out
  if (pk > 0) { g.globalAlpha = pk; withPal(PG[1], () => gary(G(t, { x: PX - 80, y: PY + 190, s: .55 * pk, mouth: { o: .2, w: 1, sm: 1 }, armR: { h: [60, -120 + Math.sin(q(t) * 12) * 18], bend: 24 } }))); withPal(PV[1], () => vask(V(t, { x: PX + 75, y: PY + 200, s: .46 * pk, mouth: { o: 0, w: 1, sm: -.3 } }))); g.globalAlpha = 1; }
  pedestal(PX, 1110);
  invitator(PX, 1110, .62, t, { on: t > 2.5 || t < .1 ? 1 : 0 });
  const tq = q(t), hop = t > .3 ? Math.abs(Math.sin(tq * 6)) * 18 : 0;
  gary(G(t, { x: 230, bob: -hop, look: [.7, -.4], mouth: { ...G(t).mouth, sm: .9 }, armR: { h: [80, -150 + Math.sin(tq * 9) * 14], bend: 30 }, armL: { h: [-50, -170 - Math.sin(tq * 9) * 14], bend: -30 }, nerv: .8 }));
  vask(V(t, { x: 900, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: t < 2.5 ? [-.6, -.2] : [-.7, .2], lid: t < .4 ? .3 : .55 }));
}
function shotB(t) {   // 5.25 – 7.05: close-up, Vask
  const [cx, cy, z] = lerpCam(t, 5.25, 7.05, [880, 700, 2.3], [880, 690, 2.5]);
  cam(cx, cy, z); flat(t);
  portal(PX, PY, 250, t * 3.1, { open: 1, sx: .9 });
  vask(V(t, { x: 880, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, look: [-.7, .2], lid: .68, brow: -.4, mouth: { ...V(t).mouth, sm: -.6 } }));
}
function shotC1(t) {   // 7.05 – 7.7: the portal swells
  const u = seg(t, 7.05, 7.7);
  cam(560, lerp(990, 940, u), lerp(1.2, 1.05, u), Math.sin(t * 34) * .018, 8 + 14 * u, t); flat(t);
  portal(PX, PY, 250 * (1 + 1.1 * ei(u)), t * 5, { open: 1, sx: .95 });
  pedestal(PX, 1110); invitator(PX, 1110, .62, t, { on: 1 });
  const tq = q(t);
  vask(V(t, { x: 860, look: [-.4, -.6], lid: .25, mouth: { o: .4, w: .7, sm: -.8 }, lean: -.1 * Math.sin(tq * 14), holdR: 'mug', armR: { h: [40, 100], bend: 44 } }));
  gary(G(t, { x: 250, look: [.6, -.6], mouth: { o: .9, w: 1.1, sm: 1 }, armR: { h: [80, -170 + Math.sin(tq * 20) * 16], bend: 30 }, armL: { h: [-60, -170], bend: -30 }, nerv: 1 }));
}
// the flat, cleared out, with a landing for the back row
function room(t) {
  fillOnly(rect(X0, -1400, X1 - X0, 2800), '#5a3f8c', { boil: 0 });
  for (let x = -1500; x < 2800; x += 140) fillOnly(rect(x, -1400, 60, 2740), '#634799', { boil: 0 });
  for (let i = 0; i < 16; i++) { const x = hash(i + 3) * 1300 - 110, y = -60 + hash(i + 40) * 1000, r = 5 + hash(i + 9) * 8, tw = .5 + .5 * Math.sin(t * 4 + i * 2); dot(x, y, r * (.6 + .5 * tw), i % 3 ? '#8f76cc' : '#ffe066'); }
  const b = JUMPS.some(j => t > j - .05 && t < j + .5) ? 1.14 : 1;
  portal(540, 770, 330 * b, t * 3, { open: 1, sx: 1.12 });
  shape(rect(X0, 1030, X1 - X0, 330), { fill: '#7c5a9e', lw: 7, shade: () => fillOnly(rect(X0, 1028, X1 - X0, 26), '#9a77bd', { boil: 0 }) });
  shape(rect(X0, 1320, X1 - X0, 900), { fill: '#a0784e', lw: 7 });
  for (let k = 0; k < 5; k++) stroke([[X0, 1370 + k * 70 + k * k * 10], [X1, 1370 + k * 70 + k * k * 10]], 4, { line: '#85613d' });
}
function world(t, gopt = {}, vopt = {}, dopt = {}) {
  room(t);
  const gd = t >= 18.4;
  if (gd) for (const i of [3, 4, 5, 6, 7]) gadget(t, i);
  for (let i = 0; i < 4; i++) double(t, i, dopt);
  board(t);
  if (gd) for (const i of [1, 2]) gadget(t, i);
  for (let i = 4; i < 6; i++) double(t, i, dopt);
  gary(G(t, { x: 390, y: 1325, s: .95, ...gopt }));
  vask(V(t, { x: 700, y: 1325, s: .80, face: -1, ...vopt }));
  if (gd) gadget(t, 0);
}
const jolt = t => JUMPS.some(j => t > j + .26 && t < j + .5) ? 11 : 0;
function shotC(t) {   // 7.7 – 13.9: 2, 4, 8 flatmates; the rent per head falls
  const c = lerpCam(t, 7.7, 13.9, [540, 925, 1.0], [540, 915, 1.04]);
  cam(...c, 0, jolt(t), t);
  const tq = q(t), win = t > 11.3;
  world(t, { look: [.4, -.9], bob: win ? -Math.abs(Math.sin(tq * 7)) * 26 : 0, mouth: { ...G(t).mouth, sm: 1 }, armR: { h: [win ? 70 : 90, -150 - Math.sin(tq * 9) * 18], bend: 30 }, armL: win ? { h: [-70, -160 + Math.sin(tq * 9) * 18], bend: -30 } : { h: [-40, 70], bend: -20 }, nerv: .4 },
    { look: [-.4, -.5], lid: .6, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.5 } });
  if (t < 9.2) tag(t, 7.95, 'DIMENSION ×8', 'COLOC MULTIVERS', '#241339', '#9dffb0');
}
function shotCV(t) {   // 13.9 – 18.4: Vask, deadpan, the shower rota
  const c = lerpCam(t, 13.9, 18.4, [540, 905, 1.01], [545, 905, 1.07]);
  cam(...c);
  const fall = t > 17.7;
  world(t, { look: fall ? [.3, -1] : [.7, -.2], nerv: fall ? 1 : .3, pupil: fall ? 2.6 : undefined, mouth: { ...G(t).mouth, o: fall ? .5 : 0, sm: fall ? -.9 : .9 } },
    { look: t > 16.9 ? [-.8, 0] : [.2, -.4], lid: .64, brow: -.3, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.4 } }, { hop: 5, look: [.4, -.7], sm: .1, G: { armR: { h: [44, 76], bend: -20 } } });
}
function shotCR(t) {   // 18.4 – 23.3: everybody builds a machine
  const c = t < 21.75 ? lerpCam(t, 18.4, 19.4, [520, 910, 1.1], [540, 915, 1.0]) : lerpCam(t, 21.75, 23.3, [540, 905, 1.04], [540, 900, 1.1]);
  cam(...c, 0, t > 21.8 && t < 22.05 ? 10 : 0, t);
  const tq = q(t);
  world(t, { look: t < 21.8 ? [Math.sin(tq * 5) * .9, -.2] : [.2, -1], pupil: 2.6, nerv: 1, sweat: 1 + (t * 1.5) % 1, mouth: { ...G(t).mouth, sm: -.9 }, armR: t < 22.7 ? { h: [80, -130], bend: 30 } : { h: [44, 76], bend: -20 }, armL: t < 22.7 ? { h: [-60, -120], bend: -20 } : { h: [-44, 76], bend: 20 } },
    { look: t > 22.4 ? [0, 0] : [-.6, -.3], lid: .68, holdR: 'mug', armR: { h: [40, 100], bend: 44 }, mouth: { ...V(t).mouth, sm: -.5 } }, { hop: 10, look: [.2, .8], sm: 1, G: { armR: { h: [56, 20 + Math.sin(tq * 14) * 26], bend: 16 } } });
}
function shotE(t) {   // 23.3 – 29.0: the deadpan payoff, just the two of them
  let c = lerpCam(t, 23.3, 25.4, [700, 900, 1.35], [690, 900, 1.5]);
  if (t > 25.4) c = lerpCam(t, 25.4, 26.5, [690, 900, 1.5], [610, 990, 2.1]);
  cam(...c); flat(t);
  const up = eo(seg(t, 24.95, 25.35));
  gary(G(t, { x: 330, look: [.8, -.1], mouth: { o: 0, w: .6, sm: t > 27.4 ? .3 : -.7 }, nerv: .6, sweat: 1.3 }));
  vask(V(t, { x: 840, look: t < 24.95 ? [-.8, 0] : [-.1, .1], lid: .58, brow: .2, mouth: { ...V(t).mouth, sm: t > 27.3 ? .5 : .25, skew: .4 }, armR: { h: [lerp(40, 190, up), lerp(110, 90, up)], bend: -40 } }));
  if (up > 0) {
    phone(lerp(760, 600, up), lerp(1180, 985, up), .70 * up, -.1, seg(t, 25.9, 26.8));
    hand(lerp(780, 640, up), lerp(1250, 1140, up), -1.9, 19, PAL.skinV, { fist: true });
  }
}
function shotF(t) {   // 29.0 – end: end card through the portal
  reset(); screenRect('#241339');
  portal(540, 820, 470, t * 2, { open: popOpen(t - 29.0), sx: 1 });
  screenRect('#241339', .45);
  const s = back(seg(q(t), 29.2, 29.5), 2.2);
  if (s > 0) {
    reset(); translate(540, 400); scale(s); rotate(-.05);
    text('BUDGETLOYER', 10, 10, { font: '400 112px Bungee', fill: '#ff4fa3', outlineW: 20, outlineCol: INK });
    text('BUDGETLOYER', 0, 0, { font: '400 112px Bungee', fill: '#fff3d6', outlineW: 20, outlineCol: INK });
    text('.COM', 0, 120, { font: '400 80px Bungee', fill: '#ffe066', outlineW: 16, outlineCol: INK });
  }
  const ps = back(seg(q(t), 29.6, 29.9), 2);
  if (ps > 0) { reset(); phone(540, 930, 1.25 * ps, .04 + Math.sin(t * 2) * .02, 1); }
  const ts = back(seg(q(t), 29.95, 30.2), 2);
  if (ts > 0) { reset(); push(); translate(540, 1350); scale(ts); text('Et toi, ton loyer :', 0, -36, { font: '800 60px "Baloo 2"', fill: '#fff', outlineW: 11 }); text('vous êtes combien à le payer ?', 0, 38, { font: '800 60px "Baloo 2"', fill: '#ffe066', outlineW: 11 }); pop(); }
}

function render(t) {
  frame(t); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < 5.25) shotA(t); else if (t < 7.05) shotB(t); else if (t < 7.7) shotC1(t); else if (t < 13.9) shotC(t);
  else if (t < 18.4) shotCV(t); else if (t < 23.3) shotCR(t); else if (t < 29.0) shotE(t); else shotF(t);
  wipe(t, 7.7); wipe(t, 23.3, .2);
  if (t < 5.25) banner(t);
  if (t < 29.0) subs(t);
}
window.render = render;
await Promise.all(['800 50px "Baloo 2"', '700 50px "Baloo 2"', '400 50px VT323', '400 50px Bungee'].map(f => document.fonts.load(f, 'é€ç²')));
render(0);
window.READY = true;
