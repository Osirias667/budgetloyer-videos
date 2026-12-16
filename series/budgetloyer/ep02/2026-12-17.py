"""Épisode du 17 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 2 » (série 4, 100 % marque).

Modèle : episodes/2026-12-15.py. Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : repères de budget
par catégorie ; saisie d'une dépense ; alerte avant un dépassement de budget.
Aucun prix ni durée d'essai : budgetloyer.com/pricing non lisible pendant la session du 16 déc. (autorisation réseau
non accordée), donc « lien en bio ».

Situation : publication le jeudi 17 décembre ; Noël le 25 : 25 - 17 = 8 jours. Montants d'exemple (indiqué à
l'écran) : repère 150 € ; 45 + 38 + 52 = 135 € ; reste 15 €. Aucun fait extérieur.
Voix ElevenLabs (flow 7ycYbzJqD5dvkalmWNpm) : narrateur + P1 (Julien).
Scènes : remotion/src/episodes/2026-12-17.tsx. Rendu : outils/rendu_remotion.py.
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

assert (_dt.date(2026, 12, 25) - _dt.date(2026, 12, 17)).days == 8
REPERE, CADEAUX = 150, [45, 38, 52]
assert sum(CADEAUX) == 135 and REPERE - sum(CADEAUX) == 15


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
    ("hook", [("p1", "Noël, c'est dans huit jours… et j'ai perdu le compte des cadeaux !",
               "Noël, c'est dans 8 jours… et j'ai perdu le compte des cadeaux !"),
              ("narrateur", "Trois gestes, et tu sais où t'en es.", "3 gestes, et tu sais où t'en es.")]),
    ("geste1", [("narrateur", "Un : tu fixes ton repère Cadeaux. Cent cinquante euros.", "1 : tu fixes ton repère Cadeaux. 150 €.")]),
    ("geste2", [("narrateur", "Deux : un cadeau acheté, un cadeau noté.", "2 : un cadeau acheté, un cadeau noté.")]),
    ("geste3", [("narrateur", "Trois : l'alerte, avant de dépasser. Il te reste quinze euros.",
                 "3 : l'alerte, avant de dépasser. Il te reste 15 €.")]),
    ("resultat", [("p1", "Quinze euros… Maman aura des chaussettes. De TRÈS belles chaussettes !",
                   "15 €… Maman aura des chaussettes. De TRÈS belles chaussettes !")]),
    ("fin", [("narrateur", "Et toi, t'en es à combien en cadeaux ? Réponds en euros.", None)]),
]
RAW = {0: "p1a", 1: "n0", 2: "n1", 3: "n2", 4: "n3", 5: "p1b", 6: "n4"}

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=4.8)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="pizzicato", key="Bb", bpm=116, seed=1712, music=music, cuts=cuts, theme="vive_le_vent", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[4], end_at=cuts[5] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for k in range(3):
        m.pop(cuts[2] + 0.5 + k * 0.6, 0.12)
    m.reveal(A_LINES[4]["t"] + A_LINES[4]["d"] * 0.66, good=True)
    m.jingle(cuts[5] + max(0.15, A[5][1] - 2.0))
    m.end(path)


if __name__ == "__main__":   # range les prises brutes : python3 episodes/2026-12-17.py <dossier des mp3>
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
