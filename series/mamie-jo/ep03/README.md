# Les conseils de Mamie Jo · modèle de la série (ép. 1 « Récupérer ta caution », 4 déc. 2026 ; ép. 2 « Chasser les abonnements fantômes », 5 déc. 2026 ; ép. 3 « Rendre un cadeau », 7 déc. 2026)

Style Lemo-Opuscar `midcentury-toon`, 1080x1920, 24 fps. Personnage original : Mamie Jo (chignon blanc, lunettes rondes, gilet corail, robe marine à pois, perles), vue de face, corps tenu ; seuls bras, mains, yeux, bouche bougent (bouche pilotée par `voices/lips.json`).

- `main.js` : timeline (`VO` = répliques + cartes de légende, `SC` = scènes), Mamie Jo (`mamie()`), décors (`ground()`), bandeau de série (`seriesPill()`), en-tête d'étape (`stepHeader()`), call-out rond (`callout()`), étiquettes (`tag()`), iris depuis le médaillon, scène « chiffre à retenir » (`payoff`), scène marque (`brand`), fin avec question (`end`), sons (`EV`).
- `engine/` : moteur du style (copie de `styles/midcentury-toon/demo/engine`).
- `fonts/` : `fonts.css` seulement ; les polices (OFL) se récupèrent avec `sh styles/midcentury-toon/demo/tools/fonts.sh` puis `cp -r styles/midcentury-toon/demo/fonts films/<slug>/`.
- `audio.py` : cool jazz original (vibraphone, flûte, contrebasse, balais : un accord par étape, un ton plus haut pour le chiffre, silence de 0,3 s avant), bruitages doux, voix ElevenLabs Grandma Clo, ducking → `mix.wav`.
- `prep_voices.py` : mp3 ElevenLabs (`voices/raw/`) → wav, `dur.json`, `lips.json`.

Pour une suite : copier ce dossier vers `films/mamiejo-epNN/`, changer `VO`, les titres d'étapes, le contenu des call-outs et le chiffre ; garder Mamie Jo, la palette, les cartes et l'ordre accroche → 3 étapes → chiffre → BudgetLoyer → question. Ne pas oublier : `mux.sh … 24 2` (le grain 3 est trop lent ici).

Ép. 2 (5 déc. 2026) : `prep_voices.py` accepte `TEMPO=1.08` (atempo, sans changer la hauteur) pour tenir ~50 s ; nouveaux éléments `ghost()` (fantôme à étiquette), prop `letter` (lettre timbrée), relevé surligné, bouton « Résilier votre contrat », calendrier avec échéance entourée, pastilles numérotées des 3 clics. Polices : `fonts.css` seulement (récupérer les .ttf avec `sh styles/midcentury-toon/demo/tools/fonts.sh`). Défaut connu : dans les sous-titres, un « peut tomber en fin de ligne (mettre des espaces insécables autour des guillemets).

Ép. 3 (7 déc. 2026) : accroche « vrai ou faux » dès l'image 0 ; `TEMPO=1.1` ; nouveaux éléments `giftBox()` (paquet cadeau), `stampWord()` (tampon FAUX/VRAI), `srcCard()` (carte de source à deux lignes), props `gift` et `ticket`, calendrier de 14 cases qui se remplit, porte-monnaie avec pièces qui reviennent. Correctif : `engine/toon.js` `fit()` ne coupe plus sur les espaces insécables (les sous-titres mettent une espace insécable avant « ? », « : », « ! » : plus de signe seul en fin de ligne). Les tags longs se centrent vers x=600 (sinon ils sortent à droite).
