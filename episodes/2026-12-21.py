"""Épisode du 21 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 4 » (série 4, 100 % marque).

Modèle : episodes/2026-12-19.py. Le méchant présente le produit : Monsieur Découvert s'invite le 26 décembre et énumère,
vexé, ce qui l'empêche d'entrer. Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : saisie rapide d'une
dépense ; alerte avant un découvert ; prévisions (repère quotidien jusqu'au prochain revenu).
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 20 déc., donc « lien en bio ».

Situation : publication le lundi 21 décembre. Montants et dates d'exemple (indiqué à l'écran) : il reste 45 € le 21, paie
le 31, donc 10 jours et 45 / 10 = 4,50 € par jour. Aucun fait extérieur.
Voix ElevenLabs (flow MzlQIMbzwDao8gm2uSNY) : Monsieur Découvert (Gronk) + P1 (Julien).
Scènes : remotion/src/episodes/2026-12-21.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2026, 12, 21).weekday() == 0 and _dt.date(2026, 12, 22).weekday() == 1   # « mardi »
assert 31 - 21 == 10 and 45 / 10 == 4.5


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
    ("hook", [("decouvert", "Toc toc ! C'est Monsieur Découvert. Je m'installe jusqu'en février !", None)]),
    ("invite", [("p1", "Quoi ?! Mais qui t'a invité ?", None),
                ("decouvert", "Toi ! Mardi… avec le homard.", None)]),
    ("geste1", [("decouvert", "Sauf si… un : tu notes tes dépenses. J'ai horreur de ça.",
                 "Sauf si… 1 : tu notes tes dépenses. J'ai horreur de ça.")]),
    ("geste2", [("decouvert", "Deux : une alerte te prévient, avant que j'arrive. Quelle balance !",
                 "2 : une alerte te prévient, avant que j'arrive. Quelle balance !")]),
    ("geste3", [("decouvert", "Trois : ton repère du jour, jusqu'à la paie. Bon… je remballe.",
                 "3 : ton repère du jour, jusqu'à la paie. Bon… je remballe.")]),
    ("resultat", [("p1", "Désolé… c'est complet !", None),
                  ("decouvert", "Même pas un petit dessert ?", None)]),
    ("fin", [("decouvert", "Et chez toi… je passe quel jour ?", None)]),
]
RAW = {0: "d1", 1: "p1a", 2: "d2", 3: "d3", 4: "d4", 5: "d5", 6: "p1b", 7: "d6", 8: "d7"}

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="suspense", key="E", bpm=123, seed=3374, theme="roi_montagne", music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[2], break_at=cuts[5], end_at=cuts[6] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    m.pop(0.14, 0.2)
    m.pop(0.36, 0.2)
    m.reveal(A_LINES[2]["t"] + A_LINES[2]["d"] * 0.6, good=False)
    m.reveal(A_LINES[4]["t"] + A_LINES[4]["d"] * 0.2, good=True)
    m.reveal(A_LINES[6]["t"] + 0.2, good=True)
    m.pop(cuts[6] - 0.62, 0.3)   # la porte claque, doucement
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
