// La Coloc · ép. 6 « Le Secret Santa » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json
export const DUR = 39.2;
export const SHOTS = [
  { id: 'hook', a: 0, b: 7.3 },        // grand angle du salon, Inès et son gros cadeau
  { id: 'bastien', a: 7.3, b: 11.8 },  // Bastien : 9,99 € pile, le ticket
  { id: 'ines2', a: 11.8, b: 14.0 },   // Inès : « et Momo ? »
  { id: 'momo', a: 14.0, b: 16.9 },    // Momo : « je l'achète demain »
  { id: 'app', a: 16.9, b: 20.1 },     // Bastien : « c'est ce soir »
  { id: 'momo2', a: 20.1, b: 23.8 },   // Momo : le bon pour une vaisselle
  { id: 'duo', a: 23.8, b: 28.6 },     // Bastien : 35 % pensent à revendre (fait sourcé)
  { id: 'ines3', a: 28.6, b: 33.5 },   // Inès : le repère Cadeaux l'avait prévenue
  { id: 'final', a: 33.5, b: 37.0 },   // gros plan Momo : la chute
  { id: 'end', a: 37.0, b: 39.2 },     // carte de fin
];
export const T = { lightOn: -1, thermo: 999, ticket: 8.7, bon: 21.5, fact: 24.0, app: 30.0, verdict: 35.3, end: 37.0 };
// v : perso qui parle
export const VO = [
  { id: 'i1', t: .4, v: 'ines', sub: 'Secret Santa de la coloc ! Budget : 10 €. Bon… j’en ai mis 35. C’est qu’une fois !' },
  { id: 'b1', t: 7.4, v: 'bastien', sub: 'Moi : 9,99 €. Pile. J’ai gardé le ticket, oh.' },
  { id: 'i2', t: 11.9, v: 'ines', sub: 'Et Momo, il a acheté quoi, lui ?' },
  { id: 'm1', t: 14.1, v: 'momo', sub: 'Moi ? Je l’achète… demain.' },
  { id: 'b2', t: 17.0, v: 'bastien', sub: 'Momo. Le Secret Santa, c’est ce soir.' },
  { id: 'm2', t: 20.2, v: 'momo', sub: 'Alors… je t’offre un bon. Pour une vaisselle.' },
  { id: 'b3', t: 23.9, v: 'bastien', sub: 'Tu sais que 35 % des Français ont déjà pensé à revendre leur cadeau de Secret Santa ?' },
  { id: 'i3', t: 28.7, v: 'ines', sub: 'Mon repère Cadeaux dans BudgetLoyer m’avait prévenue… J’ai pas écouté.' },
  { id: 'm3', t: 33.6, v: 'momo', sub: 'Mon bon vaisselle, tu peux le revendre. Pas de trouble.' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
