"""Épisodes du 2 décembre 2026 (Remotion, DA « cartoon premium 2.5D » src/bl2/, voix off ElevenLabs par le connecteur).
Test demandé par le propriétaire le 1er déc. (apprentissage.md, piste 61) : synchronisation labiale (`voix.enveloppe` +
`Mouth.Provider`), mains qui parlent et entrées en marchant (`enter`) sur les deux vidéos.

Scènes : remotion/src/episodes/2026-12-02.tsx. Rendu : outils/rendu_remotion.py (voir remotion/README.md).

Vidéo A (10:00) : « L'assistant cadeaux » : P1 demande à une IA (robot générique, aucune marque) de trouver ses
cadeaux de Noël pour 5 personnes, sans donner de budget ; la liste se remplit, total caché, pari A/B/C, révélation
(1 080 €), « tu ne me l'as pas dit », puis même demande avec le budget (5 × 30 € = 150 €). Prix d'exemple (indiqué à
l'écran). Fait sourcé à l'écran : environ un Français sur deux envisage d'utiliser l'IA pour ses cadeaux, 75 % des
moins de 35 ans : étude Fevad avec Toluna Harris Interactive, en ligne du 10 au 13 nov. 2026, 1 018 personnes de 15 ans
et plus (méthode des quotas), communiqué du 18 nov. 2026 :
https://www.fevad.com/noel-2026-les-francais-resserrent-leur-budget-et-misent-sur-le-black-friday-et-lia-pour-preparer-leurs-achats/
(lu le 1er déc. 2026). Même étude (description possible) : 28 % réduiront d'autres dépenses pour financer leurs cadeaux.

Vidéo B (18:00) : « La carte de Mamie · 20 ans plus tard » (format inédit sur le compte : « même lieu, années
d'écart ») : même salon en 2006, 2012, 2018 et 2026 ; Mamie glisse 20 € dans la carte chaque Noël ; en 2026, pari :
qui glisse 20 € dans la carte ? Réponse : toi ; Mamie reprend ta phrase de 2006 (« Tout en bonbons ! ») : la fin
boucle sur le début. Histoire inventée, aucun fait chiffré. Âges vérifiés ci-dessous.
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
LISTE = [("Maman", "week-end spa", 180), ("Papa", "barbecue connecté", 250), ("Ta sœur", "trottinette électrique", 300),
         ("Mamie", "tablette", 200), ("Ton pote", "casque audio", 150)]
TOTAL = sum(v for *_, v in LISTE)
assert TOTAL == 1080 and TOTAL > 1000
BUDGET, PAR = 150, 150 // 5
assert PAR == 30 and PAR * 5 == BUDGET
NE = 1998  # P1 né en 1998 (fiction)
assert [a - NE for a in (2006, 2012, 2018, 2026)] == [8, 14, 20, 28]


# ---- voix off : (personnage, texte dit, texte affiché si différent) ---------------------------------------------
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
    ("hook", [("p1", "Assistant, trouve mes cadeaux de Noël. Cinq personnes. Vas-y !",
               "Assistant, trouve mes cadeaux de Noël. 5 personnes. Vas-y !"),
              ("decouvert", "Il a oublié un petit détail. Devine le total.", None)]),
    ("liste1", [("objet", "Avec plaisir ! Maman : un week-end spa, cent quatre-vingts euros.",
                 "Avec plaisir ! Maman : un week-end spa, 180 €."),
                ("objet", "Papa : un barbecue connecté, deux cent cinquante. Ta sœur : une trottinette électrique, trois cents.",
                 "Papa : un barbecue connecté, 250 €. Ta sœur : une trottinette électrique, 300 €.")]),
    ("liste2", [("objet", "Mamie : une tablette, deux cents. Ton pote : un casque audio, cent cinquante.",
                 "Mamie : une tablette, 200 €. Ton pote : un casque audio, 150 €."),
                ("p1", "Euh… attends.", None)]),
    ("pari", [("decouvert", "Le total ? A : cent cinquante. B : six cents. C : plus de mille. Trois, deux, un…",
               "Le total ? A : 150 €. B : 600 €. C : plus de 1 000 €. 3, 2, 1…")]),
    ("reveal", [("decouvert", "C ! Mille quatre-vingts euros.", "C ! 1 080 €."),
                ("p1", "Mais j'avais dit cent cinquante euros !", "Mais j'avais dit 150 € !"),
                ("objet", "Tu ne me l'as pas dit.", None)]),
    ("morale", [("decouvert", "Une IA trouve des idées. Le budget, c'est toi qui le donnes.", None),
                ("p1", "Cinq cadeaux, cent cinquante euros. Trente chacun.", "5 cadeaux, 150 €. 30 € chacun."),
                ("objet", "Bien reçu ! Cinq idées à trente euros. Pile cent cinquante.",
                 "Bien reçu ! 5 idées à 30 €. Pile 150 €.")]),
    ("fin", [("decouvert", "Et toi, tu demanderais tes cadeaux à une IA ? Réponds oui ou non.", None)]),
]

B_SCRIPT = [
    ("hook", [("decouvert", "Même salon. Même Mamie. Vingt ans d'écart.", "Même salon. Même Mamie. 20 ans d'écart."),
              ("mamie", "Tiens, mon petit. Joyeux Noël !", None)]),
    ("y2006", [("p1", "Vingt euros ! Tout en bonbons !", "20 € ! Tout en bonbons !")]),
    ("y2012", [("mamie", "Tiens, mon grand.", None),
               ("p1", "Je les mets de côté pour un jeu vidéo !", None)]),
    ("y2018", [("p1", "Mamie, vingt euros… c'est mes courses de la semaine !", "Mamie, 20 €… c'est mes courses de la semaine !"),
               ("mamie", "Alors achète des légumes.", None)]),
    ("y2026", [("mamie", "Tiens, mon grand.", None),
               ("p1", "Mamie, j'ai un salaire maintenant !", None),
               ("mamie", "Garde-les pour la fin du mois.", None)]),
    ("pari", [("decouvert", "Cette année, qui glisse vingt euros dans la carte ? A : Mamie, encore. B : toi. Trois, deux, un…",
               "Cette année, qui glisse 20 € dans la carte ? A : Mamie, encore. B : toi. 3, 2, 1…")]),
    ("reveal", [("p1", "Cette année, c'est moi. Joyeux Noël, Mamie.", None),
                ("mamie", "Oh, vingt euros ! Tout en bonbons !", "Oh, 20 € ! Tout en bonbons !")]),
    ("fin", [("decouvert", "Ta mamie, elle mettait combien dans ta carte ? Réponds en euros.", None)]),
]

# Balises de jeu (anglais) envoyées à ElevenLabs avant le texte ; le fichier reste rangé sous le texte dit.
TAGS = {"decouvert": "[sly, playful narrator]", "p1": "[cheerful, carefree]", "objet": "[overly cheerful robot assistant]",
        "mamie": "[sweet, tender, a bit mischievous]"}
TAGS_B = {"p1": "[warm, joyful]", "decouvert": "[warm, nostalgic narrator]"}

if __name__ != "__main__":
    A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=5.0)
    B, B_LINES, B_WAVS = build(B_SCRIPT, fin_min=5.0)
    A_PROPS = {"lines": A_LINES, "mouth": enveloppe(A_WAVS, sum(d for _, d in A))}
    B_PROPS = {"lines": B_LINES, "mouth": enveloppe(B_WAVS, sum(d for _, d in B))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="jeu_tele", key="Bb", bpm=110, seed=1003, music=music, cuts=cuts, theme="frere_jacques", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[3], end_at=cuts[6] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for li in (2, 3, 4):  # chaque ligne de la liste
        m.pop(A_LINES[li]["t"] + 0.05, 0.12)
    ln = A_LINES[6]
    for k in range(3):  # décompte
        m.tick(ln["t"] + ln["d"] * (0.66 + k * 0.11), 0.1)
    m.reveal(A_LINES[7]["t"] + 0.1, good=False)
    m.reveal(A_LINES[12]["t"] + 0.2, good=True)
    m.jingle(cuts[6] + max(0.15, A[6][1] - 2.0))
    m.end(path)


def music_b(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in B]))
    m = Track(total, style="pop_piano", key="C", bpm=107, seed=9786, music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[5], end_at=cuts[7] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in B_WAVS:
        m.voice(wav, at)
    ln = B_LINES[10]
    for k in range(3):  # décompte
        m.tick(ln["t"] + ln["d"] * (0.7 + k * 0.1), 0.1)
    m.reveal(B_LINES[11]["t"] + 0.1, good=True)
    m.jingle(cuts[7] + max(0.15, B[7][1] - 2.0))
    m.end(path)


if __name__ == "__main__":
    import voix
    for nm, sc in (("A", A_SCRIPT), ("B", B_SCRIPT)):
        n = sum(len(say) for _, ls in sc for _, say, _ in ls)
        print(nm, n, "caractères")
        for _, ls in sc:
            for who, say, _ in ls:
                p = voix.chemin_eleven(who, say)
                tag = (TAGS_B.get(who) if nm == "B" else None) or TAGS[who]
                print(("OK " if os.path.exists(p) else "-- ") + who, voix.PERSOS[who]["eleven"], os.path.basename(p), "|", tag, say)
