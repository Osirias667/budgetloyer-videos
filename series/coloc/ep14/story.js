// La Coloc · ép. 14 « Le pire coloc de 2026 » — timeline (secondes). Voix 100 % ElevenLabs archivées (ép. 4, 5, 6, 9, 12 ; crédits épuisés jusqu'au 27 déc.), durées dans voices/dur.json
export const DUR = 32.4;
export const SHOTS = [
  { id: 'hook', a: 0, b: 2.5 },         // Bastien : j'ai déjà fait le tableau
  { id: 'ines2', a: 2.5, b: 9.35 },     // Inès : Secret Santa, j'en ai mis 35, c'est qu'une fois
  { id: 'bast2', a: 9.35, b: 11.95 },   // Inès (hors champ) : tu vas pas compter qui mange quoi, Bastien ?
  { id: 'momo', a: 11.95, b: 13.85 },   // Momo : ah, les Français… ça râle
  { id: 'bastien', a: 13.85, b: 16.8 }, // Bastien : Momo, ta fenêtre est ouverte depuis octobre
  { id: 'momo2', a: 16.8, b: 19.6 },    // Momo : j'aère, je la ferme demain
  { id: 'ines3', a: 19.6, b: 21.95 },   // Inès : BudgetLoyer, mode Foyer (SEUL plan avec la marque)
  { id: 'final', a: 21.95, b: 26.5 },   // Momo : j'avoue, un paquet de douze sous le canapé
  { id: 'ines4', a: 26.5, b: 28.2 },    // Inès : Momo, depuis quand ?
  { id: 'momo3', a: 28.2, b: 30.3 },    // Momo : ben… depuis octobre
  { id: 'end', a: 30.3, b: 32.4 },      // carte de fin
];
export const T = { lightOn: -1, thermo: 999, board: .25, ines: 3.0, bast: 9.5, momoC: 17.0, app: 19.75, stock: 24.0, verdict: 29.0, end: 30.3 };
// v : perso qui parle (prise d'origine entre parenthèses)
export const VO = [
  { id: 'b1', t: .45, v: 'bastien', sub: 'J’ai déjà fait le tableau.' },                                            // ép. 4
  { id: 'i1', t: 2.6, v: 'ines', sub: 'Secret Santa de la coloc ! Budget : 10 €. Bon… j’en ai mis 35. C’est qu’une fois !' }, // ép. 6
  { id: 'i2', t: 9.45, v: 'ines', sub: 'Tu vas quand même pas compter qui mange quoi, Bastien ?' },               // ép. 4
  { id: 'm1', t: 12.05, v: 'momo', sub: 'Ah, les Français… ça râle.' },                                          // ép. 12
  { id: 'b2', t: 13.95, v: 'bastien', sub: 'Momo… ta fenêtre est ouverte depuis octobre.' },                     // ép. 5
  { id: 'm2', t: 16.9, v: 'momo', sub: 'J’aère. Je la ferme… demain.' },                                         // ép. 5
  { id: 'i3', t: 19.7, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer.' },                                      // ép. 12
  { id: 'm3', t: 22.05, v: 'momo', sub: 'Bon… j’avoue. J’en ai un paquet de douze. Caché sous le canapé.' },     // ép. 9
  { id: 'i4', t: 26.6, v: 'ines', sub: 'Momo !! Depuis quand ?!' },                                               // ép. 12
  { id: 'm4', t: 28.3, v: 'momo', sub: 'Ben… depuis octobre.' },                                                  // ép. 12
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible
export const HITS = [
  { t: 8.1, d: 1.1, big: '+25 € HORS BUDGET', small: 'c’est qu’une fois (par mois)', col: '#ffc860' },
  { t: 11.0, d: .9, big: '-40 EGO', small: 'cible : le tableau de Bastien', col: '#ff6a8a' },
  { t: 12.85, d: .95, big: '-30 EGO', small: 'cible : les Français qui râlent', col: '#ff6a8a' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
