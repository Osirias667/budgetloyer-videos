// La Coloc · ép. 7 « Les étrennes du gardien » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json
export const DUR = 39.4;
export const SHOTS = [
  { id: 'hook', a: 0, b: 5.3 },        // grand angle du salon, Inès et l'enveloppe à 50 €
  { id: 'bastien', a: 5.3, b: 9.8 },   // Bastien : même pas obligatoire
  { id: 'ines2', a: 9.8, b: 12.4 },    // Inès : « et Momo ? »
  { id: 'momo', a: 12.4, b: 15.2 },    // Momo : « demain »
  { id: 'app', a: 15.2, b: 18.4 },     // Bastien : 12 colis
  { id: 'momo2', a: 18.4, b: 24.1 },   // Momo : la case 24 du calendrier de l'Avent
  { id: 'duo', a: 24.1, b: 29.0 },     // Bastien : aucun montant fixé (fait sourcé)
  { id: 'ines3', a: 29.0, b: 33.3 },   // Inès : frais commun dans BudgetLoyer
  { id: 'final', a: 33.3, b: 37.2 },   // gros plan Momo : la chute (boucle avec la 1re réplique)
  { id: 'end', a: 37.2, b: 39.4 },     // carte de fin
];
export const T = { lightOn: -1, thermo: 999, env: 2.6, colis: 16.3, cal: 20.4, fact: 24.4, app: 30.2, verdict: 35.3, end: 37.2 };
// v : perso qui parle
export const VO = [
  { id: 'i1', t: .4, v: 'ines', sub: 'Le gardien passe pour les étrennes ! Je lui donne 50 €. C’est qu’une fois !' },
  { id: 'b1', t: 5.4, v: 'bastien', sub: 'Cinquante ? Attends. Les étrennes, c’est même pas obligatoire, oh.' },
  { id: 'i2', t: 9.9, v: 'ines', sub: 'Et Momo, il donne combien, lui ?' },
  { id: 'm1', t: 12.5, v: 'momo', sub: 'Moi ? Je lui donne… demain.' },
  { id: 'b2', t: 15.3, v: 'bastien', sub: 'Momo. Il t’a monté douze colis ce mois-ci.' },
  { id: 'm2', t: 18.5, v: 'momo', sub: 'Bon… Je lui donne mon calendrier de l’Avent. Il reste… la case 24.' },
  { id: 'b3', t: 24.2, v: 'bastien', sub: 'Aucun montant n’est fixé. Mais à trois, on fait un vrai geste. Ya fohi.' },
  { id: 'i3', t: 29.1, v: 'ines', sub: 'On le met en frais commun dans BudgetLoyer. 60 € : 20 chacun.' },
  { id: 'm3', t: 33.4, v: 'momo', sub: 'Vingt euros… et la case 24. C’est qu’une fois !' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
