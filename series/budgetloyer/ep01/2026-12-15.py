"""Épisode du 15 décembre 2026 · vidéo 1 : « BudgetLoyer en 30 s · ép. 1 » (série 4, décision du propriétaire du
14 déc. 2026 : série 100 % marque, une fonctionnalité réelle par épisode). Premier épisode : construit le modèle de la
série (archivé dans series/budgetloyer/ep01/).

Remotion, DA « cartoon premium 2.5D » (src/bl2/), P1 dans le rôle de l'utilisateur, interface BudgetLoyer reconstruite
en motion design (palette et logo de la marque ; pas de fausse capture présentée comme réelle ; « montants d'exemple »
à l'écran). Voix ElevenLabs par le connecteur (flow 8kxCtVRoc8yGQ1CAntTC) : narrateur (Pu9MMuPx0BqjFaVxHf8W) et P1
(Julien, papd083UqIoSWdSkh3fG).

Fonctionnalités montrées (PLAYBOOK, « Fonctionnalités citables ») : saisie rapide d'une dépense (date, catégorie,
montant) ; vue d'ensemble du mois « Il te reste ce mois » ; prévisions : repère quotidien jusqu'au prochain revenu.
Aucun prix cité : budgetloyer.com/pricing non lisible pendant la session du 14 déc. (accès refusé), donc appel à
l'action sans tarif ni durée d'essai (« lien en bio »).

Situation : publication le mardi 15 décembre ; paie le 28 (exemple) : 28 - 15 = 13 jours ; il reste 312 € (exemple) ;
312 / 13 = 24 € par jour. Aucun fait extérieur.
Scènes : remotion/src/episodes/2026-12-15.tsx. Rendu : outils/rendu_remotion.py.
"""
import os
import sys

import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
sys.path.insert(0, ROOT)
from bl import *  # noqa: E402,F403  (règle du PLAYBOOK : chaque épisode importe bl.py)
from musique import Track  # noqa: E402
from voix import dire, enveloppe  # noqa: E402

# ---- contrôles -------------------------------------------------------------------------------------------------
import datetime as _dt
assert _dt.date(2026, 12, 15).weekday() == 1  # mardi
JOURS = 28 - 15
RESTE = 312
PAR_JOUR = RESTE / JOURS
assert JOURS == 13 and PAR_JOUR == 24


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
    ("hook", [("p1", "On est le quinze… et mon compte fait déjà la tête.", "On est le 15… et mon compte fait déjà la tête."),
              ("narrateur", "Ta paie tombe le vingt-huit ? Voilà combien tu peux dépenser par jour d'ici là. En trente secondes.",
               "Ta paie tombe le 28 ? Voilà combien tu peux dépenser par jour d'ici là. En 30 secondes.")]),
    ("geste1", [("narrateur", "Un : tu notes ta dépense. Date, catégorie, montant.", "1 : tu notes ta dépense. Date, catégorie, montant.")]),
    ("geste2", [("narrateur", "Deux : tu regardes ce qu'il te reste ce mois. Trois cent douze euros.",
                 "2 : tu regardes ce qu'il te reste ce mois. 312 €.")]),
    ("geste3", [("narrateur", "Trois : ton repère du jour, jusqu'à la paie. Vingt-quatre euros par jour.",
                 "3 : ton repère du jour, jusqu'à la paie. 24 € par jour.")]),
    ("resultat", [("p1", "Vingt-quatre euros par jour, pendant treize jours… Ça, je tiens !",
                   "24 € par jour, pendant 13 jours… Ça, je tiens !")]),
    ("fin", [("narrateur", "Et toi, il te reste combien par jour jusqu'à ta paie ? Réponds en euros.", None)]),
]

TAGS = {"p1": "[tired, a bit desperate]", "narrateur": "[warm, upbeat narrator]"}

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=5.6)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="lofi", key="F", bpm=92, seed=1512, music=music, cuts=cuts, theme="vive_le_vent", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[4], end_at=cuts[5] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for li in (2, 3, 4):
        m.pop(A_LINES[li]["t"] + 0.1, 0.12)
    m.reveal(A_LINES[4]["t"] + A_LINES[4]["d"] * 0.7, good=True)
    m.jingle(cuts[5] + max(0.15, A[5][1] - 2.0))
    m.end(path)


if __name__ == "__main__":
    import voix
    for _, ls in A_SCRIPT:
        for who, say, _ in ls:
            p = voix.chemin_eleven(who, say)
            print(("OK " if os.path.exists(p) else "-- ") + who, os.path.basename(p), "|", say)
