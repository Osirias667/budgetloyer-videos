# Les conseils de Mamie Jo · ép. 14 « Ton cadeau ne te plaît pas ? » (26 déc. 2026, soir) — modèle le plus récent

Modèle : ép. 13. 43,2 s. Le jour des retours de cadeaux. Léo n'ose pas rendre un pull de Noël qui gratte ; Mamie : « T'es pas timide, mon Léo. T'es une poire. »
- Étapes : 1) en magasin, rien n'oblige à reprendre un cadeau qui plaît pas (demander ses conditions, garder le ticket) ; 2) acheté en ligne : 14 jours dès le lendemain de la réception, à déclarer par écrit (renvoyer le colis ne suffit pas ; c'est l'acheteur qui se rétracte) ; 3) remboursement sous 14 jours, livraison comprise (retour souvent à ses frais). Chiffre : 14.
- Sources (lues le 25 déc. 2026) : service-public.gouv.fr F10485 (vérifié le 1er janv. 2026), selectra.info (12 déc. 2026), mediaterranee.com (4 déc. 2026).
- Nouveaux accessoires : `uglySweater()` (pull de Noël générique, étiquette XXL), `receipt()` (ticket de caisse), `letter()` (lettre de rétractation).
- Scène `brand` : repère « Cadeaux » 300 € → 263 €, « + 39 € remboursés » (montants d'exemple).
- **Voix : 100 % Grandma Clo ElevenLabs archivée** (crédits épuisés jusqu'au 27 déc.) : `mt` = ép. 11 m1 (mots 13 à la fin : « T'es pas timide, mon Léo. T'es une poire. ») ; `m0` à `m7` = prises de l'ép. 3 « Rendre un cadeau » (m3, m4 et m5 coupées en secondes, au silence le plus proche). `assemble_voices.py films/<slug> films/<slug>/plan.json`. Léo ne parle pas (bulle « J'ose pas le rendre… »).

---
# Les conseils de Mamie Jo · ép. 12 « Tu bosses le 25 décembre ? » (22 déc. 2026, soir) — modèle le plus récent

Ép. 13 « Tu revends tes cadeaux ? » (24 déc. 2026, soir ; **modèle le plus récent**) : modèle ép. 12. Renversement : Léo revend les chaussettes tricotées de Mamie, c'est elle la victime. Nouveaux accessoires : `sock()` (chaussette tricotée), `laptop()` (annonce « À vendre »), `saleCounter()` (30 cases des ventes de l'année), `taxLetter()` (lettre « IMPÔTS »), `resaleBox()` (carton « acheté pour revendre »). Étapes : 1) objets personnels usagés revendus : pas d'impôt (lafinancepourtous.com, jechange.fr) ; 2) la plateforme déclare au fisc dès 30 ventes OU plus de 2 000 €/an (impots.gouv.fr, maj. avril 2026) ; 3) être déclaré ≠ être imposé, sauf achat-revente (à déclarer). Chiffre : 30 ventes par an ; mention « bijoux, art, objets à plus de 5 000 € : règles à part ». Scène `brand` : objectif d'épargne « Revente » 45 € / 100 € (montants d'exemple). 32,6 s (TikTok sans marque 28,9 s). **Voix : Léo en ElevenLabs (flow KYPA0s5nBCflQOGlZXHI), Mamie en Kokoro** (`voix.py`, `mamie` à la vitesse 0,92) faute de crédits ElevenLabs pour les étapes 2 et 3 ; les 2 prises ElevenLabs de Mamie générées (m1, m2) sont gardées dans `voices/elevenlabs_inutilisee_*.mp3` mais non utilisées (pas de voix mélangée). Revenir à Grandma Clo dès que les crédits reviennent.

Modèle : `series/mamie-jo/ep11/`. 1080x1920, 24 fps, 35,4 s (version TikTok sans marque : 29,5 s). Quatrième épisode trash, plus court (35 s au lieu de 44 s).

- Accroche : « Tu bosses le 25 décembre ? Payé double ? Pas forcément ! » + pastille « Envoie ça au pote qui bosse à Noël ». Léo : payé double le 25, il s'achète une télé à 1 000 €.
- Étapes : 1) seul le 1er mai est obligatoirement chômé (et payé double s'il est travaillé) ; 2) le 25 : pas de majoration prévue par la loi, voir la convention collective ; 3) le 25 chômé : pas de perte de salaire dès 3 mois d'ancienneté. Chiffre : × 2, que le 1er mai. Mention : Alsace-Moselle, le 26 déc. est férié aussi.
- Sources : service-public.gouv.fr F2405 (vérifiée le 1er janv. 2026) ; tpeactu.fr (5 déc. 2026, mis à jour le 12 déc. 2026) ; lues le 21 déc. 2026.
- Nouveaux accessoires : `calPage()` (page d'éphéméride), `tele()` (télé avec prix), `convention()` (livret « convention collective »), `payslip()` (bulletin de paie).
- **Voix : crédits ElevenLabs presque épuisés (renouvellement le 27 déc.)** : 7 nouvelles prises (flow Hb8vPcr0rvnqeFaSAgSB) + extraits réutilisés des ép. 9 et 10 (« Un. », « Deux. », « Trois. », « Le chiffre à retenir : », « T'es pas fauché, mon Léo. T'es juste bête avec tes sous. », « Et mes mille euros, alors ? », « Dans BudgetLoyer, catégorie bêtises… »). Assemblage : `assemble_voices.py films/<slug> films/<slug>/plan.json` (prises nouvelles dans `newraw/` + `plan.json`), qui écrit `voices/*.wav`, `dur.json`, `lips.json`, `words.json`.
- Scène `brand` : repère « Bêtises » 1 000 € / 20 € (montants d'exemple). Pas de « De mon temps… » cette fois (pas de crédits), la scène `end` ne garde que la question.

---
Ép. 11 (archive du README précédent) :


Modèle : `series/mamie-jo/ep10/`. 1080x1920, 24 fps, 44,2 s (version TikTok sans marque : 38,5 s). Troisième épisode trash, sur une situation que tout le monde vit (12 € en rayon, 19 € en caisse).

- Étapes : 1) photo de l'étiquette (conseil) ; 2) à la caisse, réclamer le prix affiché ; 3) refus : SignalConso, gratuit. Chiffre : jusqu'à 15 000 € d'amende pour une société. Exception : prix dérisoire, le vendeur peut refuser.
- Sources : economie.gouv.fr « Affichage des prix » (26 nov. 2026), inc-conso.fr (19 févr. 2025), code de la consommation L131-5 (via réponse ministérielle n° 3718, JO du 24 janv. 2023, et victorisavocat.com, 10 déc. 2026). **Non cités** : « le prix le plus bas s'impose » (c'est un droit de demander, sources contradictoires), ticket « plus imprimé d'office ».
- Nouveaux accessoires : `foie()` (et prop `foie` de Léo), `shelfTag()`, `scooter()`, `pear()` (Léo en poire), `till()`, `snap()` (photo + flash), `pasta()` ; `shopFront()` accepte un nom ; `stampWord()` a maintenant un fond papier (lisible partout).
- Scène `brand` : repère « Poire » 7 € / 0 € (montants d'exemple).
- `TEMPO=1.14`, `PAUSE=.17`. Voix : flow ElevenLabs FQt9KAQflZ6QLeEFnL6V.

---
Ép. 10 (archive du README précédent) :

# Les conseils de Mamie Jo · ép. 10 « Ton train a du retard ? » (18 déc. 2026, soir)

Modèle : `series/mamie-jo/ep09/`. 1080x1920, 24 fps, 44,0 s (version TikTok sans marque : 37,8 s). Deuxième épisode trash : même mécanisme que l'ép. 9 (560 vues TikTok à 28 h) : dépense absurde de Léo (jambon-beurre à 14 €), démontage à 4,65 s, règle à enregistrer.

- Étapes : 1) plus d'une heure de retard : à boire et à manger, gratuit, en quantité raisonnable ; 2) dès 1 h à l'arrivée 25 % du billet, plus de 2 h 50 % ; 3) en argent si tu le demandes, sous un mois. Chiffre : 50 %. Exceptions : météo extrême ; la grève du personnel n'en est pas une.
- Sources : economie.gouv.fr « Voyage en train » (4 juin 2026), fiche DGCCRF « Voyager en train » (22 avr. 2026). **Non cités** : garantie G30 de SNCF (détails d'une seule source), délai de réclamation (non confirmé). Précision à l'écran : « TER tout seul : autres règles ».
- Nouveaux accessoires : `sandwich()` (et prop `sandwich` de Léo), `board()` (panneau des départs), `tray()`, `trainTicket()` (part qui se détache), `banknotes()`, `voucher()`, `storm()`, `bed()` (grasse matinée), `eggs()` (œufs durs, `stink`).
- Scène `brand` : repère « Bêtises » 14 € / 5 €, « Repère dépassé » (montants d'exemple).
- `TEMPO=1.14`, `PAUSE=.17`. Voix : flow ElevenLabs CvTB7sOWGewJRituAQl4.

---
Ép. 9 (archive du README précédent) :

# Les conseils de Mamie Jo · ép. 9 « Ton téléphone est mort ? » (16 déc. 2026, soir)

Modèle : `series/mamie-jo/ep08/`. 1080x1920, 24 fps, 45,5 s (version TikTok sans marque : 39,3 s). **Premier épisode au caractère « trash »** (décision du 14 déc. 2026) : Léo veut racheter un téléphone à 1 000 €, Mamie Jo le démonte, puis donne la vraie règle.

- Accroche : « Ton téléphone est mort ? N'en rachète pas tout de suite ! » + pastille « Envoie ça au pote qui rachète tout » dès l'image 0.
- Étapes : 1) neuf = garanti 2 ans par la loi ; 2) voir le vendeur, pas la marque ; 3) réparé ou remplacé sous 30 jours, sans frais. Chiffre : 2 ans. Exception : mauvaise utilisation (gag de la raclette).
- Sources : service-public.gouv.fr F11094 (vérifiée le 17 août 2026), economie.gouv.fr « garantie légale de conformité ». **Non cité** : la durée de l'extension après réparation (12 mois selon service-public, 6 mois selon economie.gouv.fr : sources contradictoires).
- Nouveaux accessoires : `deadPhone()` (téléphone en croix, `on` = réparé), `shopFront()` « VENDEUR », `raclette()`, `wallPhone()` (téléphone mural à cadran), `cross()`, prop `dead` de Léo. Sourcils inquiets de Léo corrigés (ils étaient inversés, il avait l'air fâché).
- Scène `end` en deux temps : « De mon temps… » puis la question ; elle reste compréhensible sans la scène `brand`.
- `prep_voices.py` nouveau : coupe aussi les pauses internes (`PAUSE=.17`) et recale les mots ElevenLabs (`voices/words.json`) ; `TEMPO=1.17`. Voix : flow 4g9pvIMddYGO8dEpTWHq.

---
Ép. 8 (archive du README précédent) :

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
