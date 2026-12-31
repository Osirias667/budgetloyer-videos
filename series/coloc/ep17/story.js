// La Coloc · ép. 17 « La galette » — timeline (secondes). Voix ElevenLabs (flow D5GL9lJ1oelRWevTjD1y, 31 déc. 2026) + i3 archivée (ép. 12), durées dans voices/dur.json
export const DUR = 47.16;
export const SHOTS = [
  { id: 'hook', a: 0, b: 5.04 },         // Inès : première galette de 2027, celui qui a la fève paie la prochaine
  { id: 'momo', a: 5.04, b: 8.57 },      // Momo : moi, la fève, je l'ai jamais
  { id: 'bastien', a: 8.57, b: 13.55 },  // Bastien : t'as eu la fève trois fois en décembre, zéro payée
  { id: 'momo2', a: 13.55, b: 17.68 },   // Momo : tu coupes les parts à la règle
  { id: 'bast2', a: 17.68, b: 21.88 },   // Bastien : au Québec vous partagez quoi ? la neige ?
  { id: 'ines2', a: 21.88, b: 26.66 },   // Inès : les mecs, vous cherchez la fève avec les doigts
  { id: 'bast3', a: 26.66, b: 31.6 },    // Bastien : le calcul, 9 €
  { id: 'hugo', a: 31.6, b: 33.5 },      // Hugo (muet) : il a la fève
  { id: 'ines3', a: 33.5, b: 35.9 },     // Inès : BudgetLoyer, mode Foyer (SEUL plan avec la marque)
  { id: 'final', a: 35.9, b: 38.96 },    // Momo : neuf euros ? je paierai la prochaine, demain
  { id: 'ines4', a: 38.96, b: 42.2 },    // Inès : la prochaine, c'est Hugo, il a la fève
  { id: 'momo3', a: 42.2, b: 45.06 },    // Momo : Hugo, tu m'avances neuf euros ?
  { id: 'end', a: 45.06, b: 47.16 },     // carte de fin
];
export const T = { lightOn: -1, thermo: 999, carnet: 9.3, calc: 26.9, app: 33.6, stock: 999, verdict: 44.4, end: 45.06 };
export const VO = [
  { id: 'i1', t: .3, v: 'ines', sub: 'Première galette de 2027 ! Règle de la coloc : celui qui a la fève… paie la prochaine !' },
  { id: 'm1', t: 5.14, v: 'momo', sub: 'Pas de trouble. Moi, la fève, je l’ai jamais. Jamais.' },
  { id: 'b1', t: 8.67, v: 'bastien', sub: 'Momo. En décembre, t’as eu la fève trois fois. Trois galettes. Zéro payée. Ya fohi.' },
  { id: 'm2', t: 13.65, v: 'momo', sub: 'Pis toi, tu coupes les parts à la règle. C’est une galette, pas un plan de maison !' },
  { id: 'b2', t: 17.78, v: 'bastien', sub: 'Au moins, chez nous, on partage. Au Québec, vous partagez quoi ? La neige ?' },
  { id: 'i2', t: 21.98, v: 'ines', sub: 'Et vous deux, la fève, vous la cherchez avec les doigts. Dans MA part. Les mecs…' },
  { id: 'b3', t: 26.76, v: 'bastien', sub: 'Calcul : 18 euros, 6 parts, 3 euros la part. Momo en a mangé trois. Neuf euros.' },
  { id: 'i3', t: 33.6, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer.' },
  { id: 'm3', t: 36.0, v: 'momo', sub: 'Neuf euros ? Bon… je paierai la prochaine. Demain.' },
  { id: 'i4', t: 39.06, v: 'ines', sub: 'Momo. La prochaine, c’est Hugo. C’est lui qui a la fève.' },
  { id: 'm4', t: 42.3, v: 'momo', sub: 'Parfait. Hugo… tu m’avances neuf euros ?' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible
export const HITS = [
  { t: 12.4, d: 1.0, big: '-35 EGO', small: 'cible : la mémoire de Momo', col: '#ff6a8a' },
  { t: 16.6, d: .95, big: '-30 EGO', small: 'cible : la règle de Bastien', col: '#ff6a8a' },
  { t: 21.1, d: .75, big: '-40 EGO', small: 'cible : le Québec', col: '#ff6a8a' },
  { t: 25.6, d: 1.0, big: '-25 EGO', small: 'cible : les mecs', col: '#ff6a8a' },
  { t: 31.7, d: 1.7, big: 'HUGO', small: 'a la fève (il a rien dit)', col: '#ffd27a' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
