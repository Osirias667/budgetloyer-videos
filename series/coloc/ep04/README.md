# La Coloc · ép. 3 « Le comté » (6 déc. 2026) — modèle de la série en diorama pixel éclairé (style Lemo-Opuscar `hd-2d`), le plus récent

Nouveau modèle de la série depuis l'ép. 2 (décision du propriétaire du 3 déc. 2026 : l'ép. 1 années 80 était « trop plat »). 1080x1920, 24 fps, rendu WebGL logiciel ≈ 3 s par image avec 2 cœurs (≈ 35 min pour 43 s avec `--workers 2`).

- `story.js` : durée, plans (`SHOTS`), temps forts (`T`), répliques (`VO` : id, début, perso, texte), noms et couleurs repères (`WHO`).
- `chars.js` : Inès (rousse, haut rose), Bastien (lunettes claires, pull moutarde, carnet / téléphone), Momo (bonnet turquoise, sweat orange, assis) en sprites pixel 34×50 dessinés en code ; poses = table (`BASE` + `EXTRA`), bouches t1/t2 pilotées par `voices/lips.json`. Personnages originaux.
- `salon.js` : le salon en coupe (mur du fond + mur gauche), fenêtre sur la ville la nuit (pixels émissifs), guirlande au-dessus de la fenêtre, canapé, table basse, tapis, lampe sur pied, lueur bleue de la télé hors champ, sapin en cônes avec guirlande qui s'allume (`T.lightOn`, les ombres sautent sur le parquet). Caméras par plan dans `CAM` ([pos a, pos b, regard a, regard b, fov]). Pour une suite : garder le salon, changer le sapin/les accessoires selon le sujet.
- `ui.js` : accroche complète dès l'image 0 (bandeau « LA COLOC · ÉPISODE N », titre, pastille « tague ton coloc »), bandeau de série ensuite, boîtes de dialogue RPG avec le nom dans la couleur du perso et le texte tapé sur la voix, cartes d'insert (carnet, ticket, BudgetLoyer mode Foyer ≤ 2,5 s), carte de fin ≤ 2,1 s.
- `main.js` : page (ACES, ombres PCF, post DOF + tilt-shift qui suit le perso cadré, bloom, vignette). `index.html` : calque 2D 1080×1920.
- `audio.py` : musique de chambre de Noël originale (harpe, glockenspiel, cordes pizzicato, grelots), bruitages doux, voix ElevenLabs → `mix.wav`.
- `prep_voices.py` : mp3 de `voices/raw/` → wav, `dur.json`, `lips.json` (`TEMPO=1.06` utilisé).
- `fonts/fonts.css` : Cinzel, Cormorant Garamond, Inter (fichiers .ttf à reprendre de github.com/google/fonts, dossier `ofl/`, voir `series/PRODUCTION.md`).

Rendu : `node core/render/still.mjs films/<slug> <t…> --size 1080x1920` puis `node core/render/video.mjs films/<slug> --fps 24 --workers 2 --size 1080x1920 --out films/<slug>/out/video.mp4`, `audio.py`, `mux.sh … 24 0` (pas de grain en pixel art).

Ép. 3 « Le comté » (6 déc. 2026) : même salon, sapin allumé dès l'image 0 (`T.lightOn = -1`, continuité avec l'ép. 2), assiette et croûte de fromage sur la table basse, nouveau plan `ines2` (Inès de face devant le sapin) et `momo2`, poses par plan (table `ib` dans `salon.js`), carte « étiquette vide », carte BudgetLoyer mode Foyer (2,5 s), plaque « Affaire du comté · Coupable : Momo » à la révélation. Polices : `fonts/fonts.css` pointe maintenant vers les .ttf variables de google/fonts (cinzel.ttf, corm.ttf, corm-i.ttf, inter.ttf, à retélécharger). Rendu : 871 images en 21 min avec 2 workers.
