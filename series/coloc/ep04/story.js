// La Coloc · ép. 4 « Le repas de Noël » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json
export const DUR = 34.7;
export const SHOTS = [
  { id: 'hook', a: 0, b: 6.3 },        // grand angle du salon, Inès annonce le repas
  { id: 'bastien', a: 6.3, b: 10.0 },  // Bastien : 90 € de courses + ticket
  { id: 'duo', a: 10.0, b: 12.5 },     // Inès : « tu vas pas compter ? »
  { id: 'app', a: 12.5, b: 13.9 },     // Bastien : « j'ai déjà fait le tableau »
  { id: 'momo', a: 13.9, b: 16.6 },    // Momo : « j'apporte le dessert »
  { id: 'ines2', a: 16.6, b: 19.0 },   // Inès : « on mange dans une heure »
  { id: 'momo2', a: 19.0, b: 22.1 },   // Momo : « demain ? »
  { id: 'wide', a: 22.1, b: 28.4 },    // Bastien sort BudgetLoyer
  { id: 'final', a: 28.4, b: 32.5 },   // gros plan Momo : la chute
  { id: 'end', a: 32.5, b: 34.7 },     // carte de fin
];
export const T = { lightOn: -1, wrap: 6.6, app: 23.9, share: 25.4, verdict: 30.6, end: 32.5 };
// v : perso qui parle
export const VO = [
  { id: 'i1', t: .4, v: 'ines', sub: 'Ce soir, repas de Noël de la coloc ! Foie gras, champagne… c’est qu’une fois !' },
  { id: 'b1', t: 6.4, v: 'bastien', sub: 'Quatre-vingt-dix euros de courses. Moi, je mange pas de foie gras, oh.' },
  { id: 'i2', t: 10.05, v: 'ines', sub: 'Tu vas quand même pas compter qui mange quoi, Bastien ?' },
  { id: 'b2', t: 12.6, v: 'bastien', sub: 'J’ai déjà fait le tableau.' },
  { id: 'm1', t: 14.0, v: 'momo', sub: 'Pas de trouble, moi, j’apporte le dessert.' },
  { id: 'i3', t: 16.7, v: 'ines', sub: 'Momo… on mange dans une heure.' },
  { id: 'm2', t: 19.1, v: 'momo', sub: 'Ah. Je l’apporte… demain ?' },
  { id: 'b3', t: 22.2, v: 'bastien', sub: 'Bon. Je mets le repas en frais commun dans BudgetLoyer. 30 € chacun. C’est Noël.' },
  { id: 'm3', t: 28.5, v: 'momo', sub: '30 € ? Alors je reprends du foie gras. C’est correct, ça.' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
