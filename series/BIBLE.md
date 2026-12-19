# Bible des séries BudgetLoyer (décision du propriétaire, 2 déc. 2026)

Depuis le 3 décembre 2026, **les 2 vidéos du jour sont des épisodes de séries**. Il y a 4 séries depuis le 14 déc. 2026 (décision du propriétaire) : 3 séries de divertissement et 1 série 100 % BudgetLoyer. Version partagée et commentable : https://claude.ai/artifact/9shVdJWtzVs59DZJb1H9wq

| Série | Style (bibliothèque Lemo-Opuscar) | Rôle | Personnages |
|---|---|---|---|
| Le Téléporteur à loyer | `scifi-toon` (Sci-Fi Sitcom Toon) | Faire rire | Gary, Vask |
| La Coloc | `hd-2d` (diorama éclairé, depuis l'ép. 2 ; ép. 1 en `cel-anime-80s`) | Être partagée (« c'est nous ») | Inès, Bastien, Momo |
| Les conseils de Mamie Jo | `midcentury-toon` (cartoon années 50, film pédagogique) | Être enregistrée (astuce utile) | Mamie Jo |
| BudgetLoyer en 30 s | Remotion `bl2` (DA cartoon premium 2.5D de la marque) | Faire découvrir l'appli | P1 + narrateur |

Format commun : vertical 1080x1920, 24 fps (fréquence des styles), 30 à 45 s, voix ElevenLabs (`eleven_v4`), sous-titres incrustés, musique et bruitages créés en code. Dans les 3 séries de divertissement, BudgetLoyer.com arrive comme la chute de l'épisode, jamais comme le sujet ; dans « BudgetLoyer en 30 s », l'appli EST le sujet.

## Comptes TikTok par série (décision du propriétaire, 14 déc. 2026)
Chaque série a ou aura son propre compte TikTok. État au 14 déc. 2026 :
- **Mamie Jo** : compte @MamieJoTeConseille, marque Metricool « Mamie Jo » (blogId **8884300**), connecté. Rattrapage programmé : versions sans marque des ép. 1 à 8 (`videos/tiktok-mamiejo/`), 2 par jour du 15 au 18 déc. 2026. À partir de l'ép. 9, la version TikTok de Mamie Jo part sur ce compte et **plus sur l'ancien compte @budgetloyer**.
- **La Coloc** : compte @coloc.de.choc29, marque Metricool « Coloc de choc » (blogId **8918405**), connecté le 15 déc. 2026. Versions sans marque des ép. 1 à 8 (`videos/tiktok-coloc/`) publiées le 15 déc. 2026 de 11:13 à 12:58, toutes les 15 min. À partir de l'ép. 9, la version TikTok de La Coloc part sur ce compte et plus sur @budgetloyer. Version sans marque : `python3 outils/tiktok_sans_marque_coloc.py series/coloc/epNN <vidéo finale avec marque> videos/tiktok-coloc/coloc_epNN_tiktok.mp4` (retire le plan qui contient la carte BudgetLoyer `T.app` et la carte de fin `T.end`). Règle de fabrication : BudgetLoyer (carte + réplique) tient dans UN seul plan, et les répliques suivantes restent compréhensibles sans ce plan.
- **BudgetLoyer en 30 s** : TikTok @budgetloyer (marque Metricool BudgetLoyer, blogId 7967267), comme Instagram et YouTube. C'est le compte de la marque.
- **Téléporteur** : compte @vaskgary, marque Metricool « Vask & Gary » (blogId **8985845**), connecté le 17 déc. 2026. Versions sans marque des ép. 1 à 10 (`videos/tiktok-teleporteur/`) programmées le 17 déc. 2026 de 09:02 à 11:17, toutes les 15 min ; le post TikTok avec marque de l'ép. 10 sur @budgetloyer (17 déc. 18:37) a été passé en brouillon. À partir de l'ép. 11, la version TikTok du Téléporteur part sur ce compte et plus sur @budgetloyer. Version sans marque : `python3 outils/tiktok_sans_marque_teleporteur.py series/teleporteur/epNN <vidéo finale avec marque> videos/tiktok-teleporteur/teleporteur_epNN_tiktok.mp4` (l'épisode s'arrête au début de l'avant-dernier plan, donc sur la chute de Gary : la réplique BudgetLoyer de Vask, le téléphone et la carte de fin disparaissent). Règle de fabrication : la réplique BudgetLoyer de Vask et le téléphone restent dans l'avant-dernier plan, et la chute de Gary juste avant doit pouvoir finir l'épisode.
Version sans marque de Mamie Jo : `python3 outils/tiktok_sans_marque.py series/mamie-jo/epNN <vidéo finale avec marque> videos/tiktok-mamiejo/mamiejo_epNN_tiktok.mp4` (retire la scène `brand` et la pastille de fin ; garder les noms de scènes `brand` et `end` et la pastille `if (b > 0) {` dans les nouveaux épisodes pour que l'outil fonctionne). Ces comptes sont des **comptes personnels de pur divertissement**, pas des comptes de marque :
- **Version TikTok sans marque** : pour ces comptes, chaque épisode est rendu dans une version sans scène BudgetLoyer, sans écran ni appli BudgetLoyer, sans réplique qui cite BudgetLoyer ou BudgetLoyer.com, et sans carte de fin de marque. L'épisode se termine sur sa chute ou sa question finale. L'astuce de Mamie Jo reste complète, simplement sans l'appli. Les anciens épisodes republiés sur ces comptes sont re-rendus depuis leur source archivée dans `series/` en version sans marque, jamais publiés tels quels.
- **Descriptions TikTok** : pas de lien, pas de « lien en bio », pas de nom de marque, pas de hashtag de marque ; seulement la série, l'épisode, la blague et la question.
- Instagram, YouTube et l'ancien compte TikTok @budgetloyer gardent la version avec BudgetLoyer.
- Le renvoi vers le site sera traité plus tard, sur décision du propriétaire uniquement.
- **Suppression des anciennes publications (autorisation du propriétaire, 14 déc. 2026).** Une vidéo de Mamie Jo, de La Coloc ou du Téléporteur publiée sur le TikTok @budgetloyer peut être supprimée de @budgetloyer UNIQUEMENT une fois que le même épisode est réellement publié (et plus seulement programmé) sur le compte TikTok de sa série. Rien d'autre ne se supprime (ni Instagram, ni YouTube, ni la série BudgetLoyer en 30 s, ni aucun fichier). Metricool ne peut pas supprimer une vidéo TikTok déjà publiée : la tâche quotidienne liste dans son compte rendu les épisodes devenus supprimables sur @budgetloyer (série, épisode, date de publication d'origine), et la suppression se fait dans l'appli TikTok, par le propriétaire ou par Claude dans son navigateur s'il le demande. Tenir la liste à jour dans `series/suppressions_tiktok.md` (à supprimer / supprimé).

## Crossovers en commentaires (décision du propriétaire, 15 déc. 2026)
Chaque soir, la tâche quotidienne propose dans son compte rendu 1 ou 2 commentaires « crossover » à poster À LA MAIN par le propriétaire, quand il veut (jamais automatiquement, jamais par navigateur ni par API) : un personnage d'une série commente, depuis le compte TikTok de sa série, une vidéo récente (déjà en ligne) d'une AUTRE série. Exemple : Mamie Jo tacle Momo sous un épisode de La Coloc, Bastien corrige un calcul de Mamie Jo.
- Toujours dans la voix et le caractère du personnage (Mamie Jo trash, tacles de La Coloc avec leurs règles), assumé comme un personnage, jamais déguisé en spectateur ni en faux avis.
- Occasionnel : 1 ou 2 propositions par jour au maximum, seulement pour les vidéos qui s'y prêtent vraiment ; jamais de commentaire de @budgetloyer ni d'éloge de BudgetLoyer.
- Format dans le compte rendu : compte qui commente → vidéo visée (série, épisode, compte) → texte du commentaire (moins de 150 caractères).
- Écriture (consigne du propriétaire, 15 déc. 2026) : aucun émoji et aucune ponctuation dans le texte du commentaire (ni point, ni virgule, ni point d'interrogation ou d'exclamation, ni points de suspension, ni guillemets), comme un vrai commentaire tapé vite ; les apostrophes des mots (j'ai, c'est) restent.

## Rotation
Ordre fixe depuis le 14 déc. 2026 : Téléporteur → Coloc → Mamie Jo → BudgetLoyer en 30 s → Téléporteur → … La vidéo 1 du jour est la série qui suit le dernier épisode publié dans `series/episodes.md`, la vidéo 2 celle d'après. Les 4 séries reviennent donc tous les 2 jours. Heures : voir la tâche planifiée (heures tirées au hasard, variables d'un jour à l'autre).

## Série 1 · Le Téléporteur à loyer
Gary invente une machine absurde pour échapper à un problème d'argent ; Vask, blasé, le ramène à BudgetLoyer. Épisode 1 : `series/teleporteur/ep01/` (code complet, voix, mixage) = **modèle de toutes les suites** (mêmes personnages, appartement, portail, sous-titres, musique).

| Personnage | Caractère | Voix ElevenLabs (voice_id) |
|---|---|---|
| Gary | Inventeur survolté, casque rouge, toujours une idée de trop | Julien `papd083UqIoSWdSkh3fG` |
| Vask | Coloc blasé en peignoir, paupières lourdes, une phrase qui tue | Léon `5hs4q0PzlPQREPpq7uQ9` |

Formule (30–35 s) : Gary dévoile la machine → Vask pose une question à plat → un autre monde absurde lié au problème (nouvelle « dimension » avec son étiquette de terminal et sa palette) → la facture ou l'échec → un silence → Vask sort BudgetLoyer. Ton sec, pauses gênées, une blague par plan, jamais de leçon.
**Réplique BudgetLoyer de Vask à l'indicatif présent (décision du propriétaire, 14 déc. 2026).** Quand Vask propose l'alternative BudgetLoyer, il l'affirme au présent de l'indicatif, comme une évidence : « Ou alors… on se fixe un repère Réveillon. Sur BudgetLoyer.com. », « Ou alors… on regarde ce qu'il nous reste ce mois. » Plus jamais la tournure hypothétique à l'imparfait ou au conditionnel (« on faisait », « on regardait », « on se fixait », « on pourrait »), ni le subjonctif.

Idées : la machine à caution (Gary clone la caution… le propriétaire aussi) ; le rétrécisseur (rétrécir l'appart pour payer moins au m²) ; le voyage dans le temps (louer au prix de 1995… avec le salaire de 1995) ; le robot négociateur (il finit par augmenter son propre loyer).

## Série 2 · La Coloc
**Changement de style (décision du propriétaire, 3 déc. 2026, après l'ép. 1 : style années 80 jugé « trop simple / plat »).** Depuis l'ép. 2, La Coloc se fait dans le style Lemo-Opuscar `hd-2d` : l'appartement en petit diorama 3D éclairé (lampes, guirlandes et néons de la ville qui projettent de vraies ombres, brouillard léger, flou tilt-shift), Inès, Bastien et Momo en sprites pixel originaux qui gardent leur caractère, leurs couleurs repères (Inès rousse en rose, Bastien à lunettes avec carnet, Momo au bonnet turquoise et sweat orange) et leurs voix. L'ép. 2 construit le nouveau modèle (`series/coloc/ep02/`) ; ne plus repartir de `series/coloc/ep01/` (gardé comme archive). Repli si le rendu HD-2D échoue ou ne tient pas dans la session : version enrichie du style années 80 (visages redessinés, ombres et lumières, profondeur, décors détaillés, mouvements de caméra), jamais la version plate de l'ép. 1, et le noter au journal.
Trois colocs au rapport à l'argent opposé ; chaque épisode se résout quand quelqu'un ouvre enfin BudgetLoyer (mode Foyer : frais communs partagés). Le but : que le public tague son coloc.

| Personnage | Caractère | Voix ElevenLabs (voice_id) |
|---|---|---|
| Inès | Dépensière joyeuse, « c'est qu'une fois » | Philippine `Yx2a8qp2EqI9c5i8MzBo` |
| Bastien | Radin méthodique, divise tout au centime | David (ivoirien) `qGwq3bbZd3aOEpsBcuc6` |
| Momo | Procrastinateur, « je verrai demain », toujours sur le canapé | Félix (québécois) `RBhYSNMNu6b2CGZ9Fn1M` |
| Hugo (figurant muet, depuis l'ép. 11, 20 déc. 2026) | Le mec d'Inès, blond en bleu, squatte et fait la vaisselle ; ne parle jamais | aucune voix |

Décor fixe : le salon de la coloc, le soir, lumières de la ville. Formule (30–40 s) : situation qu'on reconnaît → chacun réagit selon son caractère → ça dégénère → un chiffre tombe → BudgetLoyer remet tout le monde d'accord → dernière réplique de Momo. Sitcom entre potes : personne n'est le méchant, mais ça se tacle.
**Tacles et préjugés (décision du propriétaire, 14 déc. 2026).** Les colocs se chambrent beaucoup plus, sans hésiter à jouer sur les clichés d'origine et de genre, comme des potes qui se connaissent par cœur : Bastien (accent ivoirien) et Momo (accent québécois) se renvoient les clichés de leur pays d'origine ou des Français (« les Français râlent », « au Québec il fait -40 et vous sortez en t-shirt », la famille qui appelle tous les jours, la bouffe, le retard, le froid…), et les clichés de genre fusent dans les deux sens (« les mecs voient pas la vaisselle », « les filles ont 14 crèmes dans la salle de bain »). Une à trois vannes de ce type par épisode, puis l'histoire d'argent reprend.
Règles pour que ça reste drôle et publiable : les vannes sont réciproques (chacun tacle et se fait tacler, Inès comprise) et chacun se moque aussi de lui-même ; on se moque d'habitudes et de clichés culturels, jamais de la couleur de peau, de la religion, de l'intelligence ou de la valeur d'un groupe ; pas d'insulte, pas de mot raciste ou sexiste, pas de cliché lié à la pauvreté ou à la délinquance ; la scène finit toujours entre potes. Les accents restent ceux des voix, sans imitation forcée.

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

## Série 4 · BudgetLoyer en 30 s (décision du propriétaire, 14 déc. 2026)
Série 100 % BudgetLoyer, publiée sur Instagram, YouTube et le TikTok @budgetloyer (marque Metricool BudgetLoyer, blogId 7967267). Une fonctionnalité réelle par épisode, montrée dans une situation qu'on reconnaît. Seules les fonctionnalités de la section « Fonctionnalités citables » du PLAYBOOK, sans exagération (pas de « synchronisation bancaire », d'« automatique », de « temps réel », ni d'économies chiffrées promises).
- Style : Remotion `bl2` (DA « cartoon premium 2.5D » de la marque, voir PLAYBOOK, Direction artistique), avec P1 dans le rôle de l'utilisateur et l'interface BudgetLoyer reconstruite en motion design (palette et logo de la marque ; pas de fausse capture d'écran présentée comme réelle). Voix : `narrateur` de `voix.py` (ElevenLabs `Pu9MMuPx0BqjFaVxHf8W`), P1 peut parler (Julien).
- Formule (25–35 s) : le problème en une image dès l'image 1 (« Ta paie tombe le 28 et t'es à sec le 15 ? ») → la fonctionnalité en 3 gestes à l'écran → le résultat concret → appel à l'action court (« Essai gratuit 7 jours, lien en bio »). Ici l'appel à l'action est à chaque épisode. Prix : revérifier sur budgetloyer.com/pricing avant de citer un tarif.
- Titre à l'écran : « BudgetLoyer en 30 s · ép. N ». Le premier épisode construit le modèle et l'archive dans `series/budgetloyer/ep01/`.
- Idées : « Il te reste ce mois » ; le repère quotidien jusqu'à la paie ; les repères par catégorie ; l'alerte avant le découvert ; le mode Foyer avec la coloc ou le couple ; l'objectif d'épargne ; la saisie d'une dépense en 5 secondes ; le bilan mensuel.
