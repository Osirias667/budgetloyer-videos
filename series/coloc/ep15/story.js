// La Coloc · ép. 15 « La résolution de 2027 » — timeline (secondes). Voix ElevenLabs (flow J57520Z1UaO4w2RvtcHU, 27 déc. 2026) + i3 archivée (ép. 12), durées dans voices/dur.json
export const DUR = 38.4;
export const SHOTS = [
  { id: 'hook', a: 0, b: 4.3 },          // Inès : résolution 2027, une caisse commune
  { id: 'bast2', a: 4.3, b: 7.35 },      // Bastien : 50 € chacun, au centime près
  { id: 'momo', a: 7.35, b: 10.1 },      // Momo : je mets ma part… demain
  { id: 'bastien', a: 10.1, b: 14.2 },   // Bastien : au Québec vous tenez à -40… mais pas une résolution ?
  { id: 'momo2', a: 14.2, b: 17.6 },     // Momo : ta famille t'appelle tous les jours
  { id: 'ines2', a: 17.6, b: 22.35 },    // Inès : chips + bougie à 19 €, c'est qu'une fois
  { id: 'hugo', a: 22.35, b: 24.1 },     // Hugo (muet) a mangé les chips
  { id: 'ines3', a: 24.1, b: 26.5 },     // Inès : BudgetLoyer, mode Foyer (SEUL plan avec la marque)
  { id: 'final', a: 26.5, b: 32.0 },     // Momo : ma vraie résolution, commencer mes résolutions en 2028
  { id: 'ines4', a: 32.0, b: 34.4 },     // Inès : t'as tenu combien ? trois minutes ?
  { id: 'momo3', a: 34.4, b: 36.3 },     // Momo : quatre, un record
  { id: 'end', a: 36.3, b: 38.4 },       // carte de fin
];
export const T = { lightOn: -1, thermo: 999, caisse: 4.6, demain: 9.3, ticket: 18.3, app: 24.25, stock: 999, verdict: 35.2, end: 36.3 };
export const VO = [
  { id: 'i1', t: .3, v: 'ines', sub: 'Résolution 2027 de la coloc : une caisse commune pour les courses !' },
  { id: 'b1', t: 4.4, v: 'bastien', sub: 'Cinquante euros chacun, au centime près. Ya fohi.' },
  { id: 'm1', t: 7.45, v: 'momo', sub: 'Parfait. Je mets ma part… demain.' },
  { id: 'b2', t: 10.2, v: 'bastien', sub: 'Momo, au Québec vous tenez à moins quarante… mais pas une résolution ?' },
  { id: 'm2', t: 14.3, v: 'momo', sub: 'Pis toi, ta famille t’appelle tous les jours pour vérifier tes dépenses !' },
  { id: 'i2', t: 17.7, v: 'ines', sub: 'Bon… j’ai déjà pris des chips. Et une bougie à 19 €. C’est qu’une fois !' },
  { id: 'i3', t: 24.2, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer.' },
  { id: 'm3', t: 26.6, v: 'momo', sub: 'Bon. Ma vraie résolution 2027 : commencer mes résolutions… en 2028.' },
  { id: 'i4', t: 32.1, v: 'ines', sub: 'Momo ! T’as tenu combien ? Trois minutes ?' },
  { id: 'm4', t: 34.5, v: 'momo', sub: 'Quatre. Un record.' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible
export const HITS = [
  { t: 13.2, d: .95, big: '-40 EGO', small: 'cible : les résolutions de Momo', col: '#ff6a8a' },
  { t: 16.7, d: .95, big: '-30 EGO', small: 'cible : la famille de Bastien', col: '#ff6a8a' },
  { t: 21.1, d: 1.1, big: '-22 € CAISSE', small: 'c’est qu’une fois (par jour)', col: '#ffc860' },
  { t: 22.6, d: 1.4, big: 'CHIPS : 0', small: 'Hugo est passé par là', col: '#7fd0ff' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
