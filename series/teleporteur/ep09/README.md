# Le Téléporteur à loyer · ép. 9 « Le billet de Noël » (15 déc. 2026, vidéo 2) — modèle le plus récent

Modèle : `series/teleporteur/ep08/`. 1080x1920, 24 fps, 33,0 s. Rendu canvas : 792 images en ~100 s avec 4 workers.
Polices : `films/budgetloyer-sb/fonts/` (à retélécharger à chaque session).

- Machine : `invitator()` renommée NOËL-PORT (afficheur « → CHEZ MAMAN »).
- Nouveau monde : `partyWorld()` = « DIMENSION N-25 · NOËL NULLE PART » : 9 sauts (`JUMPS`), chaque saut change la
  palette (`PALS`) et la plaque de lieu suspendue sous le tableau (`PLACES` : Pôle Nord… Chez le proprio) ; Gary et
  Vask ressortent du portail à chaque saut (`spit`). Foule d'invités de l'ép. 8 retirée.
- Tableau `board()` : « SAUTS » 1 → 9, puis « FACTURE D'ÉLEC = 9 billets de train ».
- Seul plan d'app : « Repère Transport 120 € » (montant d'exemple).
- Voix : g1, g2, g3, v2, v3 nouvelles (flow ElevenLabs 8kxCtVRoc8yGQ1CAntTC) ; v1 reprise. Vask à l'indicatif présent
  (« on se fixe un repère Transport »), décision du 14 déc.
- `audio.py` inchangé, piloté par `events.json` (zaps + pops à chaque saut).
