"""Épisode du 19 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 3 » (série 4, 100 % marque).

Modèle : episodes/2026-12-17.py. Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : saisie rapide d'une
dépense (date, catégorie, montant) ; recherche / filtrage ; « Il te reste ce mois ».
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 18 déc., donc « lien en bio ».

Situation : publication le samedi 19 décembre, lendemain d'un vendredi soir. Montants d'exemple (indiqué à l'écran) :
bar 24 + kebab 9 + taxi 27 = 60 € ; 4 kebabs en décembre x 9 = 36 €. Aucun fait extérieur.
Voix ElevenLabs (flow M6apKvAi9o33adhYk46r) : P1 (Julien) + narrateur.
Scènes : remotion/src/episodes/2026-12-19.tsx. Rendu : outils/rendu_remotion.py.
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

assert _dt.date(2026, 12, 19).weekday() == 5 and _dt.date(2026, 12, 18).weekday() == 4
assert 24 + 9 + 27 == 60 and 4 * 9 == 36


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
        if name == "fin":
            d = max(d, fin_min)
        scenes.append((name, round(d, 2)))
        t += round(d, 2)
    return scenes, lines, wavs


A_SCRIPT = [
    ("hook", [("p1", "Hier soir, j'avais soixante euros. Ce matin… plus rien. On m'a volé !",
               "Hier soir, j'avais 60 €. Ce matin… plus rien. On m'a volé !"),
              ("narrateur", "Non. C'est toi.", None)]),
    ("geste1", [("narrateur", "Un : tu notes ta dépense sur le moment. Date, catégorie, montant.",
                 "1 : tu notes ta dépense sur le moment. Date, catégorie, montant.")]),
    ("geste2", [("narrateur", "Deux : tu cherches le coupable. Kebab… quatre fois ce mois-ci.",
                 "2 : tu cherches le coupable. Kebab… 4 fois ce mois-ci.")]),
    ("geste3", [("narrateur", "Trois : tu vois ce qu'il te reste pour finir le mois.",
                 "3 : tu vois ce qu'il te reste pour finir le mois.")]),
    ("resultat", [("p1", "Quatre kebabs… Attends. Le quatrième, il était pas pour moi !",
                   "4 kebabs… Attends. Le quatrième, il était pas pour moi !")]),
    ("fin", [("narrateur", "Et toi, ton coupable, c'est quoi ? Réponds en un mot.", None)]),
]
RAW = {0: "p1a", 1: "n0", 2: "n1", 3: "n2", 4: "n3", 5: "p1b", 6: "n4"}

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.9)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="swing", key="Eb", bpm=138, seed=7283, music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[4], end_at=cuts[5] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for k in range(4):
        m.pop(A_LINES[3]["t"] + A_LINES[3]["d"] * (0.62 + k * 0.08), 0.12)
    m.reveal(A_LINES[1]["t"], good=False)
    m.reveal(A_LINES[4]["t"] + A_LINES[4]["d"] * 0.6, good=True)
    m.jingle(cuts[5] + max(0.15, A[5][1] - 2.0))
    m.end(path)


if __name__ == "__main__":   # range les prises brutes : python3 episodes/2026-12-19.py <dossier des mp3>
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
