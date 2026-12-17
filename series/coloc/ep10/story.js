// La Coloc · ép. 10 « Le loyer des vacances » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json (TEMPO=1.14, PAUSE=.17)
export const DUR = 39.9;
export const SHOTS = [
  { id: 'hook', a: 0, b: 3.6 },         // Momo, valise prête : la moitié du loyer !
  { id: 'bastien', a: 3.6, b: 6.25 },   // Bastien : ta chambre part pas avec toi
  { id: 'ines2', a: 6.25, b: 11 },      // Inès : les mecs et leur valise
  { id: 'momo', a: 11, b: 14.2 },       // Momo : trois valises pour Lille
  { id: 'momo2', a: 14.2, b: 17.35 },   // Momo : les Français au mois d'août
  { id: 'ines5', a: 17.35, b: 19.3 },   // Inès : on râle, mais on paie
  { id: 'bast2', a: 19.3, b: 23.75 },   // Bastien : Abidjan, trois mois
  { id: 'duo', a: 23.75, b: 27.25 },    // la clause de solidarité (fait sourcé)
  { id: 'ines3', a: 27.25, b: 31.45 },  // Inès : mode Foyer dans BudgetLoyer (SEUL plan avec la marque)
  { id: 'final', a: 31.45, b: 35.05 },  // Momo : j'ai jamais acheté le billet
  { id: 'ines4', a: 35.05, b: 37.7 },   // Inès : MOMO !!
  { id: 'end', a: 37.7, b: 39.9 },      // carte de fin
];
export const T = { lightOn: -1, thermo: 999, pass: 4.6, slip: 8.6, lille: 12.05, bail: 24.2, app: 28, verdict: 34.2, end: 37.7 };
// v : perso qui parle
export const VO = [
  { id: 'm1', t: .2, v: 'momo', sub: 'Je rentre au Québec deux semaines… donc je paie la moitié du loyer !' },
  { id: 'b1', t: 3.7, v: 'bastien', sub: 'Ah non, oh ! Ta chambre, elle part pas avec toi.' },
  { id: 'i1', t: 6.35, v: 'ines', sub: 'Ton linge non plus ! Les mecs, vous faites une valise en six minutes… avec un seul caleçon !' },
  { id: 'm2', t: 11.1, v: 'momo', sub: 'Toi, t’avais trois valises… pour deux jours à Lille !' },
  { id: 'm3', t: 14.3, v: 'momo', sub: 'Pis vous autres, les Français, vous disparaissez tout le mois d’août !' },
  { id: 'i2', t: 17.45, v: 'ines', sub: 'Oui. On râle… mais on paie !' },
  { id: 'b2', t: 19.4, v: 'bastien', sub: 'Moi, si je rentre à Abidjan, ma mère me garde trois mois. Et je paie quand même !' },
  { id: 'b3', t: 23.85, v: 'bastien', sub: 'Et dans notre bail, si toi tu paies pas… c’est nous qui payons !' },
  { id: 'i3', t: 27.35, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer. 500 € chacun, vacances ou pas !' },
  { id: 'm4', t: 31.55, v: 'momo', sub: 'Bon… de toute façon, je reste. J’ai jamais acheté le billet.' },
  { id: 'i4', t: 35.15, v: 'ines', sub: 'Momo !! Ta valise est prête depuis octobre !' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible (mécanisme de l'ép. 9)
export const HITS = [
  { t: 7.45, d: 1.1, big: '-10 EGO', small: 'cible : les mecs', col: '#ff6a8a' },
  { t: 15.1, d: 2.1, big: '-40 EGO', small: 'cible : les Français', col: '#7fe0ff' },
  { t: 18.1, d: 1.15, big: '+20 FIERTÉ', small: 'râler, c’est gratuit', col: '#9aff8a' },
  { t: 21.6, d: 2.0, big: '+3 MOIS', small: 'retenu par maman', col: '#ffc860' },
  { t: 35.75, d: 1.9, big: '-60 EGO', small: 'cible : Momo', col: '#7ff0e0' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
