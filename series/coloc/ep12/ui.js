// La Coloc · ép. 12 « Le loyer augmente » — calque 2D (1080×1920) : accroche complète dès l'image 0, bandeau de série, boîte de dialogue RPG
// (nom en couleur repère, texte tapé sur la voix), cartes d'insert (carnet, ticket, BudgetLoyer mode Foyer), carte de fin.
import { VO, WHO, T, DUR, HITS, SHOTS } from './story.js';

const cv = document.getElementById('ov'), g = cv.getContext('2d');
const W = 1080, H = 1920;
let DURS = {};
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const back = (t, s = 1.8) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const GOLD = '#e2c989', PAPER = '#f6f0e2', CORM = '"Cormorant Garamond"';

export async function overlayReady() {
  await Promise.all(['500 40px Cinzel', '700 40px Cinzel', `italic 500 40px ${CORM}`, `600 40px ${CORM}`, `700 40px ${CORM}`, `500 40px ${CORM}`].map(f => document.fonts.load(f, 'éàç€')));
  DURS = await (await fetch('voices/dur.json')).json();
}
function spaced(text, x, y, sp) { const ws = [...text].map(c => g.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let cx = x - tot / 2; [...text].forEach((c, i) => { g.fillText(c, cx + ws[i] / 2, y); cx += ws[i] + sp; }); }
function ornament(cx, y, w, a) {
  g.save(); g.globalAlpha = a; g.lineWidth = 2;
  for (const s of [-1, 1]) { const gr = g.createLinearGradient(cx, 0, cx + s * w, 0); gr.addColorStop(0, 'rgba(226,201,137,1)'); gr.addColorStop(1, 'rgba(226,201,137,0)'); g.strokeStyle = gr; g.beginPath(); g.moveTo(cx + s * 16, y); g.lineTo(cx + s * w, y); g.stroke(); }
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(cx, y - 8); g.lineTo(cx + 8, y); g.lineTo(cx, y + 8); g.lineTo(cx - 8, y); g.fill(); g.restore();
}
function plate(x, y, w, h, a = .82) {
  const bgr = g.createLinearGradient(0, y, 0, y + h); bgr.addColorStop(0, `rgba(14,18,34,${a})`); bgr.addColorStop(1, `rgba(6,8,18,${a + .06})`);
  g.fillStyle = bgr; g.fillRect(x, y, w, h);
  g.strokeStyle = 'rgba(214,190,130,.9)'; g.lineWidth = 2.5; g.strokeRect(x + .5, y + .5, w - 1, h - 1);
  g.strokeStyle = 'rgba(214,190,130,.35)'; g.lineWidth = 1; g.strokeRect(x + 8.5, y + 8.5, w - 17, h - 17);
  for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { g.fillStyle = GOLD; g.beginPath(); g.moveTo(cx, cy - 9); g.lineTo(cx + 9, cy); g.lineTo(cx, cy + 9); g.lineTo(cx - 9, cy); g.fill(); }
}
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const n = cur ? cur + ' ' + w : w; if (g.measureText(n).width > maxW && cur) { lines.push(cur); cur = w; } else cur = n; } if (cur) lines.push(cur); return lines; }
function shadowText(s, x, y) { g.save(); g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 14; g.shadowOffsetY = 3; g.fillText(s, x, y); g.restore(); }

// —— accroche (complète dès l'image 0), puis bandeau de série ——
function hook(t) {
  const out = 1 - ss(seg(t, 3.05, 3.3));
  if (out > 0) {
    g.save(); g.globalAlpha = out;
    const sh = g.createLinearGradient(0, 120, 0, 720); sh.addColorStop(0, 'rgba(4,5,12,.78)'); sh.addColorStop(.75, 'rgba(4,5,12,.55)'); sh.addColorStop(1, 'rgba(4,5,12,0)');
    g.fillStyle = sh; g.fillRect(0, 120, W, 600);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 46px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉPISODE 12', W / 2, 215, 8);
    ornament(W / 2, 262, 300, 1);
    g.font = `700 88px ${CORM}`; g.fillStyle = PAPER; shadowText('Le loyer augmente de 30 €…', W / 2, 352);
    g.font = `italic 700 92px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('… qui paie la hausse ?', W / 2, 452);
    // pastille « tague ton coloc »
    const pw = 620, px = W / 2 - pw / 2, py = 520;
    g.fillStyle = 'rgba(255,90,165,.92)'; g.beginPath(); g.roundRect(px, py, pw, 72, 36); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 2.5; g.stroke();
    g.font = `700 44px ${CORM}`; g.fillStyle = '#fff'; g.fillText('tague ton coloc', W / 2, py + 37);
    g.restore();
  }
  const pin = ss(seg(t, 3.3, 3.6)) * (1 - ss(seg(t, DUR - 2.6, DUR - 2.2)));
  if (pin > 0) {
    g.save(); g.globalAlpha = pin; g.textAlign = 'center'; g.textBaseline = 'middle';
    plate(W / 2 - 300, 160, 600, 70, .7);
    g.font = '700 34px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉP. 12', W / 2, 197, 6);
    g.restore();
  }
}
// —— boîte de dialogue ——
function dialog(t, v) {
  const d = DURS[v.id] || 3;
  // la réplique de marque s'arrête avec son plan (sinon elle déborde dans la version TikTok sans marque)
  if (/budgetloyer/i.test(v.sub) && t >= SHOTS.find(s => v.t >= s.a && v.t < s.b).b) return;
  const a = ss(seg(t, v.t - .12, v.t + .15)) * (1 - ss(seg(t, v.t + d + .15, v.t + d + .35)));
  if (a <= 0) return;
  const [name, col] = WHO[v.v];
  g.save(); g.globalAlpha = a; g.font = `600 52px ${CORM}`;
  const bw = 960, x = (W - bw) / 2, lines = wrap(v.sub, bw - 120), bh = 70 + lines.length * 62, y = 1488 - bh + (1 - a) * 14;
  plate(x, y, bw, bh, .84);
  g.font = `700 40px ${CORM}`; const nw = g.measureText(name).width + 60;
  g.fillStyle = 'rgba(10,12,24,.96)'; g.fillRect(x + 34, y - 30, nw, 58); g.strokeStyle = col; g.lineWidth = 3; g.strokeRect(x + 34.5, y - 29.5, nw - 1, 57);
  g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(name, x + 64, y - 1);
  g.font = `600 52px ${CORM}`; g.fillStyle = '#f4efe4';
  const n = v.sub.length, shown = Math.floor(n * clamp((t - v.t + .05) / (d * .9)));
  let k = shown; lines.forEach((L, i) => { const s = L.slice(0, Math.max(0, k)); k -= L.length + 1; g.fillText(s, x + 60, y + 66 + i * 62); });
  if (shown >= n && Math.floor(t * 2.5) % 2 === 0) { g.fillStyle = GOLD; const tx = x + bw - 50, ty = y + bh - 34; g.beginPath(); g.moveTo(tx - 10, ty - 6); g.lineTo(tx + 10, ty - 6); g.lineTo(tx, ty + 7); g.fill(); }
  g.restore();
}
// ——// —— cartes d'insert ——
function card(t, t0, t1, x, y, w, h, fn) {
  const a = back(seg(t, t0, t0 + .3), 1.6) * (1 - ss(seg(t, t1 - .25, t1)));
  if (a <= 0 || t > t1) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(a, a); g.translate(-w / 2, -h / 2); fn(w, h); g.restore();
}
function paper(w, h, rot = 0) { g.rotate(rot); g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2a1e'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4); }
function inserts(t) {
  // la lettre du proprio (montants d'exemple)
  card(t, T.lettre, 6.25, 150, 268, 780, 380, (w, h) => {
    paper(w, h, .01); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = '#a06a10'; g.fillText('LETTRE DU PROPRIÉTAIRE', w / 2, 54);
    g.font = `700 50px ${CORM}`; g.fillStyle = '#2a2030'; g.fillText('Révision annuelle du loyer', w / 2, 122);
    const k = ss(seg(t, T.lettre + .4, T.lettre + 1.2));
    g.font = '700 70px Cinzel'; g.fillStyle = '#2a2030'; g.fillText((1500 + Math.round(30 * k)).toLocaleString('fr-FR').replace(/\s/g, ' ') + ' €', w / 2, 212);
    if (k >= 1) { g.font = `700 52px ${CORM}`; g.fillStyle = '#c0337e'; g.fillText('+ 30 € par mois', w / 2, 290); }
    g.font = `italic 600 28px ${CORM}`; g.fillStyle = '#6a5a4a'; g.fillText('montants d’exemple', w / 2, 345);
  });
  // le fait sourcé : révision du loyer (service-public.gouv.fr F1311)
  card(t, T.irl, 16.15, 120, 262, 840, 430, (w, h) => {
    paper(w, h, -.01); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = '#11786e'; g.fillText('RÉVISION DU LOYER', w / 2, 54);
    [['1 fois par an', .2], ['si une clause du bail le prévoit', .7], ['plafonnée par l’indice des loyers (IRL)', 1.2]].forEach(([s_, d], i) => {
      if (t < T.irl + d) return; const k = back(seg(t, T.irl + d, T.irl + d + .25), 1.8);
      g.save(); g.translate(70, 128 + i * 82); g.scale(k, k); g.fillStyle = '#1f8a7e'; g.beginPath(); g.arc(0, 0, 20, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-2, 8); g.lineTo(10, -8); g.stroke();
      g.textAlign = 'left'; g.font = `700 46px ${CORM}`; g.fillStyle = '#2a2030'; g.fillText(s_, 40, 2); g.restore(); });
    g.font = `italic 600 28px ${CORM}`; g.fillStyle = '#6a5a4a'; g.fillText('source : service-public.gouv.fr (fiche F1311)', w / 2, 392);
  });
  // BudgetLoyer : mode Foyer, loyer partagé (un seul plan d'app, ≤ 2,5 s)
  card(t, T.app, T.app + 2.25, 545, 420, 400, 560, (w, h) => {
    g.fillStyle = '#10141c'; g.beginPath(); g.roundRect(0, 0, w, h, 40); g.fill();
    g.fillStyle = '#f7f9f6'; g.beginPath(); g.roundRect(16, 16, w - 32, h - 32, 28); g.fill();
    g.fillStyle = '#0d3b2e'; g.beginPath(); g.roundRect(16, 16, w - 32, 92, [28, 28, 0, 0]); g.fill();
    g.fillStyle = '#20E388'; g.font = '700 40px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BudgetLoyer', w / 2, 62);
    g.fillStyle = '#0d3b2e'; g.font = '600 30px Inter, sans-serif'; g.fillText('Foyer · loyer', w / 2, 146);
    const k = seg(t, T.app + .2, T.app + .9);
    g.fillStyle = '#10141c'; g.font = '700 34px Inter, sans-serif'; g.textAlign = 'left'; g.fillText('Total', 46, 208); g.textAlign = 'right'; g.fillText('1 530 €', w - 46, 208);
    [['Inès', '510 €'], ['Bastien', '510 €'], ['Momo', '510 €']].forEach(([n, v], i) => {
      const a = clamp(k * 3 - i); if (a <= 0) return; g.globalAlpha = a;
      g.fillStyle = '#4a4e58'; g.font = '600 30px Inter, sans-serif'; g.textAlign = 'left'; g.fillText(n, 66, 262 + i * 48);
      g.textAlign = 'right'; g.fillText(v, w - 46, 262 + i * 48); g.globalAlpha = 1; });
    if (k >= 1) { g.fillStyle = '#20E388'; g.beginPath(); g.roundRect(50, 420, w - 100, 62, 31); g.fill(); g.fillStyle = '#0d3b2e'; g.font = '700 32px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('+ 10 € chacun', w / 2, 452); }
    g.fillStyle = '#6a6a72'; g.font = 'italic 500 24px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('montants d’exemple', w / 2, h - 42);
  });
  // la date de la lettre
  card(t, T.date, 20.95, 230, 268, 620, 300, (w, h) => {
    paper(w, h, .015); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = '#a06a10'; g.fillText('DATE DE LA LETTRE', w / 2, 54);
    g.font = '700 96px Cinzel'; g.fillStyle = '#2a2030'; g.fillText('OCTOBRE', w / 2, 150);
    if (t > T.date + .7) { const k = back(seg(t, T.date + .7, T.date + .95), 1.8); g.save(); g.translate(w / 2, 240); g.rotate(-.04); g.scale(k, k); g.strokeStyle = '#c0337e'; g.lineWidth = 5; g.strokeRect(-220, -32, 440, 64); g.fillStyle = '#c0337e'; g.font = `700 44px ${CORM}`; g.fillText('ouverte : aujourd’hui', 0, 2); g.restore(); }
  });
  // les tacles : dégâts d'ego
  for (const H_ of HITS) { if (t < H_.t || t > H_.t + H_.d) continue; const k = back(seg(t, H_.t, H_.t + .22), 2.4), o = 1 - ss(seg(t, H_.t + H_.d - .25, H_.t + H_.d));
    g.save(); g.globalAlpha = o; g.translate(W / 2, 420 - 30 * seg(t, H_.t, H_.t + H_.d)); g.rotate(-.05); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 ${H_.big.length > 10 ? 70 : 92}px Cinzel`; g.lineWidth = 16; g.lineJoin = 'round'; g.strokeStyle = 'rgba(10,8,18,.92)'; g.strokeText(H_.big, 0, 0); g.fillStyle = H_.col; g.fillText(H_.big, 0, 0);
    g.font = `italic 700 46px ${CORM}`; g.lineWidth = 10; g.strokeText(H_.small, 0, 74); g.fillStyle = PAPER; g.fillText(H_.small, 0, 74); g.restore(); }
  // le verdict
  const v = back(seg(t, T.verdict, T.verdict + .35), 2) * (1 - ss(seg(t, T.end - .2, T.end)));
  if (v > 0 && t < T.end) {
    g.save(); g.translate(W / 2, 340); g.scale(v, v); g.rotate(-.04);
    plate(-380, -74, 760, 148, .88);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 34px Cinzel'; g.fillStyle = GOLD; spaced('LETTRE DU PROPRIO', 0, -28, 4);
    g.font = `italic 700 54px ${CORM}`; g.fillStyle = '#7ff0e0'; g.fillText('Sous le canapé, depuis octobre', 0, 32);
    g.restore();
  }
}
// —— carte de fin (≤ 2,5 s) ——
function endCard(t) {
  const a = ss(seg(t, T.end, T.end + .4));
  if (a <= 0) return;
  g.save(); g.globalAlpha = a * .62; g.fillStyle = '#04050c'; g.fillRect(0, 0, W, H); g.globalAlpha = a;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 40px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC', W / 2, 520, 6);
  ornament(W / 2, 566, 280, a);
  g.font = `700 80px ${CORM}`; g.fillStyle = PAPER; shadowText('Le loyer augmente :', W / 2, 660);
  g.font = `italic 700 72px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('parts égales ou selon la chambre ?', W / 2, 752);
  g.font = `600 46px ${CORM}`; g.fillStyle = '#ffb0d6'; g.fillText('Envoie ça à ton coloc', W / 2, 870);
  const b = back(seg(t, T.end + .5, T.end + .8), 1.8);
  if (b > 0) { g.save(); g.translate(W / 2, 1010); g.scale(b, b); g.fillStyle = '#20E388'; g.beginPath(); g.roundRect(-250, -48, 500, 96, 48); g.fill(); g.fillStyle = '#0d1a14'; g.font = '700 44px Inter, sans-serif'; g.fillText('BudgetLoyer.com', 0, 2); g.restore(); }
  g.restore();
}
export function drawOverlay(t) {
  g.clearRect(0, 0, W, H);
  hook(t);
  inserts(t);
  for (const v of VO) dialog(t, v);
  endCard(t);
  if (t > DUR - .35) { g.fillStyle = `rgba(0,0,0,${ss(seg(t, DUR - .35, DUR))})`; g.fillRect(0, 0, W, H); }
}
