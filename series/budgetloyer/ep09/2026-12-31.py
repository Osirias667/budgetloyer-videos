"""Épisode du 31 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 9 » (série 4, 100 % marque).

Modèle : episodes/2026-12-29.py (ép. 8). Sixième épisode de l'arc « Monsieur Découvert présente l'appli ».
La veille du 1er janvier, Découvert annonce la hausse du gaz et compte « s'installer chez toi pour toute l'année » ;
P1 ouvre son mois de janvier, monte son repère Énergie et garde l'alerte avant dépassement.
Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : vue d'ensemble du mois (« Il te reste ce mois ») ;
repères de budget par catégorie ; alertes avant un dépassement de budget.
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 30 déc. (refus de l'outil).

Faits (lus le 30 déc. 2026) : prix repère du gaz 206,26 → 214,37 €/MWh TTC au 1er janvier 2027, soit +3,9 %, environ
12 € TTC de plus en moyenne sur la facture (offres indexées ; les offres à prix fixe ne bougent pas) :
moneyvox.fr/votre-argent/actualites/111724 (22 déc. 2026) ; ymanci.fr « Budget des Français : ce qui change en janvier
2027 » (22 déc., mis à jour le 23 déc. : « La CRE estime un surcoût moyen de 12 € sur la facture de janvier pour les
offres indexées ») ; francetransactions.com (22 déc. 2026).
Montants d'exemple (indiqué à l'écran) : revenus 1 650 €, dépenses prévues 1 238 €, il te reste 412 € (1 650 - 1 238) ;
repère Énergie 60 € → 72 € (+12 €, la hausse moyenne estimée).
Voix : ElevenLabs par le connecteur (flow VS8edi0wamwidJmixSXv, eleven_v4, 1 prise par réplique) : Découvert =
Pu9MMuPx0BqjFaVxHf8W, P1 = Julien papd083UqIoSWdSkh3fG ; mp3 rangés à voix.chemin_eleven(perso, texte).
Scènes : remotion/src/episodes/2026-12-31.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2026, 12, 31).weekday() == 3 and _dt.date(2027, 1, 1).weekday() == 4
assert 1650 - 1238 == 412 and 60 + 12 == 72 and round((214.37 / 206.26 - 1) * 100, 1) == 3.9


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
    ("hook", [("decouvert", "Bonne année ! Au premier janvier, le gaz augmente de trois virgule neuf pour cent. Et moi… je m'installe chez toi.",
               "Bonne année ! Au 1er janvier, le gaz augmente de 3,9 %. Et moi… je m'installe chez toi.")]),
    ("invite", [("p1", "Douze euros de plus ? Bof… je verrai en février.", "12 € de plus ? Bof… je verrai en février."),
                ("decouvert", "Parfait. J'ai pris la chambre d'amis. Jusqu'en décembre.", None)]),
    ("geste1", [("decouvert", "Sauf si… un : tu ouvres ton mois de janvier. Ce qu'il te reste, en un coup d'œil.",
                 "Sauf si… 1 : tu ouvres ton mois de janvier. Ce qu'il te reste, en un coup d'œil.")]),
    ("geste2", [("decouvert", "Deux : tu montes ton repère Énergie de douze euros. Aïe.",
                 "2 : tu montes ton repère Énergie de 12 €. Aïe.")]),
    ("geste3", [("decouvert", "Trois : tu gardes l'alerte avant le dépassement. Bon… je refais ma valise.",
                 "3 : tu gardes l'alerte avant le dépassement. Bon… je refais ma valise.")]),
    ("resultat", [("p1", "Janvier prévu. Gaz compris.", None),
                  ("decouvert", "Même pas une petite facture surprise ?", None)]),
    ("fin", [("decouvert", "Et toi, chez toi, ça chauffe au gaz… ou à l'électrique ?", None)]),
]

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="pizzicato", key="A", bpm=120, seed=3141, theme="roi_montagne", music=music, cuts=cuts, sf2=True)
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
