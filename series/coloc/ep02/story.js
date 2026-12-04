// La Coloc · ép. 2 « Le sapin » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json
export const DUR = 43.2;
export const SHOTS = [
  { id: 'hook', a: 0, b: 5.55 },     // grand angle du salon, la guirlande s'allume
  { id: 'bastien', a: 5.55, b: 12.0 }, // Bastien et son carnet
  { id: 'duo', a: 12.0, b: 18.15 },   // Inès / Bastien face à face
  { id: 'momo', a: 18.15, b: 21.3 },   // plongée sur Momo au canapé
  { id: 'deco', a: 21.3, b: 26.0 },    // Inès et la déco, le chiffre tombe
  { id: 'app', a: 26.0, b: 32.4 },     // Bastien sort BudgetLoyer
  { id: 'wide', a: 32.4, b: 38.7 },    // les trois
  { id: 'final', a: 38.7, b: 41.1 },   // gros plan Momo
  { id: 'end', a: 41.1, b: 43.2 },     // carte de fin
];
export const T = { lightOn: 1.25, quinze: 8.8, drop: 24.45, app: 29.15, share: 30.55, end: 41.1 };
// who: nom affiché ; c: couleur repère ; v: perso qui parle
export const VO = [
  { id: 'i1', t: .4, v: 'ines', sub: 'Surprise ! Un vrai sapin ! 45 €… c’est qu’une fois par an !' },
  { id: 'b1', t: 5.65, v: 'bastien', sub: '45 divisé par 3… 15. Mais moi, de ma chambre, je le vois pas.' },
  { id: 'i2', t: 12.2, v: 'ines', sub: 'Bastien. Il est juste devant toi.' },
  { id: 'b2', t: 15.0, v: 'bastien', sub: 'Je le vois. Je le regarde pas. Nuance.' },
  { id: 'm1', t: 18.25, v: 'momo', sub: 'Moi, je le regarde en masse. Ça compte double ?' },
  { id: 'i3', t: 21.4, v: 'ines', sub: 'Bon… avec les boules et la guirlande, ça fait 78.' },
  { id: 'b3', t: 26.1, v: 'bastien', sub: '78 ?! C’est pas facile, hein. Bon : frais commun, 26 chacun. C’est noté.' },
  { id: 'i4', t: 32.5, v: 'ines', sub: '26 €, la magie de Noël ? Vendu !' },
  { id: 'm2', t: 35.6, v: 'momo', sub: 'Pis on le sort quand, le sapin ?' },
  { id: 'i5', t: 37.9, v: 'ines', sub: 'En janvier.' },
  { id: 'm3', t: 38.8, v: 'momo', sub: '… Je verrai demain.' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
