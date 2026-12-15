// La Coloc · ép. 9 « Le papier toilette » — timeline (secondes). Voix ElevenLabs (Philippine, David, Félix), durées dans voices/dur.json (TEMPO=1.14, PAUSE=.17)
export const DUR = 43.2;
export const SHOTS = [
  { id: 'hook', a: 0, b: 3.85 },        // grand angle, Inès : il reste UNE feuille
  { id: 'bastien', a: 3.85, b: 7 },     // Bastien : il a tout noté
  { id: 'ines2', a: 7, b: 10.35 },      // Inès : les mecs, vous voyez jamais
  { id: 'app', a: 10.35, b: 14.85 },    // Bastien : quatorze crèmes
  { id: 'momo', a: 14.85, b: 20.33 },   // Momo : ah, les Français…
  { id: 'momo2', a: 20.33, b: 24.2 },   // Momo : une heure au téléphone avec ta mère
  { id: 'bast2', a: 24.2, b: 25.95 },   // Bastien : elle demande si j'ai bien mangé
  { id: 'duo', a: 25.95, b: 30.3 },     // le bilan : 4, 2, zéro
  { id: 'ines3', a: 30.3, b: 34.55 },   // Inès : mode Foyer dans BudgetLoyer (SEUL plan avec la marque)
  { id: 'final', a: 34.55, b: 39.05 },  // Momo avoue : 12 rouleaux sous le canapé
  { id: 'ines4', a: 39.05, b: 41 },     // Inès : MOMO !!
  { id: 'end', a: 41, b: 43.2 },        // carte de fin
];
export const T = { lightOn: -1, thermo: 999, carnet: 4.3, creme: 11.7, bilan: 26.1, app: 31.75, verdict: 37.5, end: 41 };
// v : perso qui parle
export const VO = [
  { id: 'i1', t: .35, v: 'ines', sub: 'Stop ! Il reste UNE feuille de papier toilette ! Qui devait en racheter ?' },
  { id: 'b1', t: 3.95, v: 'bastien', sub: 'Pas moi. J’ai acheté les quatre derniers paquets. J’ai tout noté, oh.' },
  { id: 'i2', t: 7.1, v: 'ines', sub: 'Évidemment ! Les mecs, vous voyez jamais quand y en a plus !' },
  { id: 'b2', t: 10.45, v: 'bastien', sub: 'Toi, tu te démaquilles avec ! Quatorze crèmes… et c’est mon papier qui éponge !' },
  { id: 'm1', t: 14.95, v: 'momo', sub: 'Ah, les Français… ça râle pour une feuille. Au Québec, il fait -40, pis on dit rien.' },
  { id: 'm2', t: 20.4, v: 'momo', sub: 'Pis toi, t’es une heure aux toilettes… au téléphone avec ta mère !' },
  { id: 'b4', t: 24.32, v: 'bastien', sub: 'Elle demande si j’ai bien mangé.' },
  { id: 'b5', t: 26.05, v: 'bastien', sub: 'Bon. Le bilan. Moi, quatre paquets. Inès, deux. Momo… zéro.' },
  { id: 'i3', t: 30.4, v: 'ines', sub: 'Allez, on le met dans les frais communs : BudgetLoyer, mode Foyer. Et on partage en trois !' },
  { id: 'm3', t: 34.65, v: 'momo', sub: 'Bon… j’avoue. J’en ai un paquet de douze. Caché sous le canapé.' },
  { id: 'i4', t: 39.1, v: 'ines', sub: 'Momo !! Depuis quand ?!' },
];
// « dégâts » façon jeu de rôle : chaque tacle enlève de l'ego à sa cible (nouveau mécanisme de l'ép. 9)
export const HITS = [
  { t: 9.1, d: 1.2, big: '-10 EGO', small: 'cible : les mecs', col: '#ff6a8a' },
  { t: 13.5, d: 1.3, big: '-14 EGO', small: 'cible : Inès', col: '#ff6a8a' },
  { t: 16.5, d: 1.7, big: '-40 EGO', small: 'cible : les Français', col: '#7fe0ff' },
  { t: 22.5, d: 1.6, big: '-60 EGO', small: 'cible : Bastien', col: '#ff6a8a' },
  { t: 24.5, d: 1.4, big: '+100 AMOUR', small: 'de la part de maman', col: '#9aff8a' },
];
export const WHO = { ines: ['Inès', '#ff5aa5'], bastien: ['Bastien', '#e0a83a'], momo: ['Momo', '#1fb4a2'] };
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
