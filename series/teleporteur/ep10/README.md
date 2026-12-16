# Le Téléporteur à loyer · ép. 10 « L'appart téléporté » (17 déc. 2026, vidéo 2) — modèle le plus récent

Modèle : `series/teleporteur/ep09/`. 1080x1920, 24 fps, 32,0 s. Rendu canvas : 768 images en 87 s avec 2 workers.

- Machine : `invitator()` renommée APPART-PORT (afficheur « → 3× MOINS CHER »).
- Nouveau monde : l'appartement entier, arraché à l'immeuble (`flatBox()`), tombe dans 5 villes (`city()` : Paris, Le Mans,
  Mulhouse, Limoges, Saint-Étienne), avec poussière et rebond à chaque atterrissage (`JUMPS`).
- Panneau `board()` sur le toit : « LOYER AU M² » 39,26 → 11,41 € puis « RÉVEIL DE DEMAIN » → HIER.
- Chiffres : Observatoire LocService 2026 (loyers 2025, charges comprises, villes de plus de 100 000 habitants), source à l'écran.
- Seul plan d'app : « Il te reste ce mois 412 € » (montant d'exemple).
- `prep_voices.py` : version de Mamie Jo ép. 9 (pauses coupées, TEMPO=1.08 PAUSE=.22). `audio.py` : cues recalés.
- Balises ElevenLabs sur un mot isolé (« Hier. ») : la prise peut dire le mot deux fois ; vérifier l'enveloppe et couper.
- Lancer `video.mjs` avec `setsid`, sinon la fin de la commande shell tue le rendu.
