"""Épisode du 23 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 5 » (série 4, 100 % marque).

Modèle : episodes/2026-12-21.py (ép. 4, le méchant présente l'appli : meilleure durée vue de la série, 10,9 s à 34 h).
Monsieur Découvert revient la veille du réveillon : P1 a avancé tout le réveillon à 4 et ses potes le remboursent « demain ».
Fonctionnalité montrée (PLAYBOOK, « Fonctionnalités citables ») : mode Foyer, frais communs partagés, membres invités
sans abonnement. Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 22 déc.

Montants d'exemple (indiqué à l'écran) : foie gras 48 + bûche 32 + champagne 60 + huîtres 40 = 180 €, ÷ 4 = 45 € chacun.
Fait sourcé (à l'écran, petit) : budget moyen du repas des fêtes 132 € (baromètre de Noël Cofidis / CSA Research,
1 009 personnes, 6-8 oct. 2026, via lafinancepourtous.com du 10 déc. 2026, lu le 22 déc.).
Voix : connecteur ElevenLabs en panne le 22 déc. (« Query rejected by admin query settings », 5 essais, 0 crédit débité) :
repli Kokoro (voix.py), Monsieur Découvert = `decouvert`, P1 = `p1`.
Scènes : remotion/src/episodes/2026-12-23.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2026, 12, 23).weekday() == 2 and _dt.date(2026, 12, 24).weekday() == 3
assert 48 + 32 + 60 + 40 == 180 and 180 / 4 == 45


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
    ("hook", [("decouvert", "Toc toc ! Encore moi. T'as avancé cent quatre-vingts euros pour le réveillon ?",
               "Toc toc ! Encore moi. T'as avancé 180 € pour le réveillon ?")]),
    ("invite", [("p1", "Ben oui… ils me remboursent demain.", None),
                ("decouvert", "Demain ! Mon mot préféré. Je pose ma valise.", None)]),
    ("geste1", [("decouvert", "Sauf si… un : tu crées un Foyer. Tes potes, invités. Sans abonnement.",
                 "Sauf si… 1 : tu crées un Foyer. Tes potes, invités. Sans abonnement.")]),
    ("geste2", [("decouvert", "Deux : le réveillon, cent quatre-vingts euros, dans les frais communs. Quelle horreur !",
                 "2 : le réveillon, 180 €, dans les frais communs. Quelle horreur !")]),
    ("geste3", [("decouvert", "Trois : quarante-cinq euros chacun, noir sur blanc. Bon… je remballe.",
                 "3 : 45 € chacun, noir sur blanc. Bon… je remballe.")]),
    ("resultat", [("p1", "Les gars ! Quarante-cinq chacun, c'est dans l'appli !", "Les gars ! 45 € chacun, c'est dans l'appli !"),
                  ("decouvert", "Même pas une part de bûche ?", None)]),
    ("fin", [("decouvert", "Et toi, au réveillon… tu avances, ou tu rembourses ?", None)]),
]

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="bossa", key="F", bpm=124, seed=6002, theme="vive_le_vent", music=music, cuts=cuts, sf2=True)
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
