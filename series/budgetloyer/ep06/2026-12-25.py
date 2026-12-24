"""Épisode du 25 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 6 » (série 4, 100 % marque).

Modèle : episodes/2026-12-23.py (ép. 5). Troisième épisode du « méchant qui présente l'appli » (ép. 4 : 10,9 s vues sur
Instagram, meilleure durée vue de la série). Le jour de Noël, Monsieur Découvert arrive un jour plus tôt que prévu (l'ép. 4
l'annonçait pour le 26) : P1 a reçu 80 € pour Noël, Découvert veut les « dépenser aux soldes ».
Fonctionnalité montrée (PLAYBOOK, « Fonctionnalités citables ») : objectif d'épargne et suivi de progression.
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 24 déc. (refus de l'outil).

Montants d'exemple (indiqué à l'écran) : enveloppe de Mamie 50 € + Tonton 30 € = 80 € ; objectif « Vacances d'été » 400 €,
80 / 400 = 20 %.
Fait sourcé (à l'écran, petit) : soldes d'hiver 2027 annoncés du mercredi 6 janvier au mardi 9 février 2027 dans la
plupart des départements, arrêté encore à paraître (jds.fr, 22 déc. 2026 ; lexpress-franchise.com, 22 déc. 2026 ;
lus le 24 déc.).
Voix : crédits ElevenLabs épuisés jusqu'au 27 déc. (27 caractères restants) : Kokoro (voix.py), comme aux ép. 4 et 5
(même voix de Monsieur Découvert sur tout l'arc). Découvert = `decouvert`, P1 = `p1`.
Scènes : remotion/src/episodes/2026-12-25.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2026, 12, 25).weekday() == 4 and _dt.date(2027, 1, 6).weekday() == 2 and _dt.date(2027, 2, 9).weekday() == 1
assert 50 + 30 == 80 and 80 / 400 == 0.2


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
    ("hook", [("decouvert", "Joyeux Noël ! Un jour d'avance. T'as reçu quatre-vingts euros ? Parfait : on les claque aux soldes.",
               "Joyeux Noël ! Un jour d'avance. T'as reçu 80 € ? Parfait : on les claque aux soldes.")]),
    ("invite", [("p1", "Euh… c'est l'enveloppe de Mamie.", None),
                ("decouvert", "Mamie comprendra. Je pose ma valise.", None)]),
    ("geste1", [("decouvert", "Sauf si… un : tu crées un objectif d'épargne. Vacances d'été, quatre cents euros.",
                 "Sauf si… 1 : tu crées un objectif d'épargne. Vacances d'été, 400 €.")]),
    ("geste2", [("decouvert", "Deux : tu ranges les quatre-vingts euros dedans. Quelle horreur !",
                 "2 : tu ranges les 80 € dedans. Quelle horreur !")]),
    ("geste3", [("decouvert", "Trois : la barre avance. Vingt pour cent. Bon… je remballe.",
                 "3 : la barre avance. 20 %. Bon… je remballe.")]),
    ("resultat", [("p1", "Vingt pour cent des vacances, le jour de Noël !", "20 % des vacances, le jour de Noël !"),
                  ("decouvert", "Même pas un pull en solde ?", None)]),
    ("fin", [("decouvert", "Et toi, l'argent de Noël… tu le dépenses, ou tu le ranges ?", None)]),
]

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="pizzicato", key="G", bpm=118, seed=6106, theme="ode_joie", music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[2], break_at=cuts[5], end_at=cuts[6] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    m.pop(0.14, 0.2)
    m.pop(0.36, 0.2)
    m.reveal(A_LINES[3]["t"] + A_LINES[3]["d"] * 0.5, good=True)
    m.reveal(A_LINES[5]["t"] + A_LINES[5]["d"] * 0.3, good=True)
    m.reveal(A_LINES[6]["t"] + 0.2, good=True)
    m.pop(cuts[6] - 0.62, 0.3)   # la porte se referme, doucement
    m.jingle(cuts[6] + max(0.15, A[6][1] - 2.0))
    m.end(path)


if __name__ == "__main__":   # range les prises brutes : python3 episodes/2026-12-21.py <dossier des mp3>
    import shutil
    import voix
    k = 0
    for _, ls in A_SCRIPT:
        for who, say, _ in ls:
            p = voix.chemin_eleven(who, say)
            if len(sys.argv) > 1:
                shutil.copy(os.path.join(sys.argv[1], RAW[k] + ".mp3"), p)
            print(("OK " if os.path.exists(p) else "-- ") + who, os.path.basename(p), "|", say)
            k += 1
