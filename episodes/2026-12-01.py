"""Épisodes du 1er décembre 2026 (Remotion, DA « cartoon premium 2.5D » src/bl2/, voix off ElevenLabs par le connecteur).

Scènes : remotion/src/episodes/2026-12-01.tsx. Rendu : outils/rendu_remotion.py (voir remotion/README.md).

Vidéo A (10:00) : « Survie · Noël chez la belle-famille · Épisode 2/2 » (suite promise le 30 nov.) : les deux fins
depuis 378 € et 6 jours (A chalet −120 € → 258 € ; B le 31 à deux −40 € → 338 €), même imprévu pour les deux
(cagnotte des 60 ans du beau-père, −50 € : A 208 €, B 288 €), comparaison en colonnes, « la vraie fin », revanche de
belote de mamie (renvoi à l'é1). Histoire inventée, montants d'exemple (indiqué à l'écran). Aucun fait chiffré.

Vidéo B (18:00) : « Les fantômes de Noël · Noël en 4 fois » (format inédit de la semaine : visite de fantômes
mois après mois, chaque fantôme = une échéance qui sonne à la porte ; pari A/B/C sur ce qu'il reste à payer en mars).
Montants d'exemple : cadeaux 340 € en 4 fois (déc.-mars, 85 €), console 240 € en 4 fois (déc.-mars, 60 €),
soldes 200 € en 4 fois (janv.-avril, 50 €). Échéances : déc. 145 €, janv. 195 €, févr. 195 €, mars 195 €, avr. 50 €.
Fait sourcé à l'écran : « 19 % des moins de 35 ans envisagent de payer leurs cadeaux en plusieurs fois » (enquête
YouGov pour FLOA, octobre 2026 : « 11 % envisagent le paiement fractionné de leurs cadeaux […] Cette dernière intention
atteint 19 % chez les moins de 35 ans et 16 % parmi les parents, selon FLOA »), lu le 30 nov. 2026 sur
https://www.economiematin.fr/noel-2026-paiement-comptant-achats-etales-budget-floa (publié le 9 nov. 2026).
Description seulement (même article) : mise en garde de la DGCCRF du 6 nov. 2026, « certains paiements fractionnés
peuvent entraîner des frais importants en cas de retard ». « Ça ne coûte pas moins, ça coûte plus tard » : vrai pour
un paiement sans frais ; avec frais, c'est plus cher (on ne promet rien de plus).
"""
import datetime as dt
import os
import sys

import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
sys.path.insert(0, ROOT)
from bl import *  # noqa: E402,F403  (règle du PLAYBOOK : chaque épisode importe bl.py)
from musique import Track  # noqa: E402
from voix import dire  # noqa: E402

# ---- contrôles -------------------------------------------------------------------------------------------------
assert dt.date(2026, 12, 1).weekday() == 1  # mardi 1er décembre
# A : Survie belle-famille é2 (suite exacte de l'é1 : 378 € au 26 déc., 6 jours jusqu'au 31 inclus)
S3 = 378
FIN_A, FIN_B = S3 - 120, S3 - 40
CAGNOTTE = 50
A2, B2 = FIN_A - CAGNOTTE, FIN_B - CAGNOTTE
assert (FIN_A, FIN_B, A2, B2, B2 - A2) == (258, 338, 208, 288, 80)
assert 31 - 26 + 1 == 6 and 31 - 28 + 1 == 4
# B : Noël en 4 fois
ACHATS = {"cadeaux": (340, ["dec", "jan", "fev", "mar"]), "console": (240, ["dec", "jan", "fev", "mar"]),
          "soldes": (200, ["jan", "fev", "mar", "avr"])}
ECH = {m: sum(v / 4 for v, ms in ACHATS.values() if m in ms) for m in ["dec", "jan", "fev", "mar", "avr"]}
assert ECH == {"dec": 145, "jan": 195, "fev": 195, "mar": 195, "avr": 50}
assert sum(ECH.values()) == 780 == sum(v for v, _ in ACHATS.values())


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
    ("hook", [("sam", "Alors, ta réponse ? Mon père attend…", None),
              ("decouvert", "Épisode deux. Il te reste trois cent soixante-dix-huit euros, et six jours. Voici les deux fins.",
               "Épisode 2. Il te reste 378 €, et 6 jours. Voici les deux fins.")]),
    ("finA", [("tonton", "Pas de trouble ! Tu dors dans la chambre du fond, c'est correct ?", None),
              ("decouvert", "Fin A : le chalet. Moins cent vingt euros. Il te reste deux cent cinquante-huit euros.",
               "Fin A : le chalet. −120 €. Il te reste 258 €.")]),
    ("finB", [("sam", "Le trente et un, rien que nous deux ? J'adore.", "Le 31, rien que nous deux ? J'adore."),
              ("decouvert", "Fin B : le trente et un à deux. Moins quarante euros. Il te reste trois cent trente-huit euros.",
               "Fin B : le 31 à deux. −40 €. Il te reste 338 €.")]),
    ("imprevu", [("tata", "Té, pour les soixante ans de mon mari, on fait une cagnotte. Cinquante euros chacun !",
                  "Té, pour les 60 ans de mon mari, on fait une cagnotte. 50 € chacun !"),
                 ("decouvert", "Même imprévu dans les deux fins.", None)]),
    ("compare", [("decouvert", "Fin A : deux cent huit euros. Fin B : deux cent quatre-vingt-huit euros. Quatre-vingts euros d'écart.",
                  "Fin A : 208 €. Fin B : 288 €. 80 € d'écart.")]),
    ("vraie", [("decouvert", "La vraie fin ? Les deux tiennent jusqu'au trente et un, parce que tu savais chaque jour ce qu'il te restait.",
                "La vraie fin ? Les deux tiennent jusqu'au 31, parce que tu savais chaque jour ce qu'il te restait."),
               ("mamie", "Une petite revanche à la belote, mon grand ? Deux euros la partie.", None)]),
    ("fin", [("decouvert", "Après les deux fins : A ou B ? Et la revanche, tu acceptes ?", None)]),
]

B_SCRIPT = [
    ("hook", [("p1", "Cette année, tous mes cadeaux en quatre fois. Je sens rien !", None),
              ("decouvert", "Il ne sent rien… pour l'instant. En mars, il paiera encore combien ? Devine.", None)]),
    ("cadeaux", [("decouvert", "Dix décembre. Les cadeaux : trois cent quarante euros, en quatre fois. Quatre-vingt-cinq euros par mois.",
                  "10 décembre. Les cadeaux : 340 €, en 4 fois. 85 € par mois.")]),
    ("console", [("p1", "Et une console pour moi. En quatre fois aussi !", None),
                 ("decouvert", "Deux cent quarante euros. Soixante euros par mois.", "240 €. 60 € par mois.")]),
    ("noel", [("p1", "Joyeux Noël ! Franchement, je sens rien.", None)]),
    ("janvier", [("objet", "Coucou ! Fantôme des cadeaux. Quatre-vingt-cinq euros, s'il te plaît.",
                  "Coucou ! Fantôme des cadeaux. 85 €, s'il te plaît."),
                 ("cousin", "On dit quoi ? Fantôme de la console. Soixante euros !", "On dit quoi ? Fantôme de la console. 60 € !"),
                 ("p1", "Et j'ai pris les soldes… en quatre fois.", None),
                 ("frere", "Fantôme des soldes. Cinquante euros. Enchanté.", "Fantôme des soldes. 50 €. Enchanté.")]),
    ("fevrier", [("decouvert", "Février : ils reviennent. Cent quatre-vingt-quinze euros.", "Février : ils reviennent. 195 €.")]),
    ("pari", [("decouvert", "Et en mars ? A : zéro. B : quatre-vingt-cinq. C : cent quatre-vingt-quinze. Trois, deux, un…",
               "Et en mars ? A : 0 €. B : 85 €. C : 195 €. 3, 2, 1…")]),
    ("reveal", [("decouvert", "C ! Cent quatre-vingt-quinze euros. Et en avril, encore cinquante.", "C ! 195 €. Et en avril, encore 50 €."),
                ("p1", "Joyeux… mars ?", None),
                ("decouvert", "En quatre fois, ça ne coûte pas moins. Ça coûte plus tard.", None)]),
    ("fin", [("decouvert", "Et toi, tes cadeaux : en une fois ou en quatre ? Réponds un ou quatre.", None)]),
]

# Balises de jeu (anglais) envoyées à ElevenLabs avant le texte ; le fichier reste rangé sous le texte dit.
TAGS = {"decouvert": "[sly, dramatic narrator]", "p1": "[cheerful, carefree]", "sam": "[warm, teasing]",
        "tata": "[warm, bossy]", "mamie": "[sweet, mischievous]", "tonton": "[jovial, enthusiastic]",
        "objet": "[sweet, spooky ghost]", "cousin": "[playful, spooky ghost]", "frere": "[polite, deadpan ghost]"}
TAGS_B = {"p1": "[carefree, then nervous]"}

A, A_LINES, A_WAVS = build(A_SCRIPT, fin_min=5.0) if __name__ != "__main__" else ([], [], [])
A_PROPS = {"lines": A_LINES}
B, B_LINES, B_WAVS = build(B_SCRIPT, fin_min=5.0) if __name__ != "__main__" else ([], [], [])
B_PROPS = {"lines": B_LINES}
# Démo « animation plus riche » (1er déc., après publication) : même vidéo B avec synchronisation labiale et mains.
if __name__ != "__main__":
    from voix import enveloppe
    BS, BS_PROPS = B, {"lines": B_LINES, "mouth": enveloppe(B_WAVS, sum(d for _, d in B))}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="pizzicato", key="A", bpm=106, seed=5988, music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[4], end_at=cuts[6] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for li in (3, 5, 6):  # montants qui tombent
        m.pop(A_LINES[li]["t"] + 0.05, 0.12)
    m.reveal(A_LINES[9]["t"] + 0.2, good=True)
    m.fill(cuts[6] - 0.8, 0.6)
    m.jingle(cuts[6] + max(0.15, A[6][1] - 2.0))
    m.end(path)


def music_b(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in B]))
    m = Track(total, style="suspense", key="D", bpm=98, seed=6861, music=music, cuts=cuts, theme="marche_turque", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[6], end_at=cuts[8] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in B_WAVS:
        m.voice(wav, at)
    for li in (6, 7, 9):  # chaque fantôme qui apparaît
        m.pop(B_LINES[li]["t"] + 0.05, 0.12)
    ln = B_LINES[11]
    for k in range(3):  # décompte
        m.tick(ln["t"] + ln["d"] * (0.62 + k * 0.12), 0.1)
    m.reveal(B_LINES[12]["t"] + 0.1, good=False)
    m.jingle(cuts[8] + max(0.15, B[8][1] - 2.0))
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
                print(("OK " if os.path.exists(p) else "-- ") + who, voix.PERSOS[who]["eleven"], p, "|", tag, say)
