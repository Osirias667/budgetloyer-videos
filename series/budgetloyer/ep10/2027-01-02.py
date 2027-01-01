"""Épisode du 2 janvier 2027 · vidéo 1 : « BudgetLoyer en 30 s · ép. 10 » (série 4, 100 % marque).

Modèle : episodes/2026-12-31.py (ép. 9). Septième épisode de l'arc « Monsieur Découvert présente l'appli ».
Janvier, « le mois le plus long » : la paie (d'exemple) est tombée avant Noël, la prochaine arrive le 29 janvier,
dans 27 jours. Découvert compte « passer tous les jours pour les petits cafés » ; P1 note chaque dépense, suit son
repère par jour jusqu'à la paie et voit chaque jour ce qu'il lui reste.
Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : saisie rapide des dépenses (date, catégorie,
montant) ; prévisions : repère quotidien jusqu'au prochain revenu ; vue d'ensemble du mois (« Il te reste »).
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 1er janv. 2027 (refus de l'outil).

Aucun fait extérieur. Montants et dates d'exemple (indiqué à l'écran) : il reste 370 € le 2 janvier, paie le 29 janvier
(27 jours) → 370 / 27 = 13,70 €/jour ; dépense saisie 23,40 € (courses) → 346,60 € sur 26 jours = 13,33 €/jour.
Voix : ElevenLabs par le connecteur (flow GdJFEkC50ewSWBaexjid, eleven_v4, 1 prise par réplique) : Découvert =
Pu9MMuPx0BqjFaVxHf8W, P1 = Julien papd083UqIoSWdSkh3fG ; mp3 rangés à voix.chemin_eleven(perso, texte).
Scènes : remotion/src/episodes/2027-01-02.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2027, 1, 2).weekday() == 5 and (_dt.date(2027, 1, 29) - _dt.date(2027, 1, 2)).days == 27
assert round(370 / 27, 2) == 13.70 and round(370 - 23.40, 2) == 346.60 and round(346.60 / 26, 2) == 13.33


def nbsp(x):
    """Espaces insécables avant « ? ! : » et « € » (pas de signe seul en début de ligne des sous-titres)."""
    for c in "?!:€":
        x = x.replace(" " + c, "\u00a0" + c)
    return x


def build(script, fin_min=4.2):
    PRE, GAP, POST = 0.12, 0.1, 0.22
    scenes, lines, wavs, t = [], [], [], 0.0
    for name, ls in script:
        d = PRE
        for who, say, show in ls:
            wav, ln = dire(who, say)
            lines.append({"t": round(t + d, 3), "d": round(ln, 3), "who": who, "text": nbsp(show or say)})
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
    ("hook", [("decouvert", "Janvier, c'est mon mois préféré. Ta paie est tombée avant Noël… et la prochaine, c'est dans vingt-sept jours.",
               "Janvier, c'est mon mois préféré. Ta paie est tombée avant Noël… et la prochaine, c'est dans 27 jours.")]),
    ("invite", [("p1", "Vingt-sept jours ? Il me reste trois cent soixante-dix euros. Large !", "27 jours ? Il me reste 370 €. Large !"),
                ("decouvert", "Parfait. Je passe tous les jours. Pour les petits cafés.", None)]),
    ("geste1", [("decouvert", "Sauf si… un : tu notes chaque dépense. Date, catégorie, montant. Cinq secondes.",
                 "Sauf si… 1 : tu notes chaque dépense. Date, catégorie, montant. 5 secondes.")]),
    ("geste2", [("decouvert", "Deux : l'appli te donne ton repère par jour, jusqu'à la paie. Treize euros soixante-dix. Aïe.",
                 "2 : l'appli te donne ton repère par jour, jusqu'à la paie. 13,70 €. Aïe.")]),
    ("geste3", [("decouvert", "Trois : chaque jour, tu vois ce qu'il te reste. Bon… je refais ma valise.",
                 "3 : chaque jour, tu vois ce qu'il te reste. Bon… je refais ma valise.")]),
    ("resultat", [("p1", "Vingt-sept jours. Treize euros par jour. Je tiens.", "27 jours. 13 € par jour. Je tiens."),
                  ("decouvert", "Même pas un petit café à six euros ?", "Même pas un petit café à 6 € ?")]),
    ("fin", [("decouvert", "Et toi, ta prochaine paie… c'est dans combien de jours ?", None)]),
]

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="pop_piano", key="C", bpm=112, seed=5021, music=music, cuts=cuts, sf2=True)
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
