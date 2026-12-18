# BudgetLoyer en 30 s · ép. 3 « 60 € ont disparu hier soir. Qui ? » (19 déc. 2026, vidéo 1) — modèle le plus récent

Remotion, DA 2.5D `bl2`, 1080x1920, 30 fps, 27,1 s. Sources vivantes : `episodes/2026-12-19.py` et
`remotion/src/episodes/2026-12-19.tsx` (composition `budgetloyer-30s-ep03`).

- Format : une enquête (mystère à l'image 0, coupable révélé à 4,7 s, preuve à l'étape 2, alibi final).
- Fonctionnalités : saisie (date, catégorie, montant), recherche, « Il te reste ce mois ». Montants d'exemple, à l'écran.
- Nouveaux composants : `Portefeuille` (vide, avec mouche), `Avis` (fiche SUSPECT N° 1, tampon), `Ruban`, `Plot`, `Kebab`,
  écran `EcranRecherche`. `AppPhone` est importé de `2026-12-15.tsx`.
- `outils/rendu_remotion.py render … <dossier>` : créer le dossier de sortie avant, sinon le fichier reste dans `remotion/out/`.
