"""Épisode du 27 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 7 » (série 4, 100 % marque).

Modèle : episodes/2026-12-25.py (ép. 6). Quatrième épisode de l'arc « Monsieur Découvert présente l'appli » (ép. 4 : 10,9 s
vues sur Instagram, meilleure durée vue de la série). Le 27 décembre, « le jour où personne n'ose regarder son compte » :
Découvert compte s'installer jusqu'en janvier ; P1 regarde son mois et télécharge le bilan de décembre.
Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : vue d'ensemble du mois (revenus, dépenses,
« Il te reste ce mois »), recherche / filtrage des dépenses, bilan mensuel téléchargeable.
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 26 déc. (refus de l'outil).

Montants d'exemple (indiqué à l'écran) : revenus 1 650 €, dépenses 1 492 €, il te reste 158 € (1 650 - 1 492) ;
filtre « Cadeaux » : 120 + 95 + 85 + 40 = 340 €.
Fait sourcé (à l'écran, petit, et dit par Découvert) : au 1er janvier 2027, la lettre verte 20 g passe de 1,52 € à
1,67 € (moneyvox.fr, 22 déc. 2026 ; ymanci.fr, 22-23 déc. 2026 ; lus le 26 déc.).
Voix : crédits ElevenLabs épuisés jusqu'au 27 déc. vers 13:48 (27 caractères restants le 26 au soir) : Kokoro
(voix.py), comme aux ép. 5 et 6 (même voix de Monsieur Découvert sur l'arc). Découvert = `decouvert`, P1 = `p1`.
Scènes : remotion/src/episodes/2026-12-27.tsx. Rendu : outils/rendu_remotion.py.
"""
import datetime as _dt
import os
import sys

import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
sys.path.insert(0, ROOT)
from bl import *  # noqa: E402,F403  (règle du PLAYBOOK : chaque épisode importe bl.py)
from musique import Track  # noqa: E402
from voix import dire, enveloppe  # noqa: E402

assert _dt.date(2026, 12, 27).weekday() == 6
assert 1650 - 1492 == 158 and 120 + 95 + 85 + 40 == 340


def build(script, fin_min=4.2):
    PRE, GAP, POST = 0.12, 0.1, 0.22
    scenes, lines, wavs, t = [], [], [], 0.0
    for name, ls in script:
        d = PRE
        for who, say, show in ls:
            wav, ln = dire(who, say)
            lines.append({"t": round(t + d, 3), "d": round(ln, 3), "who": who, "text": show or say})
            wavs.append((wav, t + d))
            d += ln + GAP
        d += POST - GAP
        if name == "resultat":   # la porte se referme
            d += 0.75
        if name == "fin":
            d = max(d, fin_min)
        scenes.append((name, round(d, 2)))
        t += round(d, 2)
    return scenes, lines, wavs


A_SCRIPT = [
    ("hook", [("decouvert", "Le vingt-sept décembre. Le jour où personne n'ose regarder son compte. Moi, j'adore.",
               "Le 27 décembre. Le jour où personne n'ose regarder son compte. Moi, j'adore.")]),
    ("invite", [("p1", "Je regarderai en janvier.", None),
                ("decouvert", "En janvier, le timbre passe à un euro soixante-sept. Je reste.",
                 "En janvier, le timbre passe à 1,67 €. Je reste.")]),
    ("geste1", [("decouvert", "Sauf si… un : tu ouvres ton mois. Revenus, dépenses, et ce qu'il te reste.",
                 "Sauf si… 1 : tu ouvres ton mois. Revenus, dépenses, et ce qu'il te reste.")]),
    ("geste2", [("decouvert", "Deux : tu filtres « Cadeaux ». Tout est là. Quelle horreur !",
                 "2 : tu filtres « Cadeaux ». Tout est là. Quelle horreur !")]),
    ("geste3", [("decouvert", "Trois : tu télécharges ton bilan de décembre. Bon… je remballe.",
                 "3 : tu télécharges ton bilan de décembre. Bon… je remballe.")]),
    ("resultat", [("p1", "Décembre, regardé en face. Même pas peur.", None),
                  ("decouvert", "Même pas un petit découvert de fin d'année ?", None)]),
    ("fin", [("decouvert", "Et toi, ton bilan de décembre… tu l'ouvres, ou tu fuis ?", None)]),
]

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="jeu_tele", key="D", bpm=109, seed=5648, theme="marche_turque", music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[2], break_at=cuts[5], end_at=cuts[6] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    m.pop(0.14, 0.2)
    m.pop(0.36, 0.2)
    m.reveal(A_LINES[3]["t"] + A_LINES[3]["d"] * 0.5, good=True)
    m.reveal(A_LINES[5]["t"] + A_LINES[5]["d"] * 0.5, good=True)
    m.reveal(A_LINES[6]["t"] + 0.2, good=True)
    m.pop(cuts[6] - 0.62, 0.3)   # la porte se referme, doucement
    m.jingle(cuts[6] + max(0.15, A[6][1] - 2.0))
    m.end(path)
