// La Coloc · ép. 3 « Le comté » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json
export const DUR = 36.3;
export const SHOTS = [
  { id: 'hook', a: 0, b: 6.1 },       // grand angle du salon, Bastien et l'étiquette
  { id: 'duo', a: 6.1, b: 10.3 },     // Inès : « un tout petit bout »
  { id: 'bastien', a: 10.3, b: 13.2 }, // Bastien : « il manque tout le fromage »
  { id: 'momo', a: 13.2, b: 16.8 },   // plongée sur Momo au canapé
  { id: 'ines2', a: 16.8, b: 18.6 },  // Inès soupçonne Momo
  { id: 'momo2', a: 18.6, b: 21.6 },  // Momo : « je rachète tout… demain »
  { id: 'app', a: 21.6, b: 26.4 },    // Bastien sort BudgetLoyer
  { id: 'wide', a: 26.4, b: 29.3 },   // les trois
  { id: 'final', a: 29.3, b: 34.2 },  // gros plan Momo : l'aveu
  { id: 'end', a: 34.2, b: 36.3 },    // carte de fin
];
export const T = { lightOn: -1, wrap: 3.6, app: 23.6, share: 25.2, verdict: 31.9, end: 34.2 };
// v : perso qui parle
export const VO = [
  { id: 'b1', t: .4, v: 'bastien', sub: 'Mon comté à 6 €. J’avais écrit mon nom dessus. Il reste… l’étiquette.' },
  { id: 'i1', t: 6.2, v: 'ines', sub: 'J’en ai pris un tout petit bout ! C’est qu’une fois !' },
  { id: 'b2', t: 10.4, v: 'bastien', sub: 'Un petit bout ? Il manque tout le fromage, oh.' },
  { id: 'm1', t: 13.3, v: 'momo', sub: 'Ah, c’était à toi ? Je pensais que le frigo, c’était à tout le monde.' },
  { id: 'i2', t: 16.9, v: 'ines', sub: 'Et mes yaourts aussi, Momo ?' },
  { id: 'm2', t: 18.7, v: 'momo', sub: 'Pas de trouble. Je rachète tout… demain.' },
  { id: 'b3', t: 21.7, v: 'bastien', sub: 'Non. Je le mets en frais commun dans BudgetLoyer. 6 €, 2 € chacun.' },
  { id: 'i3', t: 26.5, v: 'ines', sub: 'Deux euros pour un fromage que j’ai même pas goûté ?' },
  { id: 'm3', t: 29.4, v: 'momo', sub: 'Deux euros pour un fromage que j’ai mangé tout seul… C’est correct, ça.' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
