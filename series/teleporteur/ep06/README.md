# Le Téléporteur à loyer · ép. 6 « Le cloneur de caution » (10 déc. 2026, 18:00 ; YouTube 16:00)

Modèle : `series/teleporteur/ep05/`. 1080x1920, 24 fps, 28,6 s. Rendu canvas : 686 images en ~54 s avec 4 workers.

- Nouvelle machine : `cloner()` (CLONEUR-2, photocopieuse à billets, voyants, bac de sortie) et `bill()` (billet générique « € »).
- Nouveau monde : `cloneWorld()` « DIMENSION C-2 · COPIER-COLLER » (vert, « € » qui défilent), billets qui tombent et s'empilent (`bills()`, 6 → 12 → 26), tableau `board()` « BILLETS CLONÉS » 650 → 1 300 → 2 600 €, puis « CAUTIONS DEMANDÉES » 1 × → 2 × → 4 × 650 €.
- Nouveau personnage générique : `proprio()` (costume gris, lunettes rondes, casquette, pancarte « CAUTION 650 € »), cloné 4 fois (`PROPS`).
- Seul plan d'app : téléphone « Objectif d'épargne · Caution 260 € sur 650 € » (montants d'exemple).
- Voix : g1, g2, g3, v2, v3 nouvelles (flow ElevenLabs wekIGDDeQrXmjRYXH0v6), v1 « … Ça a coûté combien ? » reprise de l'ép. 5.
- `audio.py` : cues recalés (coupure 5,0-6,88 s, oompah à 7,6 s, coupure 15,6-15,95 s, pad 16,0 s, trombone triste 19,3 s, Rhodes 20,6-25,6 s, final 25,9 s).
- Billets dessinés sous le tableau (sinon ils masquent le montant).
