// La Coloc · ép. 14 « Le pire coloc de 2026 » — calque 2D (1080×1920) : accroche complète dès l'image 0, bandeau de série, boîte de dialogue RPG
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
  const out = 1 - ss(seg(t, 2.3, 2.5));
  if (out > 0) {
    g.save(); g.globalAlpha = out;
    const sh = g.createLinearGradient(0, 120, 0, 720); sh.addColorStop(0, 'rgba(4,5,12,.78)'); sh.addColorStop(.75, 'rgba(4,5,12,.55)'); sh.addColorStop(1, 'rgba(4,5,12,0)');
    g.fillStyle = sh; g.fillRect(0, 120, W, 600);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 46px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉPISODE 14', W / 2, 215, 8);
    ornament(W / 2, 262, 300, 1);
    g.font = `700 88px ${CORM}`; g.fillStyle = PAPER; shadowText('Le pire coloc de 2026 ?', W / 2, 352);
    g.font = `italic 700 92px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('Bastien a fait le tableau.', W / 2, 452);
    // pastille « tague ton coloc »
    const pw = 620, px = W / 2 - pw / 2, py = 520;
    g.fillStyle = 'rgba(255,90,165,.92)'; g.beginPath(); g.roundRect(px, py, pw, 72, 36); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 2.5; g.stroke();
    g.font = `700 44px ${CORM}`; g.fillStyle = '#fff'; g.fillText('tague ton coloc', W / 2, py + 37);
    g.restore();
  }
  const pin = ss(seg(t, 2.5, 2.8)) * (1 - ss(seg(t, DUR - 2.6, DUR - 2.2)));
  if (pin > 0) {
    g.save(); g.globalAlpha = pin; g.textAlign = 'center'; g.textBaseline = 'middle';
    plate(W / 2 - 300, 160, 600, 70, .7);
    g.font = '700 34px Cinzel'; g.fillStyle = GOLD; spaced('LA COLOC · ÉP. 14', W / 2, 197, 6);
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
function people(n, x0, y, col, step = 64) { for (let i = 0; i < n; i++) { const x = x0 + (i % 6) * step, yy = y + Math.floor(i / 6) * 86; g.fillStyle = col; g.beginPath(); g.arc(x, yy - 22, 15, 0, Math.PI * 2); g.fill(); g.beginPath(); g.roundRect(x - 20, yy - 4, 40, 40, [18, 18, 4, 4]); g.fill(); } }
function listCard(w, h, title, col, rows, k, rot) {
  paper(w, h, rot); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 34px Cinzel'; g.fillStyle = col; g.fillText(title, w / 2, 52);
  g.strokeStyle = 'rgba(58,42,30,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 86); g.lineTo(w - 40, 86); g.stroke();
  rows.forEach(([a, b], i) => { const o = clamp(k * rows.length - i); if (o <= 0) return; g.globalAlpha = o;
    g.textAlign = 'left'; g.font = `700 40px ${CORM}`; g.fillStyle = '#2a2030'; g.fillText(a, 44, 132 + i * 58);
    g.textAlign = 'right'; g.font = '700 32px Cinzel'; g.fillStyle = col; g.fillText(b, w - 44, 132 + i * 58); g.globalAlpha = 1; });
}
function inserts(t) {
  // le tableau de Bastien (dès l'image 0) : qui est le pire coloc ?
  card(t, -1, 2.45, 170, 615, 740, 210, (w, h) => {
    paper(w, h, .012); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 28px Cinzel'; g.fillStyle = '#a06a10'; g.fillText('PIRE COLOC 2026 · LE TABLEAU', w / 2, 40);
    [['Inès', '#ff5aa5'], ['Bastien', '#e0a83a'], ['Momo', '#1fb4a2']].forEach(([n, c], i) => { const x = 130 + i * 240;
      g.font = `700 46px ${CORM}`; g.fillStyle = c; g.fillText(n, x, 100); g.font = '700 60px Cinzel'; g.fillStyle = '#2a2030'; g.fillText('?', x, 162); });
  });
  // Inès : ses dépenses « c'est qu'une fois » de l'année (montants des épisodes)
  card(t, T.ines, 8.0, 190, 300, 700, 330, (w, h) => listCard(w, h, 'INÈS · 2026', '#c0337e',
    [['Le sapin (ép. 2)', '78 €'], ['Le Secret Santa (ép. 6)', '35 €'], ['Les étrennes (ép. 7)', '50 €']], seg(t, T.ines + .2, T.ines + 1.6), -.012));
  // Bastien : le radin méthodique
  card(t, T.bast, 11.85, 190, 330, 700, 330, (w, h) => listCard(w, h, 'BASTIEN · 2026', '#a06a10',
    [['Le comté étiqueté (ép. 3)', '6 €'], ['Le Secret Santa (ép. 6)', '9,99 €'], ['Le tableau (ép. 4)', 'tout'], ], seg(t, T.bast + .15, T.bast + 1.2), .012));
  // Momo : « demain » (les épisodes 2 à 11)
  card(t, T.momoC, 19.5, 170, 300, 740, 330, (w, h) => {
    listCard(w, h, 'MOMO · 2026', '#11786e', [['La fenêtre (ép. 5)', 'ouverte'], ['Le billet (ép. 10)', 'jamais acheté'], ['« Demain »', '× 9']], seg(t, T.momoC + .15, T.momoC + 1.4), -.01);
  });
  // BudgetLoyer : mode Foyer, les frais communs de l'année (un seul plan d'app, ≤ 2,2 s)
  card(t, T.app, T.app + 2.1, 545, 400, 400, 600, (w, h) => {
    g.fillStyle = '#10141c'; g.beginPath(); g.roundRect(0, 0, w, h, 40); g.fill();
    g.fillStyle = '#f7f9f6'; g.beginPath(); g.roundRect(16, 16, w - 32, h - 32, 28); g.fill();
    g.fillStyle = '#0d3b2e'; g.beginPath(); g.roundRect(16, 16, w - 32, 92, [28, 28, 0, 0]); g.fill();
    g.fillStyle = '#20E388'; g.font = '700 40px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BudgetLoyer', w / 2, 62);
    g.fillStyle = '#0d3b2e'; g.font = '600 28px Inter, sans-serif'; g.fillText('Foyer · frais communs 2026', w / 2, 140);
    const k = seg(t, T.app + .1, T.app + .9);
    [['Sapin', '78 €'], ['Repas de Noël', '90 €'], ['Chauffage', '120 €'], ['Étrennes', '60 €'], ['Papier toilette', '24 €']].forEach(([n, v], i) => {
      const a = clamp(k * 5 - i); if (a <= 0) return; g.globalAlpha = a;
      g.fillStyle = '#4a4e58'; g.font = '600 26px Inter, sans-serif'; g.textAlign = 'left'; g.fillText(n, 44, 196 + i * 50);
      g.textAlign = 'right'; g.fillStyle = '#10141c'; g.font = '700 27px Inter, sans-serif'; g.fillText(v, w - 44, 196 + i * 50); g.globalAlpha = 1; });
    if (k >= 1) { g.fillStyle = '#20E388'; g.beginPath(); g.roundRect(40, 446, w - 80, 66, 33); g.fill(); g.fillStyle = '#0d3b2e'; g.font = '700 28px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('372 € → 124 € chacun', w / 2, 480); }
    g.fillStyle = '#6a6a72'; g.font = 'italic 500 22px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('montants des épisodes', w / 2, h - 40);
  });
  // le stock secret de Momo : 12 rouleaux
  card(t, T.stock + .2, 26.4, 230, 300, 620, 250, (w, h) => {
    paper(w, h, .015); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 32px Cinzel'; g.fillStyle = '#11786e'; g.fillText('SOUS LE CANAPÉ', w / 2, 50);
    const n = Math.min(12, Math.floor(seg(t, T.stock + .3, T.stock + 1.2) * 12.99));
    for (let i = 0; i < n; i++) { const x = 70 + i * 44, y = 140; g.fillStyle = '#f4efe6'; g.strokeStyle = '#3a2a1e'; g.lineWidth = 3; g.beginPath(); g.roundRect(x - 16, y - 28, 32, 56, 6); g.fill(); g.stroke(); g.fillStyle = '#8a6a4a'; g.beginPath(); g.ellipse(x, y - 28, 7, 4, 0, 0, Math.PI * 2); g.fill(); }
    g.font = '700 40px Cinzel'; g.fillStyle = '#2a2030'; g.fillText(n + ' rouleaux', w / 2, 210);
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
    g.font = '700 34px Cinzel'; g.fillStyle = GOLD; spaced('PIRE COLOC DE 2026', 0, -28, 4);
    g.font = `italic 700 54px ${CORM}`; g.fillStyle = '#7ff0e0'; g.fillText('À vous de voter', 0, 32);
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
  g.font = `700 80px ${CORM}`; g.fillStyle = PAPER; shadowText('Le pire coloc de 2026 :', W / 2, 660);
  g.font = `italic 700 72px ${CORM}`; g.fillStyle = '#ffd27a'; shadowText('Inès, Bastien ou Momo ?', W / 2, 752);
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
