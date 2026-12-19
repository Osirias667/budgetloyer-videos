// La Coloc · ép. 11 « Le mec qui squatte » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json (TEMPO=1.14, PAUSE=.17)
export const DUR = 42.3;
export const SHOTS = [
  { id: 'hook', a: 0, b: 3.9 },         // Bastien : vingt nuits ! Hugo, l'assiette à la main, au fond
  { id: 'ines2', a: 3.9, b: 7.45 },     // Inès : c'est un invité, c'est la loi (fait sourcé)
  { id: 'bast2', a: 7.45, b: 11.95 },   // Bastien : c'est un abonnement
  { id: 'momo', a: 11.95, b: 15.55 },   // Momo : trente-deux douches, les Français
  { id: 'ines5', a: 15.55, b: 19.15 },  // Inès : au Québec, vous dégelez
  { id: 'bastien', a: 19.15, b: 22.95 },// Bastien : le balai d'Abidjan
  { id: 'ines4', a: 22.95, b: 27.6 },   // Inès : un mec qui VOIT la vaisselle
  { id: 'ines3', a: 27.6, b: 33.2 },    // Inès : membre invité dans BudgetLoyer (SEUL plan avec la marque)
  { id: 'hugo', a: 33.2, b: 35.1 },     // révélation : Hugo et son assiette
  { id: 'duo', a: 35.1, b: 37.1 },      // Bastien : c'est Momo qui part
  { id: 'final', a: 37.1, b: 40.3 },    // Momo : je pars… demain
  { id: 'end', a: 40.3, b: 42.3 },      // carte de fin
];
export const T = { lightOn: -1, thermo: 999, bail: 4.75, nuits: 7.75, douche: 12.25, plat: 24.0, app: 30.3, verdict: 39.15, end: 40.3 };
// v : perso qui parle
export const VO = [
  { id: 'b1', t: .2, v: 'bastien', sub: 'Inès ! Ton mec a dormi ici 20 nuits ce mois-ci. Il paie quand, le loyer ?' },
  { id: 'i1', t: 4, v: 'ines', sub: 'Mais Hugo, c’est un invité ! J’ai le droit d’héberger, c’est la loi !' },
  { id: 'b2', t: 7.55, v: 'bastien', sub: 'Un invité de passage, oui ! 20 nuits, c’est plus un passage… c’est un abonnement !' },
  { id: 'm1', t: 12.05, v: 'momo', sub: 'Pis 32 douches ! Moi qui croyais que les Français se lavaient pas !' },
  { id: 'i2', t: 15.7, v: 'ines', sub: 'Et toi, Momo ? Au Québec, vous dégelez combien de temps sous l’eau chaude ?' },
  { id: 'b3', t: 19.25, v: 'bastien', sub: 'À Abidjan, au bout de trois jours, ma mère donne un balai à l’invité !' },
  { id: 'i3', t: 23.05, v: 'ines', sub: 'Justement ! Hugo fait la vaisselle tous les soirs. Un mec… qui VOIT la vaisselle !' },
  { id: 'i4', t: 27.7, v: 'ines', sub: 'Allez : BudgetLoyer, mode Foyer. Je l’ajoute en membre… invité ! Les factures, à quatre.' },
  { id: 'b4', t: 33.3, v: 'bastien', sub: 'Attends… la vaisselle, c’est lui ?! Bon. Hugo reste. C’est Momo qui part !' },
  { id: 'm2', t: 37.2, v: 'momo', sub: 'C’est correct. Je pars… demain.' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible (mécanisme de l'ép. 9)
export const HITS = [
  { t: 11.0, d: .95, big: 'ABONNÉ !', small: 'formule nuits illimitées', col: '#ffc860' },
  { t: 14.45, d: 1.1, big: '-30 EGO', small: 'cible : les Français', col: '#ff6a8a' },
  { t: 17.45, d: 1.7, big: '-30 °C', small: 'cible : le Québec', col: '#7fe0ff' },
  { t: 21.95, d: 1.0, big: '+1 BALAI', small: 'offert par maman', col: '#9aff8a' },
  { t: 26.4, d: 1.2, big: '-50 EGO', small: 'cible : les mecs', col: '#ff6a8a' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
