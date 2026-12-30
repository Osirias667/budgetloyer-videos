# BudgetLoyer en 30 s · ép. 9 « Le gaz grimpe… et lui s'installe » (31 déc. 2026, vidéo 1) — modèle le plus récent

Remotion, DA 2.5D `bl2`, 1080x1920, 30 fps, 38,1 s. Sources vivantes : `episodes/2026-12-31.py` et
`remotion/src/episodes/2026-12-31.tsx` (composition `budgetloyer-30s-ep09`).

- Format : 6e épisode de l'arc « Monsieur Découvert présente l'appli ». La veille du 1er janvier, il annonce la hausse du gaz (+3,9 % au prix repère, ≈ 12 € de plus en moyenne par facture pour les offres indexées, CRE ; moneyvox.fr, ymanci.fr, 22-23 déc. 2026) et veut « s'installer chez toi » pour 2027 (valise « TOUTE L'ANNÉE », « MON PLAN 2027 »).
- Fonctionnalités : vue d'ensemble du mois (« Il te reste ce mois » 412 €), repère par catégorie (Énergie 60 → 72 €), alerte avant dépassement (64 / 72 €). Montants d'exemple. Aucun prix cité (page tarifs non lisible le 30 déc.).
- Nouveaux composants : `FaitGaz` (fait sourcé à l'image 0), `Entree` avec `mois`, écrans `EcranMois`, `EcranEnergie`, `EcranAlerte`.
- Voix : 9 nouvelles prises ElevenLabs (flow VS8edi0wamwidJmixSXv ; Découvert Pu9MMuPx0BqjFaVxHf8W, P1 Julien). Musique pizzicato + roi_montagne (sf2), A, 120, graine 3141.
