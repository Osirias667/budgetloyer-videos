# Le Téléporteur à loyer · ép. 14 « La facture de l'année » (25 déc. 2026, vidéo 2) — modèle le plus récent

Modèle : `series/teleporteur/ep13/`. 1080x1920, 24 fps, 26,4 s (TikTok sans marque 19,2 s, coupé à 19,2 s sur la chute de Gary).

- Épisode « récap » du jour de Noël : Vask offre à Gary la facture de toutes ses machines ; Gary la lit ligne par ligne et finit emballé dedans comme un cadeau.
- Nouveaux éléments : `lights()` (guirlande lumineuse), `tree()` (sapin), `gift()` (cadeau dont le couvercle s'envole, étiquette « Pour Gary »), `strip()` (ticket qui jaillit et se déroule jusqu'aux pieds de Vask), `bill()` (« FACTURE 2026 · Les machines de Gary », lignes `ROWS`), `stampTout()` (tampon « RESTE À PAYER : TOUT »), `wrap()` (bandes de papier qui emballent Gary, nœud rouge quand w = 1), `phone()` « Il te reste ce mois » 212 € (montant d'exemple).
- Pas de machine ni de portail dans les plans (sauf le fondu et la carte de fin) : ce sont les machines des ép. 1, 2, 4 et 11 qui sont facturées.
- **Voix : 100 % prises ElevenLabs archivées** (crédits du mois épuisés, 27 caractères restants jusqu'au 27 déc.) : `cut_voices.py` découpe au silence le plus proche g1 = ép. 6 g2 « Et hop ! », g2 = ép. 1 g3, g3 = ép. 2 g3 (fin), g4 = ép. 4 g3 (fin), g5 = ép. 11 g3 (fin), v1 = ép. 12 v2 « Gary. », g6 = ép. 12 g4, v2 = ép. 12 v4 (réplique BudgetLoyer à l'indicatif). Le scénario est écrit autour des répliques existantes.
- Musique : `audio.py` recalé (thème au début, silence pendant que le ticket se déroule, oompah pendant la lecture, trombone triste après « déjà dépensé »).
