# Le Téléporteur à loyer · ép. 13 « La dimension des charges » (23 déc. 2026, vidéo 2) — modèle le plus récent

Modèle : `series/teleporteur/ep12/`. 1080x1920, 24 fps, 27,4 s (TikTok sans marque 20,4 s). Rendu canvas : 658 images en 51 s, 3 workers.

- Machine : `scope()` CHARGE-O-SCOPE (loupe sur un relevé, écran « CHARGES ? » puis « 380 € ») et `receipt()` (ticket qui sort de la machine).
- Nouveau décor `hall()` (cage d'escalier moutarde, « € » qui scintillent, sol gris) et accessoires originaux : `lift()` (ascenseur en carton qui pivote et montre son dos « CARTON »), `plant()`, `pigeon()`, `priceTag()` (étiquette jaune qui tombe et se balance). `TAGS` = moments où les prix tombent ; `board()` additionne 90 + 40 + 250 = 380 €.
- Téléphone : « Repère Charges » 32 €/mois (380 € ÷ 12), montants d'exemple, seulement dans l'avant-dernier plan.
- **Voix : Kokoro** (`voix.py`, `gary` = ff_siwis 0,5 + bm_lewis 0,5 à 1,12 ; `vask` = ff_siwis 0,4 + pm_alex 0,6 à 0,92), car le connecteur ElevenLabs refusait toute génération le 22 déc. (« Query rejected by admin query settings »). Revenir aux voix ElevenLabs (Julien, Léon) dès que le connecteur remarche.
- Sous-titres : découpés à la main sur les pauses mesurées (pas de words_raw.json).
