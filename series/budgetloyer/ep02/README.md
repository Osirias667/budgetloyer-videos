# BudgetLoyer en 30 s · ép. 2 « Noël dans 8 jours, t'en es à combien ? » (17 déc. 2026, vidéo 1) — modèle le plus récent

Remotion, DA 2.5D `bl2`, 1080x1920, 30 fps, 24,9 s. Sources vivantes : `episodes/2026-12-17.py` et
`remotion/src/episodes/2026-12-17.tsx` (composition `budgetloyer-30s-ep02`).

- Fonctionnalités : repère par catégorie (Cadeaux 150 €), saisie des achats (45 + 38 + 52 = 135 €), alerte avant de
  dépasser (il te reste 15 €). Montants d'exemple, indiqués à l'écran. Aucun prix (page tarifs non lue).
- Plus court que l'ép. 1 (30,7 s) : accroche de 5,2 s au lieu de 9,5 s, pauses entre répliques réduites (`build`).
- Nouveaux composants : `Cadeau` (paquet à étiquette de prix, tombe avec un ressort), `Chaussette`, écrans `EcranCat`,
  `EcranListe`, `EcranAlerte`. `AppPhone` est importé de `2026-12-15.tsx`.
- Gag : « Maman aura des chaussettes. De TRÈS belles chaussettes ! ».
- Corrigé dans `bl2/studio.tsx` : le reflet de `Big` s'affichait en bande grise rectangulaire (visible aussi sur l'ép. 1).
- `python3 episodes/2026-12-17.py <dossier mp3>` range les prises ElevenLabs aux bons noms.
