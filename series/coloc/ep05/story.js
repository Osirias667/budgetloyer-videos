// La Coloc · ép. 5 « Le chauffage » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json
export const DUR = 37.6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 5.2 },        // grand angle du salon, Inès monte le thermostat
  { id: 'bastien', a: 5.2, b: 10.3 },  // Bastien : 17 °C, trois pulls
  { id: 'ines2', a: 10.3, b: 12.6 },   // Inès : « et Momo ? »
  { id: 'momo', a: 12.6, b: 15.6 },    // Momo sous la couette
  { id: 'app', a: 15.6, b: 18.6 },     // Bastien : la fenêtre de Momo
  { id: 'momo2', a: 18.6, b: 21.3 },   // Momo : « je la ferme demain »
  { id: 'duo', a: 21.3, b: 27.0 },     // Bastien : 21 au lieu de 19 = +17 € (fait sourcé)
  { id: 'wide', a: 27.0, b: 31.6 },    // Bastien sort BudgetLoyer
  { id: 'final', a: 31.6, b: 35.4 },   // gros plan Momo : la chute
  { id: 'end', a: 35.4, b: 37.6 },     // carte de fin
];
export const T = { lightOn: -1, thermo: 2.6, win: 16.4, fact: 21.6, app: 28.7, share: 30.1, verdict: 33.6, end: 35.4 };
// v : perso qui parle
export const VO = [
  { id: 'i1', t: .4, v: 'ines', sub: 'Seize degrés dans le salon ! Je mets le chauffage à 23. C’est qu’une fois !' },
  { id: 'b1', t: 5.3, v: 'bastien', sub: '23 ? Moi, je suis à 17, avec trois pulls. Le radiateur, ça se paie, oh.' },
  { id: 'i2', t: 10.4, v: 'ines', sub: 'Et Momo, il est à combien, lui ?' },
  { id: 'm1', t: 12.7, v: 'momo', sub: 'Moi ? J’ai pas froid. J’ai la couette.' },
  { id: 'b2', t: 15.7, v: 'bastien', sub: 'Momo… ta fenêtre est ouverte depuis octobre.' },
  { id: 'm2', t: 18.7, v: 'momo', sub: 'J’aère. Je la ferme… demain.' },
  { id: 'b3', t: 21.4, v: 'bastien', sub: 'Rien que 21 au lieu de 19, c’est environ 17 € de plus en décembre.' },
  { id: 'b4', t: 27.1, v: 'bastien', sub: 'Bon. Le chauffage, en frais commun dans BudgetLoyer. 40 € chacun.' },
  { id: 'm3', t: 31.7, v: 'momo', sub: '40 € ? Alors je garde la fenêtre ouverte. C’est correct, ça.' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
