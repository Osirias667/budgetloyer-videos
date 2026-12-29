// La Coloc · ép. 16 « Le loyer de janvier » — timeline (secondes). Voix ElevenLabs (flow 73b18djHmR4lgHWUaR2p, 29 déc. 2026) + i3 archivée (ép. 12), durées dans voices/dur.json
export const DUR = 43.05;
export const SHOTS = [
  { id: 'hook', a: 0, b: 3.5 },          // Inès : le loyer de janvier tombe dans deux jours, Momo, t'as ta part ?
  { id: 'momo', a: 3.5, b: 7.65 },       // Momo : 12 €, vous m'avancez ma part ? je rembourse demain
  { id: 'bastien', a: 7.65, b: 11.75 },  // Bastien : ton demain, c'est l'année prochaine
  { id: 'momo2', a: 11.75, b: 15.3 },    // Momo : chez vous on dit « on est ensemble »… sauf pour le loyer ?
  { id: 'bast2', a: 15.3, b: 19.65 },    // Bastien : t'as traversé l'Atlantique mais jamais jusqu'à la banque
  { id: 'ines2', a: 19.65, b: 22.3 },    // Inès : moi j'avance, c'est qu'une fois
  { id: 'bast3', a: 22.3, b: 28.0 },     // Bastien : clause de solidarité
  { id: 'hugo', a: 28.0, b: 29.9 },      // Hugo (muet) : pas sur le bail
  { id: 'ines3', a: 29.9, b: 32.2 },     // Inès : BudgetLoyer, mode Foyer (SEUL plan avec la marque)
  { id: 'final', a: 32.2, b: 35.3 },     // Momo : je rembourse tout en 2027, promis
  { id: 'ines4', a: 35.3, b: 38.35 },    // Inès : 2027, c'est dans deux jours
  { id: 'momo3', a: 38.35, b: 40.95 },   // Momo : exactement, je suis en avance
  { id: 'end', a: 40.95, b: 43.05 },     // carte de fin
];
export const T = { lightOn: -1, thermo: 999, douze: 4.85, clause: 23.5, app: 30.0, stock: 999, verdict: 39.75, end: 40.95 };
export const VO = [
  { id: 'i1', t: .3, v: 'ines', sub: 'Le loyer de janvier tombe dans deux jours ! Momo… t’as ta part ?' },
  { id: 'm1', t: 3.6, v: 'momo', sub: 'J’ai… douze euros. Vous m’avancez ma part ? Je rembourse demain.' },
  { id: 'b1', t: 7.75, v: 'bastien', sub: 'Demain ? Momo, ton demain à toi… c’est l’année prochaine. Ya fohi.' },
  { id: 'm2', t: 11.85, v: 'momo', sub: 'Pis toi, chez vous on dit « on est ensemble »… sauf pour le loyer ?' },
  { id: 'b2', t: 15.4, v: 'bastien', sub: 'Toi, t’as traversé l’Atlantique… mais jamais jusqu’à la banque !' },
  { id: 'i2', t: 19.75, v: 'ines', sub: 'Bon, moi j’avance ! C’est qu’une fois !' },
  { id: 'b3', t: 22.4, v: 'bastien', sub: 'Attention : notre bail a une clause de solidarité. Si Momo paie pas, le proprio peut nous réclamer tout le loyer.' },
  { id: 'i3', t: 30.0, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer.' },
  { id: 'm3', t: 32.3, v: 'momo', sub: 'Bon. Je rembourse tout… en 2027. Promis.' },
  { id: 'i4', t: 35.4, v: 'ines', sub: 'Momo. 2027, c’est dans deux jours.' },
  { id: 'm4', t: 38.45, v: 'momo', sub: 'Exactement. Je suis en avance.' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible
export const HITS = [
  { t: 10.85, d: .95, big: '-35 EGO', small: 'cible : le « demain » de Momo', col: '#ff6a8a' },
  { t: 14.45, d: .9, big: '-30 EGO', small: 'cible : « on est ensemble »', col: '#ff6a8a' },
  { t: 18.65, d: 1.0, big: '-40 EGO', small: 'cible : Momo et sa banque', col: '#ff6a8a' },
  { t: 28.2, d: 1.6, big: 'HUGO', small: 'pas sur le bail (il a bien fait)', col: '#7fd0ff' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
