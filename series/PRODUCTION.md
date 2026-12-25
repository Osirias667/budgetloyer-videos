# Fabriquer un épisode de série (Lemo-Opuscar)

Les séries ne passent pas par Remotion : elles utilisent la bibliothèque de styles Lemo-Opuscar (github.com/lemomo-ai/lemo-opuscar, dépôt public), qui dessine chaque image en code (canvas), puis rend la vidéo avec un navigateur sans interface. Le premier épisode du Téléporteur a été fait ainsi le 2 déc. 2026 et sert de modèle.

## 1. Installer (à chaque session, ~3 min)
```sh
GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar /home/claude/lemo-opuscar
cd /home/claude/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps   # Node, navigateur sans interface, .venv Python
# ffmpeg 7+ exigé ; Ubuntu donne 6.1 → binaire récent via pip :
pip install --break-system-packages -q --target ~/ffmpeg7 imageio-ffmpeg && ln -sf ~/ffmpeg7/imageio_ffmpeg/binaries/ffmpeg-linux-* /usr/local/bin/ffmpeg && hash -r
# polices (fonts.gstatic.com est bloqué ; on prend les fichiers sur GitHub) :
mkdir -p films/budgetloyer-sb/fonts && cd films/budgetloyer-sb/fonts && G=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -fsSLo baloo2.ttf "$G/baloo2/Baloo2%5Bwght%5D.ttf"; curl -fsSLo bungee.ttf "$G/bungee/Bungee-Regular.ttf"; curl -fsSLo vt323.ttf "$G/vt323/VT323-Regular.ttf"; curl -fsSLo titanone.ttf "$G/titanone/TitanOne-Regular.ttf"; curl -fsSLo fredoka.ttf "$G/fredoka/Fredoka%5Bwdth,wght%5D.ttf"; curl -fsSLo inter.ttf "$G/inter/Inter%5Bopsz,wght%5D.ttf"
cp <dépôt>/series/fonts.css .   # @font-face qui pointent vers /films/budgetloyer-sb/fonts/*.ttf
```
Autres polices : même méthode (dossier `ofl/<nom>/` de google/fonts), ajoutées à `fonts.css`.

## 2. Partir du modèle de la série
- **Téléporteur** : copier le dossier le plus récent (`series/teleporteur/ep14/` au 24 déc. 2026 : `gift()`, `strip()`, `bill()`, `wrap()`, `tree()`, `lights()`, voix = prises ElevenLabs archivées découpées par `cut_voices.py` ; auparavant ep13 : hall des charges `hall()`, `lift()`, `pigeon()`, `priceTag()`, voix Kokoro ; auparavant ep12 : voyageurs `alien()`, salle de bain `bathroom()` ; auparavant ep11 : doubles recolorés avec `withPal()`, accessoires `hat()` ; à l'origine `series/teleporteur/ep01/`) vers `/home/claude/lemo-opuscar/films/<slug>/`. `main.js` contient la timeline (`VO` = répliques, heures, sous-titres ; plans `shotA`…`shotF` ; `EV` = bruitages), les décors et les accessoires ; `chars.js` dessine Gary et Vask ; `audio.py` compose la musique et mixe. Garder personnages, appartement, portail, sous-titres et carte de fin ; changer la machine, le monde absurde, les répliques, les plans et les cues de musique.
- **Mamie Jo** : modèle `series/mamie-jo/ep14/` (le plus récent au 25 déc. 2026 : `uglySweater()`, `receipt()`, `letter()`, voix 100 % Grandma Clo archivée (ép. 3 et 11) par `assemble_voices.py` avec coupes en secondes ; auparavant ep13 : `sock()`, `laptop()`, `saleCounter()`, `taxLetter()`, `resaleBox()` ; voix de Mamie en Kokoro faute de crédits, à refaire en ElevenLabs ; auparavant ep12 : `calPage()`, `tele()`, `convention()`, `payslip()`, voix assemblées par `assemble_voices.py` (nouvelles prises + extraits archivés) ; auparavant ep11, tampons lisibles sur fond papier, `till()`, `shelfTag()`, `pear()` ; auparavant ep10, avec Léo le petit-fils, ton trash, `deadPhone()`, `wallPhone()` et l'enveloppe kraft `envelope()` ; lire son README.md ; polices .ttf à retélécharger sous les noms de `fonts/fonts.css`). **La Coloc** : modèle le plus récent `series/coloc/ep14/` (25 déc. 2026, bilan de l'année, stock de rouleaux, voix 100 % archivées ; auparavant ep13, 23 déc. 2026, Hugo de retour, réveillon sur la table basse ; auparavant ep12, 21 déc. 2026, Hugo caché, lettre du proprio, voix assemblées par `assemble_voices.py` ; auparavant ep11, 19 déc. 2026, avec Hugo, 4e personnage muet ; auparavant ep10, 17 déc. 2026 : lumière chaude devant le perso cadré, `HITS` = dégâts d'ego à chaque tacle, rouleaux de papier, TEMPO 1.14 et pauses coupées ; couette de Momo retirée depuis l'ép. 6) (à l’origine `series/coloc/ep02/`) (diorama pixel éclairé, lire son README.md ; polices Cinzel, Cormorant Garamond et Inter à prendre sur github.com/google/fonts). Historique de La Coloc : passe au style `hd-2d` à partir de l'ép. 2 (décision du propriétaire du 3 déc. 2026, voir `series/BIBLE.md`) : pour l'ép. 2, construire le nouveau modèle depuis `styles/hd-2d/STYLE.md`, `DEMO.md` et `styles/hd-2d/demo/` (three.js : le rendu est logiciel ici, donc lent ; tester d'abord quelques images, viser 30-40 s, et prévoir le temps de rendu), en 1080x1920 et 24 fps, avec Inès, Bastien et Momo en sprites pixel originaux, puis l'archiver dans `series/coloc/ep02/`. `series/coloc/ep01/` (années 80) reste en archive. Historique : pour le premier épisode, il n’y avait pas encore de modèle. Lire `styles/cel-anime-80s/STYLE.md` (ou `styles/midcentury-toon/STYLE.md`), `DIRECTOR.md` et `TECHNIQUE.md`, et le code de la démo du style dans `styles/<style>/demo/` ; construire la page en 1080x1920 (constantes `W, H` du moteur de dessin à passer en 1080 et 1920), avec des personnages et un décor **originaux** (règles de copyright du STYLE.md). Une fois l'épisode publié, **copier son dossier dans `series/coloc/ep01/` (ou `series/mamie-jo/ep01/`)** : il devient le modèle des suites. Améliorer le modèle à chaque épisode plutôt que de repartir de zéro.

## 3. Voix ElevenLabs
Comme dans le PLAYBOOK (section Voix off) : une flow par jour (`creative_create_flow`), `creative_generate_speech` avec `eleven_v4`, `generations_count: 1`, voice_id de `series/BIBLE.md`, balises de jeu entre crochets (`[blasé]`, `[soupire]`, `[rire nerveux]`). Récupérer l'URL avec `creative_get_flow_run_status` (champ `media[].url`) et la télécharger avec `curl` dans `films/<slug>/voices/raw/`. Puis, avec `.venv/bin/python`, convertir en WAV mono 48 kHz, couper les silences de début et de fin, et écrire `voices/<id>.wav`, `voices/dur.json` (durées) et `voices/lips.json` (ouverture de bouche par 1/24 s, enveloppe RMS normalisée) : même méthode que pour l'épisode 1. Choisir la prise dont l'enveloppe montre le jeu demandé (soupir, rire). Si le connecteur échoue : voix Kokoro du projet (`voix.py`) et mention dans le journal.

## 4. Rendre et contrôler
```sh
cd /home/claude/lemo-opuscar
node core/render/still.mjs films/<slug> 0.5 3 6 … --size 1080x1920      # images clés : les regarder
node core/render/events.mjs films/<slug>                                 # events.json pour le son
node core/render/readcheck.mjs films/<slug> --size 1080x1920             # temps de lecture des sous-titres
node core/render/video.mjs films/<slug> --fps 24 --workers 4 --size 1080x1920 --out films/<slug>/out/video.mp4
.venv/bin/python films/<slug>/audio.py                                   # mix.wav
sh core/render/mux.sh films/<slug>/out/video.mp4 films/<slug>/mix.wav films/<slug>/out/final.mp4 24 2
ffmpeg -i films/<slug>/out/final.mp4 -c:v copy -af "loudnorm=I=-20:TP=-3:LRA=5" -ar 48000 -c:a aac -b:a 192k <dépôt>/videos/AAAA-MM/budgetloyer_<serie>_epNN.mp4
```
`mux.sh` normalise à -14 LUFS : la dernière commande ramène au niveau du PLAYBOOK (-20 LUFS, crête -3 dBFS). Vérifier ensuite avec `ffprobe` (1080x1920, h264, audio) et `ebur128`, extraire au moins 8 images de la vidéo finale et les regarder (texte coupé, chevauchement, faute, sous-titres hors zone y=150-1500, bord droit libre).

## 5. Archiver
Copier le dossier de l'épisode (sans `stills/`, `out/`, `voices/raw/`) dans `series/<serie>/epNN/` du dépôt, et ajouter une ligne à `series/episodes.md`.

## BudgetLoyer en 30 s (série 4, Remotion)
Pas de Lemo-Opuscar : Remotion `bl2` (remotion/README.md). Modèle : `series/budgetloyer/ep06/` (Monsieur Découvert le jour de Noël, objectif d'épargne ; auparavant ep05, Monsieur Découvert revient, mode Foyer ; auparavant ep04, Monsieur Découvert présente l'appli ; auparavant ep03, format enquête ; README : structure et écrans). Copier `episodes/2026-12-25.py` et `remotion/src/episodes/2026-12-25.tsx` sous la date du jour, enregistrer la composition dans `src/Root.tsx`, puis `outils/rendu_remotion.py stills` / `render` et la normalisation -20 LUFS ci-dessus.
