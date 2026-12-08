# Le Téléporteur à loyer · ép. 5 « Le robot négociateur » (9 déc. 2026, 10:00)

Modèle : `series/teleporteur/ep04/`. 1080x1920, 24 fps, 29,2 s. Rendu canvas : 701 images en ~65 s avec 2 workers.

- Nouvelle machine : `robot()` (NÉGO-3000, écran-visage qui passe des yeux pixel à un texte, antenne qui clignote, bras réglables).
- Nouveau monde : `negoWorld()` « DIMENSION N-0 · NÉGOCIATION » (salle bleue, table `negoTable()` avec haut-parleur « PROPRIO »), tableau `board()` « LOYER PROPOSÉ » qui monte 900 → 950 → 1 000 → 1 050 → 1 100 € (`RENT`), fiche `salary()` « SALAIRE DU ROBOT 300 €/mois ».
- Accroche : panneau sombre derrière le titre (lisible malgré le calendrier du mur).
- Seul plan d'app : téléphone « Il te reste ce mois » (montant d'exemple).
- Voix : g1, g2, g3, v2, v3 nouvelles (flow ElevenLabs BbxWKUexPgcekJfeh7ur), v1 « … Ça a coûté combien ? » reprise de l'ép. 4.
- `audio.py` : cues recalés (coupure 5,6-7,38 s, oompah à 8,0 s, trombone triste à 20,75 s, Rhodes 22-26,4 s, final 26,6 s).
