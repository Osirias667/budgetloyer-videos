# Le Téléporteur à loyer · ép. 8 « Le réveillon téléporté » (13 déc. 2026, 18:00 ; YouTube 16:00) — modèle le plus récent

Modèle : `series/teleporteur/ep07/`. 1080x1920, 24 fps, 31,0 s. Rendu canvas : 744 images en ~60 s avec 4 workers. Polices : `films/budgetloyer-sb/fonts/` (voir PRODUCTION.md, à retélécharger à chaque session, sinon repli en police serif).

- Nouvelle machine : `invitator()` (INVITATOR, boîte vert menthe, maison + flèches, afficheur « → VOISINS » / « ← CHEZ NOUS »).
- Nouveau monde : `partyWorld()` « DIMENSION R-31 · RÉVEILLON INVERSÉ » (vert profond, étoiles dorées).
- Nouveau : `guests()` — foule d'invités originaux à chapeaux pointus qui grossit de 2 à 40 (compteur `GUESTS(t)`), 4 rangs derrière Gary et Vask.
- Tableau `board()` en 3 états : « RÉVEILLON · ENVOYÉ », « INVITÉS CHEZ NOUS » 2 → 40, « BÛCHES · 1 pour 40 ».
- Étiquette « MODE : À L'ENVERS ». Plus de rétrécissement de Gary (`teenS` neutralisé).
- Seul plan d'app : repère par catégorie « Repère Réveillon 80 € » (montant d'exemple).
- Voix : g1, g2, g3, v2, v3 nouvelles (flow ElevenLabs hPdQVGWpMWUquuRbZL3H) ; v1 « … Ça a coûté combien ? » reprise.
- `audio.py` inchangé (cues de l'ép. 7 compatibles) ; sonnettes = événements `ding2` de 12,1 à 14,3 s.
