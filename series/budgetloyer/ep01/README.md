# BudgetLoyer en 30 s · ép. 1 « Le 15, déjà à sec ? » (15 déc. 2026, vidéo 1) — modèle de la série

Série 4 (décision du propriétaire du 14 déc. 2026, `series/BIBLE.md`). Remotion, DA 2.5D `bl2`, 1080x1920, 30 fps, 30,7 s.
Sources vivantes : `episodes/2026-12-15.py` (script, voix, musique) et `remotion/src/episodes/2026-12-15.tsx` (scènes,
composition `budgetloyer-30s-ep01` dans `src/Root.tsx`). Copies ici pour archive.

Pour l'ép. 2 : copier les deux fichiers sous la date du jour, garder la structure et changer la fonctionnalité.
- Accroche « problème » dès l'image 0 (`Instant.Provider`) : pastille `SERIE` (« BUDGETLOYER EN 30 S · ÉP. N »),
  titre en 2 lignes, question, « Envoie ça au pote qui… ».
- 3 gestes = 3 scènes `AGeste` (titre « N · … » + téléphone `AppPhone` + écran) : `EcranSaisie` (saisie date /
  catégorie / montant + doigt `Doigt`), `EcranReste` (« Il te reste ce mois » + barres), `EcranRepere` (repère du
  jour jusqu'à la paie + cases du calendrier). Nouveaux écrans à créer sur le même modèle (alerte, repères par
  catégorie, mode Foyer, objectif d'épargne, bilan mensuel).
- Résultat (`AResultat`, P1 qui parle) puis fin (`AFin` : question + EndCard « Essaie-le : lien en bio »).
- Voix : narrateur ElevenLabs `Pu9MMuPx0BqjFaVxHf8W` + P1 (Julien). Musique `lofi + vive_le_vent` (sf2).
- Toujours « montants d'exemple » à l'écran ; aucun prix tant que budgetloyer.com/pricing n'a pas été relu dans la session.
