"""Épisodes du 30 novembre 2026 (Remotion, DA « cartoon premium 2.5D » src/bl2/, voix off ElevenLabs par le connecteur).

Scènes : remotion/src/episodes/2026-11-30.tsx. Rendu : outils/rendu_remotion.py (voir remotion/README.md).
Nouveaux éléments (bl2/decors2.tsx) : décor 2.5D `MeteoFond` (plateau météo télé générique, carte de décembre en
grille de calendrier), élément `Meteo` (icônes soleil / nuage / pluie / éclair / brouillard / cadeaux animées),
`Pluie` (pluie de factures), `Brouillard` ; personnages de la belle-famille déclinés de `Collegue`.

Vidéo A (10:00) : « La météo de ton compte · Décembre » (format inédit : bulletin météo télé pastiche, Monsieur Découvert
présentateur, P1 envoyé spécial sur le terrain, alerte rouge à deviner : le 26 décembre = le jour où tu ouvres enfin
ton appli bancaire). Fait sourcé : budget de Noël moyen prévu 581 € (10e enquête Cofidis réalisée par CSA Research,
publiée le 4 nov. 2026, lue le 29 nov. 2026 sur https://www.toutsurmesfinances.com/actualites/?p=2810 :
« la dépense moyenne atteint 581 euros, soit 90 euros de plus qu'en 2025 » ; médiane 400 €). Exemple 620 € / 31 j.

Vidéo B (18:00) : « Survie · Noël chez la belle-famille · Épisode 1/2 » (5e saison de Survie, 1re avec voix off).
Histoire inventée, montants d'exemple (indiqué à l'écran). Choix final laissé au public, épisode 2 promis le 1er déc.
Description seulement : « seulement sept cadeaux en moyenne, contre neuf en 2025 » (même source Cofidis / CSA).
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
assert dt.date(2026, 12, 26).weekday() == 5  # samedi 26
BUDGET_NOEL_2026 = 581  # Cofidis / CSA Research, 4 nov. 2026
EX_RESTE, EX_JOURS = 620, 31
assert EX_RESTE / EX_JOURS == 20

# Survie belle-famille (montants d'exemple)
S0 = 560
CADEAUX_A, CADEAUX_B = 7 * 20, 60
S1 = S0 - CADEAUX_A
BUCHE = 36
S2 = S1 - BUCHE
BELOTE = 6
S3 = S2 - BELOTE
CHALET_A, CHALET_B = 120, 40
assert (S1, S2, S3) == (420, 384, 378)
assert (S3 - CHALET_A, S3 - CHALET_B) == (258, 338)  # les deux fins de l'épisode 2
JOURS = {"j1": 31, "j5": 27, "j12": 20, "j25": 7, "j26": 6}  # jours restants jusqu'au 31 inclus
for k, v in JOURS.items():
    assert 31 - int(k[1:]) + 1 == v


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
    ("hook", [("decouvert", "Bonjour ! Voici la météo de ton compte pour décembre.", None),
              ("decouvert", "Alerte rouge prévue le… Devine le jour !", None)]),
    ("prelev", [("decouvert", "Mardi premier : averses de prélèvements. Loyer, box, abonnements : tout tombe le même jour.",
                 "Mardi 1er : averses de prélèvements. Loyer, box, abonnements : tout tombe le même jour."),
                ("p1", "Ici, il pleut des factures !", None)]),
    ("front", [("decouvert", "Puis un front de cadeaux. Cette année, le budget de Noël moyen prévu, c'est cinq cent quatre-vingt-un euros.",
                "Puis un front de cadeaux. Cette année, le budget de Noël moyen prévu : 581 €.")]),
    ("tempete", [("decouvert", "Le vingt-quatre : tempête du réveillon, rafales de courses de dernière minute.",
                  "Le 24 : tempête du réveillon, rafales de courses de dernière minute."),
                 ("p1", "Il me faut une bûche. Maintenant !", None)]),
    ("pari", [("decouvert", "Alors, l'alerte rouge ? Trois, deux, un…", None)]),
    ("reveal", [("decouvert", "Le vingt-six ! Le jour où tu ouvres enfin ton appli bancaire.",
                 "Le 26 ! Le jour où tu ouvres enfin ton appli bancaire."),
                ("decouvert", "Seule éclaircie : regarder dès le premier. Six cent vingt euros pour trente et un jours, c'est vingt euros par jour.",
                 "Seule éclaircie : regarder dès le 1er. 620 € pour 31 jours, c'est 20 € par jour.")]),
    ("fin", [("decouvert", "Et chez toi, décembre : soleil, nuages ou tempête ? Réponds en un mot !", None)]),
]

B_SCRIPT = [
    ("hook", [("sam", "Cette année, Noël chez mes parents ! Ils ont trop hâte de te rencontrer.", None),
              ("decouvert", "Il te reste cinq cent soixante euros pour tout décembre. Tu tiens ?",
               "Il te reste 560 € pour tout décembre. Tu tiens ?")]),
    ("cadeaux", [("decouvert", "Jour cinq. Les cadeaux : ils sont sept.", "Jour 5. Les cadeaux : ils sont 7."),
                 ("p1", "Je veux faire bonne impression. Un cadeau chacun !", None),
                 ("decouvert", "Moins cent quarante euros.", "−140 €.")]),
    ("buche", [("tata", "Té, tu nous ramènes la bûche ? On sera douze !", "Té, tu nous ramènes la bûche ? On sera 12 !"),
               ("p1", "Avec plaisir !", None),
               ("decouvert", "Moins trente-six euros.", "−36 €.")]),
    ("belote", [("mamie", "Une petite belote, mon grand ? Un euro la partie.", None),
                ("decouvert", "Six parties. Six perdues.", "6 parties. 6 perdues. −6 €.")]),
    ("chalet", [("tonton", "Pas de trouble ! Pour le trente et un, on loue un chalet tous ensemble. Cent vingt euros chacun, c'est correct ?",
                 "Pas de trouble ! Pour le 31, on loue un chalet tous ensemble. 120 € chacun, c'est correct ?"),
                ("decouvert", "Il te reste trois cent soixante-dix-huit euros. A, le chalet. B, le trente et un à deux, pour quarante euros.",
                 "Il te reste 378 €. A : le chalet. B : le 31 à deux, pour 40 €.")]),
    ("fin", [("sam", "Alors ? Mon père attend ta réponse…", None),
             ("decouvert", "Tu dis quoi ? A ou B ? La suite demain.", None)]),
]

# Balises de jeu (anglais) envoyées à ElevenLabs avant le texte ; le fichier reste rangé sous le texte dit.
TAGS = {"decouvert": "[upbeat, playful TV weather presenter]", "p1": "[panicked, comic]", "sam": "[excited, warm]",
        "tata": "[warm, bossy]", "mamie": "[sweet, mischievous]", "tonton": "[jovial, enthusiastic]"}
TAGS_B = {"decouvert": "[sly, dramatic narrator]", "p1": "[eager, slightly nervous]"}

A, A_LINES, A_WAVS = build(A_SCRIPT) if __name__ != "__main__" else ([], [], [])
A_PROPS = {"lines": A_LINES}
B, B_LINES, B_WAVS = build(B_SCRIPT, fin_min=5.4) if __name__ != "__main__" else ([], [], [])
B_PROPS = {"lines": B_LINES}


def music_a(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in A]))
    m = Track(total, style="bossa", key="F", bpm=112, seed=3011, music=music, cuts=cuts, sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[4], end_at=cuts[6] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in A_WAVS:
        m.voice(wav, at)
    for i in range(1, 4):  # chaque icône météo qui tombe sur la carte
        m.pop(cuts[i] + 0.15, 0.12)
    ln = A_LINES[7]
    for k in range(3):  # décompte
        m.tick(ln["t"] + ln["d"] * (0.45 + k * 0.18), 0.1)
    m.reveal(A_LINES[8]["t"] + 0.1, good=False)
    m.reveal(A_LINES[9]["t"] + 0.3, good=True)
    m.jingle(cuts[6] + max(0.15, A[6][1] - 2.0))
    m.end(path)


def music_b(total, path, music=True):
    cuts = list(np.cumsum([0] + [d for _, d in B]))
    m = Track(total, style="house_light", key="G", bpm=120, seed=3012, music=music, cuts=cuts, theme="vive_le_vent", sf2=True)
    m.compose(layers_at=cuts[1], break_at=cuts[4], end_at=cuts[5] + 0.15)
    for c in cuts[1:-1]:
        m.whoosh(c, g=0.09)
    for wav, at in B_WAVS:
        m.voice(wav, at)
    for li in (4, 7, 9):  # chaque montant qui tombe
        m.pop(B_LINES[li]["t"] + 0.05, 0.12)
    m.reveal(B_LINES[11]["t"] + 0.2, good=False)
    m.fill(cuts[5] - 0.8, 0.6)
    m.jingle(cuts[5] + max(0.15, B[5][1] - 2.0))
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
