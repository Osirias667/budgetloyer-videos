"""Épisode du 29 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 8 » (série 4, 100 % marque).

Modèle : episodes/2026-12-27.py (ép. 7). Cinquième épisode de l'arc « Monsieur Découvert présente l'appli ».
À deux jours du réveillon de la Saint-Sylvestre, Découvert prévoit de « réveillonner dans ton compte » (cotillons,
champagne, taxi, after) ; P1 se pose un repère Réveillon.
Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : repères de budget par catégorie, avec suggestion
à partir des dépenses saisies ; prévisions (budget estimé contre solde déclaré).
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 28 déc. (refus de l'outil).

Montants d'exemple (indiqué à l'écran) : suggestion 60 € (dépenses « Sorties » de décembre : 18 + 25 + 17 = 60 €) ;
budget estimé jusqu'à la paie 1 120 €, solde déclaré 1 185 €, marge 65 € (1 185 - 1 120) ; taxi 80 € (gag).
Aucun fait extérieur.
Voix : ElevenLabs par le connecteur (flow pJzP6R9IytqILPDhUh0i, eleven_v4, 1 prise par réplique) : Découvert =
Pu9MMuPx0BqjFaVxHf8W, P1 = Julien papd083UqIoSWdSkh3fG ; mp3 rangés à voix.chemin_eleven(perso, texte).
Scènes : remotion/src/episodes/2026-12-29.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2026, 12, 29).weekday() == 1 and _dt.date(2026, 12, 31).weekday() == 3
assert 18 + 25 + 17 == 60 and 1185 - 1120 == 65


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
    ("hook", [("decouvert", "Le trente et un décembre, je réveillonne. Dans ton compte. J'ai déjà les cotillons.",
               "Le 31 décembre, je réveillonne. Dans ton compte. J'ai déjà les cotillons.")]),
    ("invite", [("p1", "Le trente et un, je compte rien. C'est la fête !", "Le 31, je compte rien. C'est la fête !"),
                ("decouvert", "Parfait. Champagne, taxi, after… je réserve tout.", None)]),
    ("geste1", [("decouvert", "Sauf si… un : tu crées un repère Réveillon.", "Sauf si… 1 : tu crées un repère Réveillon.")]),
    ("geste2", [("decouvert", "Deux : l'appli te suggère un montant, d'après tes dépenses. Quelle horreur !",
                 "2 : l'appli te suggère un montant, d'après tes dépenses. Quelle horreur !")]),
    ("geste3", [("decouvert", "Trois : tu compares ton budget estimé à ton solde. Bon… je remballe.",
                 "3 : tu compares ton budget estimé à ton solde. Bon… je remballe.")]),
    ("resultat", [("p1", "Réveillon prévu. Compte tranquille.", None),
                  ("decouvert", "Même pas un petit taxi à quatre-vingts euros ?", "Même pas un petit taxi à 80 € ?")]),
    ("fin", [("decouvert", "Et toi, ton réveillon du trente et un… il te coûte combien ?",
              "Et toi, ton réveillon du 31… il te coûte combien ?")]),
]

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="swing", key="F", bpm=138, seed=7291, theme="frere_jacques", music=music, cuts=cuts, sf2=True)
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
