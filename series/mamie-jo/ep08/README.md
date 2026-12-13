# Les conseils de Mamie Jo · ép. 8 « Ta première paie : les 3 enveloppes » (14 déc. 2026, 18:00 ; YouTube 16:00) — modèle le plus récent

Modèle : `series/mamie-jo/ep07/` (Mamie Jo + Léo, `talk(t, who)`). 1080x1920, 24 fps, 43,8 s. 4e épisode en dialogue avec Léo ; 1er épisode bâti sur la nostalgie (« de mon temps… les vraies enveloppes »), test transféré du Téléporteur ép. 7.

- Accroche : Léo, enveloppe « PAIE » en main : « Mamie ! Ma première paie… et j'ai déjà plus rien. Tu faisais comment, toi ? » ; titre « Ta première paie… déjà finie ? / L'astuce des 3 enveloppes » et pastille « Envoie ça au pote qui vient d'avoir sa 1re paie » dès l'image 0.
- Nouveaux accessoires : `envelope(x, y, s, label, pct, col, {n, rot})` (enveloppe kraft avec étiquette, pourcentage et billets qui dépassent) ; prop `pay` de Léo (enveloppe « PAIE »).
- Étapes : 1) 50 % pour l'essentiel (loyer, factures, courses), sur la paie nette ; 2) 30 % pour les envies ; 3) 20 % de côté, « en premier » (conseil de Mamie, pas un fait). Chiffre : 50/30/20, tamponné « UN REPÈRE » : pas une règle officielle, on ajuste si le loyer pèse plus.
- Sources affichées : credit-agricole.fr (oct. 2026 : paie nette, 50/30/20, Elizabeth Warren), lafinancepourtous.com (maj. 4 sept. 2026 : « Il n'existe pas une règle officielle », popularisée en 2005 par Elizabeth Warren, la répartition varie selon les revenus).
- Scène marque : « Repères par catégorie » Essentiel 750 € / Envies 450 € / Épargne 300 € (montants d'exemple), puis 3 enveloppes sur la table de la cuisine (« De mon temps… »).
- `TEMPO=1.1` ; sous-titres découpés d'après les horodatages de mots renvoyés par ElevenLabs.

---
Ép. 7 (archive du README précédent) :

# Les conseils de Mamie Jo · ép. 7 « Tes cadeaux en 4 fois » (13 déc. 2026, 10:00) — modèle le plus récent

Modèle : `series/mamie-jo/ep06/` (Mamie Jo + Léo, `talk(t, who)`). 1080x1920, 24 fps, 44,0 s. 3e épisode en dialogue avec Léo.

- Accroche : Léo, téléphone « 4× » en main : « Mamie ! Mes cadeaux, je les paie en 4 fois. Zéro frais… donc c'est pas un crédit ! » ; titre « Tes cadeaux en 4 fois sans frais : crédit ou pas ? » et pastille « Envoie ça au pote qui paie tout en 4 fois » dès l'image 0.
- Nouveaux accessoires : `card4()` (carte « 4× SANS FRAIS » avec cases 1/4…4/4), `lender()` (guichet « PRÊTEUR »), `cart()` (panier de cadeaux), `cal14()` (calendrier « RÉTRACTATION 14 jours »), `slate()` (ardoise de l'épicier « Léo : 4× »).
- Étapes : 1) depuis le 20 nov. 2026, le paiement en plusieurs fois financé par un organisme de crédit est un crédit, même sans frais ; 2) le prêteur vérifie la solvabilité et peut refuser ; 3) 14 jours pour renoncer au crédit. Chiffre : 200 € (le seuil sous lequel ce n'était pas un crédit) tamponné SUPPRIMÉ.
- Sources affichées : lafinancepourtous.com (20 nov. 2026), jechange.fr (27 nov. 2026), selectra.info (26 nov. 2026).
- Scène marque : « Cadeaux · en 4 fois » dans BudgetLoyer, 4 lignes datées à 30 € (montants d'exemple).
- `TEMPO=1.1` ; `prep_voices.py` fusionne désormais avec `dur.json`/`lips.json` existants (réutiliser une réplique sans la regénérer).
