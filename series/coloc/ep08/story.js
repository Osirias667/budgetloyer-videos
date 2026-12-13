// La Coloc · ép. 8 « Studio ou coloc ? » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json (TEMPO=1.1)
export const DUR = 43.4;
export const SHOTS = [
  { id: 'hook', a: 0, b: 4.35 },       // grand angle du salon, Inès annonce : Momo veut un studio
  { id: 'bastien', a: 4.35, b: 10.25 }, // Bastien : 587 € contre 514 €
  { id: 'ines2', a: 10.25, b: 12.38 },  // Inès : « il le paie comment ? »
  { id: 'momo', a: 12.38, b: 15.17 },   // Momo : « je déménage… demain »
  { id: 'app', a: 15.17, b: 18.69 },    // Bastien : 73 € de plus, chaque mois
  { id: 'momo2', a: 18.69, b: 24.37 },  // Momo : seul, personne mange mon fromage
  { id: 'duo', a: 24.37, b: 29.55 },    // Bastien : 73 × 12 = 876 € par an (fait sourcé)
  { id: 'ines3', a: 29.55, b: 35.82 },  // Inès : reste, mode Foyer dans BudgetLoyer
  { id: 'final', a: 35.82, b: 41.3 },   // gros plan Momo : il reste… et visite demain
  { id: 'end', a: 41.3, b: 43.4 },      // carte de fin
];
export const T = { lightOn: -1, thermo: 999, env: 1.7, colis: 15.4, cal: 19.0, fact: 24.6, app: 31.9, verdict: 38.1, end: 41.3 };
// v : perso qui parle
export const VO = [
  { id: 'i1', t: .4, v: 'ines', sub: 'Momo veut quitter la coloc ! Il a trouvé un studio… rien qu’à lui !' },
  { id: 'b1', t: 4.5, v: 'bastien', sub: 'Un studio ? 587 € en moyenne. Une chambre en coloc : 514, oh.' },
  { id: 'i2', t: 10.4, v: 'ines', sub: 'Et Momo, il le paie comment, lui ?' },
  { id: 'm1', t: 12.53, v: 'momo', sub: 'Moi ? Je déménage… demain.' },
  { id: 'b2', t: 15.32, v: 'bastien', sub: 'Momo. Ça fait 73 € de plus. Chaque mois.' },
  { id: 'm2', t: 18.84, v: 'momo', sub: 'Ouais, mais seul… personne mange mon fromage. Et personne baisse le chauffage.' },
  { id: 'b3', t: 24.52, v: 'bastien', sub: '73 × 12… 876 € par an. Ya fohi.' },
  { id: 'i3', t: 29.7, v: 'ines', sub: 'Reste, Momo ! On partage tout dans BudgetLoyer, en mode Foyer. Et tes 73 €, tu les gardes.' },
  { id: 'm3', t: 35.97, v: 'momo', sub: 'Bon… c’est correct, je reste. Mais le studio… je le visite demain.' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
