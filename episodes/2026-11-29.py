"""Épisodes du 29 novembre 2026 (Remotion, DA « cartoon premium 2.5D » src/bl2/, voix off ElevenLabs par le connecteur).

Scènes : remotion/src/episodes/2026-11-29.tsx. Rendu : outils/rendu_remotion.py (voir remotion/README.md).
Nouveaux éléments : personnages-objets `Casque` (musique), `Haltere` (salle de sport), `Nuage` (stockage photos),
`Fantome` (l'essai gratuit oublié) et `Lettre` (lettre au Père Noël qui parle) dans src/bl/persos.tsx ;
décor 2.5D `ConseilFond` (plateau télé de vote, urne, pupitres) et élément `Pupitre` (nom + prix, tampon « RAYÉ »)
dans src/bl2/decors2.tsx.

Vidéo A (10:00) : « Abonnements · Le conseil du 1er décembre » (format inédit : conseil d'élimination façon jeu télé
générique ; 5 abonnements plaident leur cause, vote 3-2-1, un 6e caché « l'essai gratuit oublié » saute d'office,
le public choisit le 2e). Aucun fait chiffré : abonnements génériques sans marque, montants d'exemple (indiqué à l'écran).
Temps fort : mardi 1er décembre 2026 (début du mois, prélèvements), vérifié au calendrier ci-dessous.

Vidéo B (18:00) : « La lettre au Père Noël de ton neveu · Devine le total » (liste qui se remplit + pari, P1 parrain,
la lettre parle, twist « P.S. : c'est pour moi et pour mon petit frère »). Montants d'exemple (indiqué à l'écran).
Fait sourcé : budget cadeaux moyen prévu pour Noël 2026 = 340 € (297 € l'an dernier) ; 10e enquête Cofidis réalisée
par CSA Research, publiée le 4 nov. 2026, lue le 28 nov. 2026 sur toutsurmesfinances.com
(https://www.toutsurmesfinances.com/actualites/?p=2810, « Budget de Noël 2026 : 90 euros de plus, mais deux cadeaux
de moins sous le sapin »). Budget total 581 €, 7 cadeaux en moyenne contre 9 en 2025 (non utilisés à l'écran).
"""
import datetime as dt
import os
import sys

import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
sys.path.insert(0, ROOT)
from bl import *  # noqa: E402,F403  (règle du PLAYBOOK : chaque épisode importe bl.py)
from musique import Track  # noqa: E402
from voix import dire  # noqa: E402

# ---- contrôles -------------------------------------------------------------------------------------------------
assert dt.date(2026, 12, 1).weekday() == 1  # mardi 1er décembre
ABOS = {"Séries": 14, "Musique": 11, "Salle de sport": 30, "Jeu en ligne": 9, "Photos en ligne": 3, "Essai oublié": 8}
assert sum(ABOS.values()) == 75 and sum(ABOS.values()) * 12 == 900

LETTRE = [("Un dinosaure qui rugit", 25), ("Une trottinette lumineuse", 60), ("Briques, 1 000 pièces", 90)]
TOTAL1 = sum(v for _, v in LETTRE)
assert TOTAL1 == 175 and TOTAL1 * 2 == 350
BUDGET_CADEAUX_2026 = 340  # Cofidis / CSA Research, 4 nov. 2026
assert TOTAL1 * 2 > BUDGET_CADEAUX_2026


# ---- voix off : (personnage, texte dit, texte affiché si différent) ---------------------------------------------
def build(script, fin_min=4.2):
    PRE, GAP, POST = 0.2, 0.12, 0.3
    scenes, lines, wavs, t = [], [], [], 0.0
    for name, ls in script:
        d = PRE
        for who, say, show in ls:
            wav, ln = dire(who, say)
            lines.append({"t": round(t + d, 3), "d": round(ln, 3), "who": who, "text": show or say})
            wavs.append((wav, t + d))
            d += ln + GAP
        d += POST - GAP
        if name == "fin":
            d = max(d, fin_min)
        scenes.append((name, round(d, 2)))
        t += round(d, 2)
    return scenes, lines, wavs


A_SCRIPT = [
    ("hook", [("decouvert", "Mardi, c'est le premier décembre. Tous tes abonnements repassent à la caisse.",
               "Mardi, c'est le 1er décembre. Tous tes abonnements repassent à la caisse."),
              ("decouvert", "Deux vont sauter. Lesquels ?", None)]),
    ("series", [("frere", "J'ai trois séries que tu n'as jamais finies. Tu ne peux pas me quitter maintenant !", None)]),
    ("musique", [("tata", "Té ! Sans moi, ton trajet du matin, c'est le silence total !", None)]),
    ("sport", [("tonton", "C'est correct, tu ne viens plus… mais tu reviens en janvier, promis !", None)]),
    ("jeu", [("cousin", "On dit quoi ? Tu joues tous les soirs. Moi, je reste !", None)]),
    ("cloud", [("objet", "J'ai vingt mille photos de ton chat. Tu veux vraiment les perdre ?",
                "J'ai 20 000 photos de ton chat. Tu veux vraiment les perdre ?")]),
    ("vote", [("decouvert", "Le conseil va voter… trois, deux, un…", None)]),
    ("twist", [("mamie", "Coucou… Moi, c'est l'essai gratuit de l'été. Personne ne m'a résilié.", None),
               ("decouvert", "Lui, il saute d'office. Au total, ça faisait soixante-quinze euros par mois.",
                "Lui, il saute d'office. Au total : 75\u00a0€ par mois.")]),
    ("fin", [("decouvert", "Il en reste un à rayer. Lequel ? Réponds avec son nom !", None)]),
]

B_SCRIPT = [
    ("hook", [("decouvert", "Ton neveu t'a confié sa lettre au Père Noël. Et tu es le parrain.", None),
              ("p1", "Trop mignon ! Une lettre, ça ne coûte rien.", None),
              ("decouvert", "Devine le total.", None)]),
    ("l1", [("objet", "Un : un dinosaure qui rugit pour de vrai !", None),
            ("decouvert", "Vingt-cinq euros.", "25\u00a0€.")]),
    ("l2", [("objet", "Deux : une trottinette avec des lumières !", None),
            ("decouvert", "Soixante euros.", "60\u00a0€.")]),
    ("l3", [("objet", "Trois : une boîte de briques de mille pièces !", "Trois : une boîte de briques de 1\u00a0000 pièces !"),
            ("decouvert", "Quatre-vingt-dix euros.", "90\u00a0€.")]),
    ("l4", [("objet", "Quatre : un chien. Un vrai.", None),
            ("p1", "Le Père Noël a perdu cette ligne.", None)]),
    ("ps", [("objet", "P.S. : c'est pour moi et pour mon petit frère !", None),
            ("decouvert", "Cent soixante-quinze euros… fois deux. Trois cent cinquante euros.",
             "175\u00a0€… ×\u00a02. 350\u00a0€.")]),
    ("bilan", [("decouvert", "Plus que le budget cadeaux moyen prévu cette année : trois cent quarante euros, pour tous les cadeaux.",
                "Plus que le budget cadeaux moyen prévu cette année : 340\u00a0€, pour tous les cadeaux.")]),
    ("fin", [("p1", "Bon. Le chien, c'est toujours non.", None),
             ("decouvert", "Et toi, tu avais deviné combien ? Réponds en euros !", None)]),
]

# Balises de jeu (anglais) envoyées à ElevenLabs avant le texte ; le fichier reste rangé sous le texte dit.
TAGS = {"decouvert": "[sly, playful TV host]", "frere": "[dramatic, pleading]", "tata": "[outraged, warm]",
        "tonton": "[reassuring, sheepish]", "cousin": "[cheerful, confident]", "objet": "[sweet, excited child]",
        "mamie": "[whispering, ghostly, amused]", "p1": "[amused]"}

A, A_LINES, A_WAVS = build(A_SCRIPT) if __name__ != "__main__" else ([], [], [])
A_PROPS = {"lines": A_LINES}
B, B_LINES, B_WAVS = build(B_SCRIPT, fin_min=5.4) if __name__ != "__main__" else ([], [], [])
B_PROPS = {"lines": B_LINES}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="swing", key="Eb", bpm=139, seed=1679, music=music, cuts=cuts, theme="roi_montagne", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[6], end_at=cuts[8] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for i in range(1, 6):  # chaque pupitre qui s'allume
        m.pop(cuts[i] + 0.1, 0.12)
    for k in range(3):  # décompte
        ln = A_LINES[7]
        m.tick(ln["t"] + ln["d"] * (0.45 + k * 0.18), 0.1)
    m.reveal(cuts[7] + 0.3, good=False)  # le fantôme apparaît
    m.reveal(A_LINES[9]["t"] + 0.2, good=True)  # rayé d'office
    m.jingle(cuts[8] + max(0.15, A[8][1] - 2.0))
    m.end(path)


def music_b(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in B]))
    m = Track(total, style="lofi", key="Bb", bpm=85, seed=2880, music=music, cuts=cuts, theme="frere_jacques", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[5], end_at=cuts[7] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in B_WAVS:
        m.voice(wav, at)
    for li in (4, 6, 8):  # chaque prix qui tombe
        m.pop(B_LINES[li]["t"] + 0.05, 0.12)
    m.reveal(B_LINES[11]["t"] + 0.2, good=False)  # × 2
    m.fill(cuts[6] - 0.8, 0.6)
    m.jingle(cuts[7] + max(0.15, B[7][1] - 2.0))
    m.end(path)


if __name__ == "__main__":
    import voix
    for nm, sc in (("A", A_SCRIPT), ("B", B_SCRIPT)):
        n = sum(len(say) for _, ls in sc for _, say, _ in ls)
        print(nm, n, "caractères")
        for _, ls in sc:
            for who, say, _ in ls:
                p = voix.chemin_eleven(who, say)
                print(("OK " if os.path.exists(p) else "-- ") + who, voix.PERSOS[who]["eleven"], p, "|", TAGS[who], say)
