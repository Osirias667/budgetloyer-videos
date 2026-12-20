# BudgetLoyer en 30 s · ép. 4 « Il débarque le 26 décembre » (21 déc. 2026, vidéo 1) — modèle le plus récent

Remotion, DA 2.5D `bl2`, 1080x1920, 30 fps, 31,9 s. Sources vivantes : `episodes/2026-12-21.py` et
`remotion/src/episodes/2026-12-21.tsx` (composition `budgetloyer-30s-ep04`).

- Format : le méchant présente le produit. Monsieur Découvert s'invite chez P1, puis énumère, vexé, ce qui l'empêche d'entrer.
- Fonctionnalités : saisie, alerte avant un découvert, repère du jour jusqu'à la paie. Montants d'exemple (45 € ÷ 10 jours = 4,50 €).
- Nouveaux composants : `Entree` (porte sur la neige, `open` 1 → 0 pour la refermer, éphéméride), `Invite` (bonnet de réveillon),
  `Valise`, `Homard`, écrans `EcranAlerte` et `EcranRepere`.
- Personnage ou objet devant la porte : le dessiner après `<Entree>`, dans sa propre `Layer d={1}`, sinon le cadre le coupe.
