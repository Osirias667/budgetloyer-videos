// La Coloc · ép. 12 « Le loyer augmente » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix) : 6 nouvelles prises + 4 extraits réutilisés des ép. 9 et 10 (voir README), durées dans voices/dur.json
export const DUR = 27.6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 3.3 },         // Bastien : le proprio augmente le loyer
  { id: 'momo', a: 3.3, b: 6.3 },       // Momo : Inès a la grande chambre, elle paie
  { id: 'ines5', a: 6.3, b: 9.2 },      // Inès : toi, tu vis sur le canapé
  { id: 'momo2', a: 9.2, b: 11.1 },     // Momo : les Français, ça râle
  { id: 'ines2', a: 11.1, b: 13.0 },    // Inès : on râle, mais on paie
  { id: 'bast2', a: 13.0, b: 16.2 },    // Bastien : une fois par an, plafonné (fait sourcé)
  { id: 'ines3', a: 16.2, b: 18.7 },    // Inès : BudgetLoyer, mode Foyer (SEUL plan avec la marque)
  { id: 'bastien', a: 18.7, b: 21.0 },  // Bastien : la lettre est datée d'octobre
  { id: 'ines4', a: 21.0, b: 22.7 },    // Inès : Momo, depuis quand ?
  { id: 'final', a: 22.7, b: 25.6 },    // Momo : depuis octobre, sous le canapé
  { id: 'end', a: 25.6, b: 27.6 },      // carte de fin
];
export const T = { lightOn: -1, thermo: 999, lettre: 3.55, irl: 13.35, app: 16.4, date: 19.35, verdict: 24.4, end: 25.6 };
// v : perso qui parle
export const VO = [
  { id: 'b1', t: .2, v: 'bastien', sub: 'Le proprio augmente le loyer : 30 € de plus !' },
  { id: 'm1', t: 3.4, v: 'momo', sub: 'Pas de trouble. Inès a la grande chambre, elle paie la hausse !' },
  { id: 'i1', t: 6.4, v: 'ines', sub: 'Et toi, tu vis sur le canapé depuis octobre !' },
  { id: 'm2', t: 9.3, v: 'momo', sub: 'Ah, les Français… ça râle.' },
  { id: 'i2', t: 11.2, v: 'ines', sub: 'Oui. On râle… mais on paie !' },
  { id: 'b2', t: 13.1, v: 'bastien', sub: 'Du calme : une fois par an, plafonné par l’indice des loyers.' },
  { id: 'i3', t: 16.3, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer.' },
  { id: 'b3', t: 18.8, v: 'bastien', sub: 'Attends… la lettre est datée d’octobre !' },
  { id: 'i4', t: 21.1, v: 'ines', sub: 'Momo !! Depuis quand ?!' },
  { id: 'm3', t: 22.8, v: 'momo', sub: 'Ben… depuis octobre. Sous le canapé.' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible (mécanisme de l'ép. 9)
export const HITS = [
  { t: 5.75, d: .95, big: 'GRANDE CHAMBRE', small: 'cible : Inès', col: '#ffc860' },
  { t: 8.45, d: .95, big: '-40 EGO', small: 'cible : Momo et son canapé', col: '#ff6a8a' },
  { t: 10.45, d: 1.0, big: '-30 EGO', small: 'cible : les Français', col: '#7fe0ff' },
  { t: 12.35, d: .85, big: '+50 FIERTÉ', small: 'les Français, ça paie', col: '#9aff8a' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
