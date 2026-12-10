// La Coloc · ép. 6 « Le Secret Santa » — calque 2D (1080×1920) : accroche complète dès l'image 0, bandeau de série, boîte de dialogue RPG
// (nom en couleur repère, texte tapé sur la voix), cartes d'insert (carnet, ticket, BudgetLoyer mode Foyer), carte de fin.
import { VO, WHO, T, DUR } from './story.js';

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
  const out = 1 - ss(seg(t, 6.6, 7.15));
  if (out > 0) {
    g.save(); g.globalAlpha = out;
    const sh = g.createLinearGradient(0, 120, 0, 720); sh.addColorStop(0, 'rgba(4,5,12,.78)'); sh.addColorStop(.75, 'rgba(4,5,12,.55)'); sh.addColorStop(1, 'rgba(4,5,12,0)');
    g.fillStyle = sh; g.fillRect(0, 120, W, 600);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 46px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉPISODE 6', W / 2, 215, 8);
    ornament(W / 2, 262, 300, 1);
    g.font = `700 100px ${CORM}`; g.fillStyle = PAPER; shadowText('Secret Santa à 10 €…', W / 2, 352);
    g.font = `italic 700 96px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('Qui a triché ?', W / 2, 452);
    // pastille « tague ton coloc »
    const pw = 470, px = W / 2 - pw / 2, py = 520;
    g.fillStyle = 'rgba(255,90,165,.92)'; g.beginPath(); g.roundRect(px, py, pw, 72, 36); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 2.5; g.stroke();
    g.font = `700 44px ${CORM}`; g.fillStyle = '#fff'; g.fillText('tague ton coloc', W / 2, py + 37);
    g.restore();
  }
  const pin = ss(seg(t, 6.9, 7.4)) * (1 - ss(seg(t, DUR - 2.6, DUR - 2.2)));
  if (pin > 0) {
    g.save(); g.globalAlpha = pin; g.textAlign = 'center'; g.textBaseline = 'middle';
    plate(W / 2 - 300, 160, 600, 70, .7);
    g.font = '700 34px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉP. 6', W / 2, 197, 6);
    g.restore();
  }
}
// —— boîte de dialogue ——
function dialog(t, v) {
  const d = DURS[v.id] || 3, a = ss(seg(t, v.t - .12, v.t + .15)) * (1 - ss(seg(t, v.t + d + .15, v.t + d + .35)));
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
  // les règles du Secret Santa (Inès, accroche) : budget 10 € → Inès 35 €
  card(t, 2.9, 7.0, 560, 640, 400, 330, (w, h) => {
    paper(w, h, .03); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2030';
    g.font = '700 26px Cinzel'; g.fillText('SECRET SANTA · COLOC', w / 2, 52);
    g.font = `600 40px ${CORM}`; g.fillText('Budget max :', w / 2, 120);
    g.font = `700 84px ${CORM}`; g.fillStyle = '#1f7a4a'; g.fillText('10 €', w / 2, 200);
    if (t > 4.3) { const k = back(seg(t, 4.3, 4.6), 2); g.save(); g.translate(w / 2, 280); g.rotate(-.08); g.scale(k, k); g.fillStyle = '#c0337e'; g.font = `italic 700 46px ${CORM}`; g.fillText('Inès : 35 €', 0, 0); g.restore(); }
  });
  // le ticket de Bastien : 9,99 €
  card(t, T.ticket, 11.7, 600, 600, 330, 430, (w, h) => {
    g.rotate(-.04); g.fillStyle = '#fbf8f0'; g.beginPath(); g.moveTo(0, 0); for (let i = 0; i <= 10; i++) g.lineTo(i * w / 10, i % 2 ? 12 : 0); g.lineTo(w, h); for (let i = 10; i >= 0; i--) g.lineTo(i * w / 10, h - (i % 2 ? 12 : 0)); g.closePath(); g.fill(); g.strokeStyle = '#3a2a1e'; g.lineWidth = 3; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2030';
    g.font = '700 26px Cinzel'; g.fillText('TICKET', w / 2, 56);
    g.font = '500 26px Inter, sans-serif'; g.textAlign = 'left'; g.fillText('1 tasse', 36, 130); g.textAlign = 'right'; g.fillText('9,99', w - 36, 130);
    g.strokeStyle = '#b9a882'; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(30, 180); g.lineTo(w - 30, 180); g.stroke(); g.setLineDash([]);
    g.textAlign = 'left'; g.font = '700 30px Inter, sans-serif'; g.fillText('TOTAL', 36, 228); g.textAlign = 'right'; g.fillText('9,99 €', w - 36, 228);
    g.textAlign = 'center'; g.fillStyle = '#1f7a4a'; g.font = `italic 700 40px ${CORM}`; g.fillText('reste : 0,01 €', w / 2, 320);
    g.fillStyle = '#6a5a50'; g.font = `italic 600 26px ${CORM}`; g.fillText('montants d’exemple', w / 2, 384);
  });
  // le bon de Momo
  card(t, T.bon, 23.7, 150, 262, 780, 400, (w, h) => {
    g.rotate(-.03); g.fillStyle = '#fff6dc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1fb4a2'; g.lineWidth = 8; g.setLineDash([22, 12]); g.strokeRect(14, 14, w - 28, h - 28); g.setLineDash([]);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2030';
    g.font = '700 40px Cinzel'; g.fillText('BON POUR', w / 2, 96);
    g.font = `italic 700 92px ${CORM}`; g.fillStyle = '#c0337e'; g.fillText('1 vaisselle', w / 2, 200);
    g.font = `italic 600 36px ${CORM}`; g.fillStyle = '#2a2030'; g.fillText('valable… à partir de demain', w / 2, 290);
    g.font = `italic 600 30px ${CORM}`; g.fillStyle = '#1f8a7e'; g.fillText('signé : Momo', w - 160, h - 54);
  });
  // le fait sourcé : 35 % ont déjà pensé à revendre
  card(t, T.fact, 28.5, 110, 520, 860, 470, (w, h) => {
    g.save(); g.translate(-110, -520); plate(110, 520, 860, 470, .88); g.restore();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 30px Cinzel'; g.fillStyle = GOLD; spaced('SECRET SANTA', w / 2, 66, 4);
    g.font = `700 130px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('35 %', w / 2, 180);
    g.font = `600 42px ${CORM}`; g.fillStyle = PAPER; g.fillText('ont déjà pensé à revendre', w / 2, 272); g.fillText('le cadeau reçu', w / 2, 322);
    g.font = `italic 600 30px ${CORM}`; g.fillStyle = '#aab4cc'; g.fillText('Français de 16 à 64 ans · Kantar pour eBay, oct. 2026', w / 2, 400);
  });
  // BudgetLoyer : repère Cadeaux (un seul plan d'app, 2,5 s)
  card(t, T.app, T.app + 2.5, 545, 420, 400, 560, (w, h) => {
    g.fillStyle = '#10141c'; g.beginPath(); g.roundRect(0, 0, w, h, 40); g.fill();
    g.fillStyle = '#f7f9f6'; g.beginPath(); g.roundRect(16, 16, w - 32, h - 32, 28); g.fill();
    g.fillStyle = '#0d3b2e'; g.beginPath(); g.roundRect(16, 16, w - 32, 92, [28, 28, 0, 0]); g.fill();
    g.fillStyle = '#20E388'; g.font = '700 40px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BudgetLoyer', w / 2, 62);
    g.fillStyle = '#0d3b2e'; g.font = '600 32px Inter, sans-serif'; g.fillText('Repère Cadeaux', w / 2, 150);
    g.fillStyle = '#10141c'; g.font = '600 30px Inter, sans-serif'; g.textAlign = 'left'; g.fillText('Repère', 50, 220); g.textAlign = 'right'; g.fillText('10 €', w - 50, 220);
    const k = seg(t, T.app + .3, T.app + 1.0), spent = Math.round(10 + 25 * k);
    g.textAlign = 'left'; g.fillText('Dépensé', 50, 272); g.textAlign = 'right'; g.fillStyle = spent > 10 ? '#d0342c' : '#10141c'; g.fillText(spent + ' €', w - 50, 272);
    g.fillStyle = '#e4e8e4'; g.beginPath(); g.roundRect(50, 310, w - 100, 22, 11); g.fill();
    g.fillStyle = spent > 10 ? '#d0342c' : '#20E388'; g.beginPath(); g.roundRect(50, 310, (w - 100) * Math.min(1, spent / 10), 22, 11); g.fill();
    if (t > T.app + 1.0) { g.fillStyle = '#fdeceb'; g.beginPath(); g.roundRect(40, 360, w - 80, 86, 16); g.fill(); g.fillStyle = '#b0241c'; g.font = '700 30px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('⚠ Repère dépassé', w / 2, 403); }
    g.fillStyle = '#6a6a72'; g.font = 'italic 500 24px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('montants d’exemple', w / 2, h - 40);
  });
  // le verdict
  const v = back(seg(t, T.verdict, T.verdict + .35), 2) * (1 - ss(seg(t, T.end - .3, T.end)));
  if (v > 0 && t < T.end) {
    g.save(); g.translate(W / 2, 330); g.scale(v, v); g.rotate(-.04);
    plate(-340, -70, 680, 140, .86);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = GOLD; spaced('BUDGET RESPECTÉ', 0, -26, 5);
    g.font = `italic 700 50px ${CORM}`; g.fillStyle = '#7ff0e0'; g.fillText('1 coloc sur 3', 0, 30);
    g.restore();
  }
}
// —— carte de fin (≤ 2,5 s) ——
function endCard(t) {
  const a = ss(seg(t, T.end, T.end + .4));
  if (a <= 0) return;
  g.save(); g.globalAlpha = a * .62; g.fillStyle = '#04050c'; g.fillRect(0, 0, W, H); g.globalAlpha = a;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 40px Cinzel'; g.fillStyle = GOLD; spaced('LE SECRET SANTA', W / 2, 520, 6);
  ornament(W / 2, 566, 280, a);
  g.font = `700 80px ${CORM}`; g.fillStyle = PAPER; shadowText('Ton Secret Santa,', W / 2, 660);
  g.font = `italic 700 72px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('c’est combien le budget ?', W / 2, 752);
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
