// La Coloc · ép. 13 « Le réveillon à la coloc » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix) : 4 nouvelles prises (flow KYPA0s5nBCflQOGlZXHI) + 4 extraits réutilisés des ép. 11 et 12 (voir README), durées dans voices/dur.json
export const DUR = 27.3;
export const SHOTS = [
  { id: 'hook', a: 0, b: 3.85 },        // Bastien : 160 € de courses, par coloc ou par invité ?
  { id: 'ines2', a: 3.85, b: 6.05 },    // Inès : par coloc, c'est qu'une fois
  { id: 'momo', a: 6.05, b: 9.0 },      // Momo : par invité, ta famille c'est huit personnes
  { id: 'hugo', a: 9.0, b: 10.5 },      // Hugo (muet) lève son assiette : invité n° 8
  { id: 'bast2', a: 10.5, b: 14.25 },   // Bastien : à Abidjan, un balai à l'invité
  { id: 'ines3', a: 14.25, b: 16.65 },  // Inès : BudgetLoyer, mode Foyer (SEUL plan avec la marque)
  { id: 'momo2', a: 16.65, b: 20.4 },   // Momo : ma famille du Québec arrive aussi, douze
  { id: 'ines4', a: 20.4, b: 22.1 },    // Inès : Momo, depuis quand ?
  { id: 'final', a: 22.1, b: 25.2 },    // Momo : depuis octobre
  { id: 'end', a: 25.2, b: 27.3 },      // carte de fin
];
export const T = { lightOn: -1, thermo: 999, ticket: 1.7, fam: 7.5, app: 14.45, fam2: 18.85, verdict: 23.3, end: 25.2 };
// v : perso qui parle
export const VO = [
  { id: 'b1', t: .2, v: 'bastien', sub: 'Courses du réveillon : 160 €. Par coloc, ou par invité ?' },
  { id: 'i1', t: 3.95, v: 'ines', sub: 'Par coloc ! C’est qu’une fois !' },
  { id: 'm1', t: 6.15, v: 'momo', sub: 'Par invité ! Ta famille, c’est huit personnes !' },
  { id: 'b2', t: 10.6, v: 'bastien', sub: 'À Abidjan, au bout de trois jours, ma mère donne un balai à l’invité !' },
  { id: 'i3', t: 14.35, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer.' },
  { id: 'm2', t: 16.75, v: 'momo', sub: 'Bon… ma famille du Québec arrive aussi. Douze. Par coloc, hein ?' },
  { id: 'i4', t: 20.5, v: 'ines', sub: 'Momo !! Depuis quand ?!' },
  { id: 'm3', t: 22.2, v: 'momo', sub: 'Ben… depuis octobre.' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible (mécanisme de l'ép. 9)
export const HITS = [
  { t: 5.0, d: .95, big: '+100 MAGIE', small: 'c’est qu’une fois (par an)', col: '#ffc860' },
  { t: 9.3, d: 1.1, big: 'INVITÉ N° 8', small: 'il a déjà son assiette', col: '#7fe0ff' },
  { t: 13.55, d: .9, big: '-30 EGO', small: 'cible : les invités qui s’incrustent', col: '#ff6a8a' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
