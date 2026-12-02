# La Coloc · ép. 1 « La facture d'élec » — modèle de la série (style `cel-anime-80s`)

Copier ce dossier vers `/home/claude/lemo-opuscar/films/<slug>/` (les polices viennent de `films/budgetloyer-sb/fonts/`, voir `series/fonts.css` : Kanit italique 800/900 et Barlow Semi Condensed 600/700/800 ajoutées le 2 déc. 2026).
- `chars.js` : Inès, Bastien, Momo (modèles de couleur, coiffures 3/4, vêtements, bras, `character()`, `mouthFor()`). Personnages originaux.
- `head80.js` : tête années 80 de la démo du style, avec options ajoutées (`hair` = coiffure propre, `glasses`, `E.male` = cils fins).
- `main.js` : salon peint une fois (fenêtre sur la ville, guirlande, lampe), canapé et table en cels, timeline `VO`, plans, cartes d'insert, sous-titres sur la bande, événements sonores. Passe vidéo + CRT : `post.js` (allumage CRT désactivé pour que l'accroche soit lisible dès l'image 0).
- `audio.py` : city pop (instruments de `styles/cel-anime-80s/demo/music/score.py`, numba requis : `.venv/bin/python -m pip install numba`), bruitages, voix ElevenLabs.
- `prep_voices.py` : mp3 ElevenLabs de `voices/raw/` → wav, `dur.json`, `lips.json`.
Rendu : ~3 s par image sur 2 cœurs (WebGL logiciel) → ~27 min pour 45 s avec `--workers 6`. Prévoir le temps, ou réduire la durée.
