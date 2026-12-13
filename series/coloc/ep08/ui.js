// La Coloc · ép. 8 « Studio ou coloc ? » — calque 2D (1080×1920) : accroche complète dès l'image 0, bandeau de série, boîte de dialogue RPG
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
  const out = 1 - ss(seg(t, 3.95, 4.4));
  if (out > 0) {
    g.save(); g.globalAlpha = out;
    const sh = g.createLinearGradient(0, 120, 0, 720); sh.addColorStop(0, 'rgba(4,5,12,.78)'); sh.addColorStop(.75, 'rgba(4,5,12,.55)'); sh.addColorStop(1, 'rgba(4,5,12,0)');
    g.fillStyle = sh; g.fillRect(0, 120, W, 600);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 46px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉPISODE 8', W / 2, 215, 8);
    ornament(W / 2, 262, 300, 1);
    g.font = `700 100px ${CORM}`; g.fillStyle = PAPER; shadowText('Momo veut un studio…', W / 2, 352);
    g.font = `italic 700 96px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('Il part ou il reste ?', W / 2, 452);
    // pastille « tague ton coloc »
    const pw = 470, px = W / 2 - pw / 2, py = 520;
    g.fillStyle = 'rgba(255,90,165,.92)'; g.beginPath(); g.roundRect(px, py, pw, 72, 36); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 2.5; g.stroke();
    g.font = `700 44px ${CORM}`; g.fillStyle = '#fff'; g.fillText('tague ton coloc', W / 2, py + 37);
    g.restore();
  }
  const pin = ss(seg(t, 4.3, 4.8)) * (1 - ss(seg(t, DUR - 2.6, DUR - 2.2)));
  if (pin > 0) {
    g.save(); g.globalAlpha = pin; g.textAlign = 'center'; g.textBaseline = 'middle';
    plate(W / 2 - 300, 160, 600, 70, .7);
    g.font = '700 34px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉP. 8', W / 2, 197, 6);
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
  // l'annonce rêvée de Momo : un studio rien qu'à lui
  card(t, T.env, 4.2, 380, 625, 320, 240, (w, h) => {
    g.scale(.8, .8); w = 400; h = 300; g.rotate(.03); g.fillStyle = '#f6f0e2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2a1e'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
    g.fillStyle = '#1fb4a2'; g.fillRect(4, 4, w - 8, 62);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 30px Cinzel'; g.fillStyle = '#fff'; g.fillText('À LOUER', w / 2, 36);
    g.font = `700 70px ${CORM}`; g.fillStyle = '#2a2030'; g.fillText('Studio', w / 2, 128);
    g.font = `italic 600 42px ${CORM}`; g.fillStyle = '#c0337e'; g.fillText('rien qu’à toi', w / 2, 190);
    g.font = `600 30px ${CORM}`; g.fillStyle = '#5a4a3a'; g.fillText('1 pièce · 1 seul nom sur le bail', w / 2, 248);
  });
  // la comparaison : chambre en coloc contre studio, 73 € d'écart
  card(t, T.colis, 18.55, 170, 245, 740, 380, (w, h) => {
    g.save(); g.translate(-170, -245); plate(170, 245, 740, 380, .88); g.restore();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 30px Cinzel'; g.fillStyle = GOLD; spaced('LOYER MOYEN · PAR MOIS', w / 2, 58, 3);
    const k = ss(seg(t, T.colis + .25, T.colis + 1.2));
    [['Chambre en coloc', 514, '#ff9ccb'], ['Studio', 587, '#7ff0e0']].forEach(([n, v, c], i) => {
      const y = 130 + i * 92, bw = 380 * (v / 587) * k;
      g.textAlign = 'left'; g.font = `600 36px ${CORM}`; g.fillStyle = PAPER; g.fillText(n, 40, y);
      g.fillStyle = c; g.fillRect(40, y + 22, bw, 30);
      g.textAlign = 'right'; g.font = `700 44px ${CORM}`; g.fillStyle = c; g.fillText(Math.round(v * k) + ' €', w - 40, y + 32);
    });
    if (t > T.colis + 1.5) { const b = back(seg(t, T.colis + 1.5, T.colis + 1.8), 2); g.save(); g.translate(w / 2, 300); g.scale(b, b); g.textAlign = 'center'; g.font = `italic 700 54px ${CORM}`; g.fillStyle = '#ffd27a'; g.fillText('+ 73 € par mois', 0, 0); g.restore(); }
    g.textAlign = 'center'; g.font = `italic 600 26px ${CORM}`; g.fillStyle = '#aab4cc'; g.fillText('charges comprises · LocService, sept. 2026', w / 2, 352);
  });
  // la liste de Momo : seul au studio
  card(t, T.cal, 24.2, 190, 245, 700, 350, (w, h) => {
    g.rotate(-.02); g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2a1e'; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 6);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = '#1f8a7e'; g.fillText('SEUL AU STUDIO', w / 2, 52);
    const rows = [[0, 'Mon fromage :', 'à moi', '#1f8a7e'], [2.4, 'Le chauffage :', 'à moi', '#1f8a7e'], [4.2, 'Les factures :', 'à moi aussi…', '#c0337e']];
    rows.forEach(([d, a, b, c], i) => {
      if (t < T.cal + d) return; const k = back(seg(t, T.cal + d, T.cal + d + .3), 2);
      g.save(); g.translate(0, 125 + i * 88); g.globalAlpha = clamp(k);
      g.textAlign = 'left'; g.font = `600 46px ${CORM}`; g.fillStyle = '#2a2030'; g.fillText(a, 50, 0);
      g.textAlign = 'right'; g.font = `italic 700 50px ${CORM}`; g.fillStyle = c; g.fillText(b, w - 50, 0); g.restore();
    });
  });
  // le fait sourcé : 73 € × 12
  card(t, T.fact, 29.4, 110, 520, 860, 470, (w, h) => {
    g.save(); g.translate(-110, -520); plate(110, 520, 860, 470, .88); g.restore();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 30px Cinzel'; g.fillStyle = GOLD; spaced('STUDIO OU COLOC', w / 2, 66, 4);
    g.font = `600 52px ${CORM}`; g.fillStyle = PAPER; g.fillText('73 € × 12 mois =', w / 2, 160);
    g.font = `700 104px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('876 € par an', w / 2, 262);
    g.font = `600 34px ${CORM}`; g.fillStyle = PAPER; g.fillText('chambre en coloc 514 € · studio 587 €', w / 2, 352);
    g.font = `italic 600 28px ${CORM}`; g.fillStyle = '#aab4cc'; g.fillText('loyers moyens charges comprises · LocService, sept. 2026', w / 2, 410);
  });
  // BudgetLoyer : mode Foyer, frais communs (un seul plan d'app, 2,5 s)
  card(t, T.app, T.app + 2.5, 545, 420, 400, 560, (w, h) => {
    g.fillStyle = '#10141c'; g.beginPath(); g.roundRect(0, 0, w, h, 40); g.fill();
    g.fillStyle = '#f7f9f6'; g.beginPath(); g.roundRect(16, 16, w - 32, h - 32, 28); g.fill();
    g.fillStyle = '#0d3b2e'; g.beginPath(); g.roundRect(16, 16, w - 32, 92, [28, 28, 0, 0]); g.fill();
    g.fillStyle = '#20E388'; g.font = '700 40px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BudgetLoyer', w / 2, 62);
    g.fillStyle = '#0d3b2e'; g.font = '600 30px Inter, sans-serif'; g.fillText('Foyer · frais communs', w / 2, 146);
    const k = seg(t, T.app + .3, T.app + 1.1);
    [['Électricité', '60 €'], ['Internet', '30 €'], ['Courses', '90 €']].forEach(([n, v], i) => {
      const a = clamp(k * 3 - i); if (a <= 0) return; g.globalAlpha = a;
      g.fillStyle = '#10141c'; g.font = '600 30px Inter, sans-serif'; g.textAlign = 'left'; g.fillText(n, 50, 210 + i * 54);
      g.textAlign = 'right'; g.fillText(v, w - 50, 210 + i * 54); g.globalAlpha = 1; });
    if (k >= 1) { g.fillStyle = '#0d3b2e'; g.font = '700 32px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('60 € chacun', w / 2, 400); }
    g.fillStyle = '#6a6a72'; g.font = 'italic 500 24px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('montants d’exemple', w / 2, h - 40);
  });
  // le verdict
  const v = back(seg(t, T.verdict, T.verdict + .35), 2) * (1 - ss(seg(t, T.end - .3, T.end)));
  if (v > 0 && t < T.end) {
    g.save(); g.translate(W / 2, 330); g.scale(v, v); g.rotate(-.04);
    plate(-360, -70, 720, 140, .86);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = GOLD; spaced('MOMO RESTE', 0, -26, 5);
    g.font = `italic 700 50px ${CORM}`; g.fillStyle = '#7ff0e0'; g.fillText('(visite du studio : demain)', 0, 30);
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
  g.font = `700 80px ${CORM}`; g.fillStyle = PAPER; shadowText('Studio ou coloc :', W / 2, 660);
  g.font = `italic 700 72px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('tu choisis quoi ?', W / 2, 752);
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
