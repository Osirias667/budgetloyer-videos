# Le Téléporteur à loyer · ép. 7 « Retour en 2016 » (12 déc. 2026, 10:00) — modèle le plus récent

Modèle : `series/teleporteur/ep06/`. 1080x1920, 24 fps, 31,0 s. Rendu canvas : 744 images en ~110 s avec 2 workers.

- Nouvelle machine : `timeMachine()` (RETRO-10, boîte crème, grande horloge dont les aiguilles tournent, afficheur VT323 de l'année qui descend de 2026 à 2016).
- Nouveau monde : `retroWorld()` « DIMENSION T-10 · ANNÉE 2016 » (bordeaux et orange, pages « 2016 » qui flottent).
- Tableau `board()` en 3 états : « ANNÉE » 2026 → 2016 (compteur qui roule), « PAIEMENT · CARTE » avec tampon REFUSÉE (« carte pas encore émise »), « BUDGET DE GARY » 10 € d'argent de poche (exemple).
- Gag : Gary rétrécit à 14 ans (`teenS()`, étiquette « GARY · 14 ANS ») quand Vask dit « t'avais quatorze ans » ; il reprend sa taille au retour.
- Seul plan d'app : « Il te reste ce mois » (412 €, montant d'exemple), repris de l'ép. 5.
- Voix : g1, g2, g3, v2 nouvelles (flow ElevenLabs tzcgBFinUzaL6lYJYVd0) ; v1 « … Ça a coûté combien ? » reprise de l'ép. 6 ; v3 « Ou alors… on regardait ce qu'il nous reste ce mois. Sur BudgetLoyer.com. » reprise de l'ép. 5.
- `audio.py` : cues recalés (coupure 6,0-7,88 s, oompah à 8,6 s, coupure avant le rétrécissement 17,15-17,5 s, pad 18,3 s, trombone triste 21,3 s, Rhodes 23,0-28,0 s, final 28,4 s).
- Cadrage : plan de Vask (14,6-18,3 s) élargi pour que Gary ne soit pas coupé à gauche ni Vask au bord droit.
