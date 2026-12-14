# Bible des séries BudgetLoyer (décision du propriétaire, 2 déc. 2026)

Depuis le 3 décembre 2026, **les 2 vidéos du jour sont des épisodes de séries**. Il y a 3 séries, et pas plus (consigne du propriétaire : « 3 séries max »). Version partagée et commentable : https://claude.ai/artifact/9shVdJWtzVs59DZJb1H9wq

| Série | Style (bibliothèque Lemo-Opuscar) | Rôle | Personnages |
|---|---|---|---|
| Le Téléporteur à loyer | `scifi-toon` (Sci-Fi Sitcom Toon) | Faire rire | Gary, Vask |
| La Coloc | `hd-2d` (diorama éclairé, depuis l'ép. 2 ; ép. 1 en `cel-anime-80s`) | Être partagée (« c'est nous ») | Inès, Bastien, Momo |
| Les conseils de Mamie Jo | `midcentury-toon` (cartoon années 50, film pédagogique) | Être enregistrée (astuce utile) | Mamie Jo |

Format commun : vertical 1080x1920, 24 fps (fréquence des styles), 30 à 45 s, voix ElevenLabs (`eleven_v4`), sous-titres incrustés, musique et bruitages créés en code. BudgetLoyer.com arrive comme la chute de l'épisode, jamais comme le sujet.

## Comptes TikTok par série (décision du propriétaire, 14 déc. 2026)
Chaque série a ou aura son propre compte TikTok. État au 14 déc. 2026 :
- **Mamie Jo** : compte @MamieJoTeConseille, marque Metricool « Mamie Jo » (blogId **8884300**), connecté. Rattrapage programmé : versions sans marque des ép. 1 à 8 (`videos/tiktok-mamiejo/`), 2 par jour du 15 au 18 déc. 2026. À partir de l'ép. 9, la version TikTok de Mamie Jo part sur ce compte et **plus sur l'ancien compte @budgetloyer**.
- **Téléporteur** et **Coloc** : comptes pas encore créés ni reliés ; tant que ce n'est pas fait, leur publication TikTok ne change pas (ancien compte @budgetloyer, version avec marque).
Version sans marque de Mamie Jo : `python3 outils/tiktok_sans_marque.py series/mamie-jo/epNN <vidéo finale avec marque> videos/tiktok-mamiejo/mamiejo_epNN_tiktok.mp4` (retire la scène `brand` et la pastille de fin ; garder les noms de scènes `brand` et `end` et la pastille `if (b > 0) {` dans les nouveaux épisodes pour que l'outil fonctionne). Ces comptes sont des **comptes personnels de pur divertissement**, pas des comptes de marque :
- **Version TikTok sans marque** : pour ces comptes, chaque épisode est rendu dans une version sans scène BudgetLoyer, sans écran ni appli BudgetLoyer, sans réplique qui cite BudgetLoyer ou BudgetLoyer.com, et sans carte de fin de marque. L'épisode se termine sur sa chute ou sa question finale. L'astuce de Mamie Jo reste complète, simplement sans l'appli. Les anciens épisodes republiés sur ces comptes sont re-rendus depuis leur source archivée dans `series/` en version sans marque, jamais publiés tels quels.
- **Descriptions TikTok** : pas de lien, pas de « lien en bio », pas de nom de marque, pas de hashtag de marque ; seulement la série, l'épisode, la blague et la question.
- Instagram, YouTube et l'ancien compte TikTok @budgetloyer gardent la version avec BudgetLoyer.
- Le renvoi vers le site sera traité plus tard, sur décision du propriétaire uniquement.

## Rotation
Ordre fixe : Téléporteur → Coloc → Mamie Jo → Téléporteur → … La vidéo 1 du jour (10:00) est la série qui suit le dernier épisode publié dans `series/episodes.md`, la vidéo 2 (18:00 / 16:00) celle d'après. Les 3 séries reviennent donc tous les 1,5 jour.

## Série 1 · Le Téléporteur à loyer
Gary invente une machine absurde pour échapper à un problème d'argent ; Vask, blasé, le ramène à BudgetLoyer. Épisode 1 : `series/teleporteur/ep01/` (code complet, voix, mixage) = **modèle de toutes les suites** (mêmes personnages, appartement, portail, sous-titres, musique).

| Personnage | Caractère | Voix ElevenLabs (voice_id) |
|---|---|---|
| Gary | Inventeur survolté, casque rouge, toujours une idée de trop | Julien `papd083UqIoSWdSkh3fG` |
| Vask | Coloc blasé en peignoir, paupières lourdes, une phrase qui tue | Léon `5hs4q0PzlPQREPpq7uQ9` |

Formule (30–35 s) : Gary dévoile la machine → Vask pose une question à plat → un autre monde absurde lié au problème (nouvelle « dimension » avec son étiquette de terminal et sa palette) → la facture ou l'échec → un silence → Vask sort BudgetLoyer. Ton sec, pauses gênées, une blague par plan, jamais de leçon.

Idées : la machine à caution (Gary clone la caution… le propriétaire aussi) ; le rétrécisseur (rétrécir l'appart pour payer moins au m²) ; le voyage dans le temps (louer au prix de 1995… avec le salaire de 1995) ; le robot négociateur (il finit par augmenter son propre loyer).

## Série 2 · La Coloc
**Changement de style (décision du propriétaire, 3 déc. 2026, après l'ép. 1 : style années 80 jugé « trop simple / plat »).** Depuis l'ép. 2, La Coloc se fait dans le style Lemo-Opuscar `hd-2d` : l'appartement en petit diorama 3D éclairé (lampes, guirlandes et néons de la ville qui projettent de vraies ombres, brouillard léger, flou tilt-shift), Inès, Bastien et Momo en sprites pixel originaux qui gardent leur caractère, leurs couleurs repères (Inès rousse en rose, Bastien à lunettes avec carnet, Momo au bonnet turquoise et sweat orange) et leurs voix. L'ép. 2 construit le nouveau modèle (`series/coloc/ep02/`) ; ne plus repartir de `series/coloc/ep01/` (gardé comme archive). Repli si le rendu HD-2D échoue ou ne tient pas dans la session : version enrichie du style années 80 (visages redessinés, ombres et lumières, profondeur, décors détaillés, mouvements de caméra), jamais la version plate de l'ép. 1, et le noter au journal.
Trois colocs au rapport à l'argent opposé ; chaque épisode se résout quand quelqu'un ouvre enfin BudgetLoyer (mode Foyer : frais communs partagés). Le but : que le public tague son coloc.

| Personnage | Caractère | Voix ElevenLabs (voice_id) |
|---|---|---|
| Inès | Dépensière joyeuse, « c'est qu'une fois » | Philippine `Yx2a8qp2EqI9c5i8MzBo` |
| Bastien | Radin méthodique, divise tout au centime | David (ivoirien) `qGwq3bbZd3aOEpsBcuc6` |
| Momo | Procrastinateur, « je verrai demain », toujours sur le canapé | Félix (québécois) `RBhYSNMNu6b2CGZ9Fn1M` |

Décor fixe : le salon de la coloc, le soir, lumières de la ville. Formule (30–40 s) : situation qu'on reconnaît → chacun réagit selon son caractère → ça dégénère → un chiffre tombe → BudgetLoyer remet tout le monde d'accord → dernière réplique de Momo. Sitcom bienveillante : personne n'est le méchant. Expressions régionales légères permises (une par réplique au plus, jamais une caricature).

Idées : la facture d'électricité (Bastien veut payer au prorata des prises) ; le 30 du mois (12 € pour 9 jours) ; le loyer augmente (Momo l'apprend avec trois mois de retard) ; qui a mangé le fromage à 7 € ; le nouveau coloc (payer selon la taille des chambres).

## Série 3 · Les conseils de Mamie Jo
Une mamie trash et vacharde explique une astuce budget par épisode, en 3 étapes numérotées, comme un film pédagogique des années 50.

**Nouveau caractère (décision du propriétaire, 14 déc. 2026, à appliquer dès le prochain épisode).** Mamie Jo devient franchement trash : elle juge sans pitié les dépenses de la jeune génération, avec une mauvaise foi totale, des piques méchantes et des comparaisons absurdes avec « son temps ». Le propriétaire accepte que ce soit déplacé ou limite : on assume le politiquement incorrect, les vannes qui piquent et le ton cash (« t'es pas fauché, t'es juste bête avec tes sous »), sans gros mots appuyés. Léo est sa victime préférée : elle le démonte, puis lui donne quand même la vraie astuce, juste et vérifiée.
- Ressort comique : les préjugés de génération (« les jeunes d'aujourd'hui », Uber Eats, café à 6 €, abonnements empilés, paiement en 4 fois, « je mérite ce petit plaisir », trottinette, avocat-toast, influenceurs, burn-out du lundi…), la nostalgie de mauvaise foi (« de mon temps on avait pas de découvert, on avait faim ») et son propre âge (elle se moque aussi d'elle-même).
- Ligne à ne pas franchir, même pour rire : aucun cliché sur l'origine, la religion, la couleur de peau, le genre, l'orientation, le handicap ou le physique d'un groupe ; pas de moquerie des gens réellement pauvres ou en difficulté (elle se moque des choix de dépense, pas de la précarité) ; pas d'insulte ni de vulgarité lourde. Ces vidéos seraient signalées, freinées par les plateformes et porteraient l'image de BudgetLoyer.
- L'astuce, les chiffres et les sources ne changent pas : seul le ton devient trash, le fond reste exact.

| Personnage | Caractère | Voix ElevenLabs (voice_id) |
|---|---|---|
| Mamie Jo | Trash, vacharde, de mauvaise foi, « de mon temps… » ; juge sans pitié les dépenses des jeunes puis donne la vraie astuce (depuis le 14 déc. 2026, voir ci-dessus) | Grandma Clo `EMuO6fFLrXKOryHzij6K` (même voix que la Mamie déjà connue du compte) |
| Léo (depuis l'ép. 5, test 74) | Petit-fils, sweat vert sauge ; avoue une dépense absurde ou pose la question de l'épisode, se fait démonter par Mamie Jo, puis repart avec l'astuce | Julien `papd083UqIoSWdSkh3fG` |

Formule (35–45 s) : phrase choc → 3 étapes numérotées (médaillons, flèches courbes, une image chacune) → le chiffre à retenir → « et pour le calcul, y a BudgetLoyer ». Le corps de Mamie Jo reste fixe, seuls mains, yeux et bouche bougent. **Chaque chiffre ou règle est vérifié dans une source lue pendant la session** (PLAYBOOK, section Actualité) ; en cas de doute, l'astuce change.

Idées : la règle du tiers ; les 3 enveloppes (besoins, envies, épargne) ; vérifier ses APL avant de signer ; l'état des lieux en photos pour récupérer sa caution ; la chasse aux abonnements fantômes.
