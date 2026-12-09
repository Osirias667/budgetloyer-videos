# Les conseils de Mamie Jo · ép. 5 « Ton dossier de location » (10 déc. 2026, 10:00)

Modèle : `series/mamie-jo/ep04/`. 1080x1920, 24 fps, 35,6 s (la plus courte de la série). Test 74 d'`apprentissage.md` : un personnage en face qui pose la question.

- Nouveau personnage original : **Léo**, le petit-fils (`leo()`, sweat à capuche vert sauge, cheveux châtains en épis, jean, baskets ; bras `leoArm()` avec téléphone « ! »), voix ElevenLabs Julien `papd083UqIoSWdSkh3fG`. `talk(t, who)` : la bouche suit la voix de chaque personnage (`who: 'M'` ou `'L'` dans `VO`).
- Accroche : Léo demande « Le proprio me demande mes relevés de compte. Je les envoie ? » ; Mamie et Léo côte à côte dès l'image 0.
- Nouveaux éléments : `statement()` (relevé de compte), tampon NON, `idCard()` (pièce d'identité), `badge()` (×1), `houseCard()` (justificatif de domicile), bail non signé + pièces barrées, étoile « jusqu'à 3 000 € », téléphone « Il te reste ce mois » (exemple).
- Scène marque : Léo répond (« Bon… je garde mes relevés pour moi. »), puis Mamie ; fin à deux avec BudgetLoyer.com sous la question.
- `TEMPO=1.1` dans `prep_voices.py`.
