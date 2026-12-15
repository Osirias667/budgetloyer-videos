"""Version TikTok sans marque d'un épisode de La Coloc (comptes TikTok perso, décision du propriétaire du 14-15 déc. 2026).
Usage : python3 outils/tiktok_sans_marque_coloc.py <dossier source de l'épisode, ex. series/coloc/ep09> <vidéo finale avec marque .mp4> <sortie .mp4>
Lit story.js (SHOTS, T.app, T.end, VO) : retire le plan qui contient la carte BudgetLoyer (T.app) et la carte de fin (à partir de T.end),
par coupes vidéo + audio (fondus de 30 ms). Refuse si une réplique gardée cite encore BudgetLoyer.
Règle de fabrication pour que l'outil marche : dans chaque épisode, BudgetLoyer (carte + réplique) tient dans UN seul plan, et la réplique suivante doit rester compréhensible sans lui."""
import re, sys, subprocess, math
FPS = 24
def main(epdir, src, out):
    s = open(f'{epdir}/story.js', encoding='utf-8').read()
    shots = [(m[1], float(m[2]), float(m[3])) for m in re.finditer(r"\{ id: '(\w+)', a: ([\d.]+), b: ([\d.]+) \}", s)]
    T = dict((k, float(v)) for k, v in re.findall(r"(\w+): (-?[\d.]+)", re.search(r"export const T = \{([^}]*)\}", s)[1]))
    app, end = T['app'], T['end']
    brand = next(sh for sh in shots if sh[1] <= app < sh[2])
    for m in re.finditer(r"\{ id: '\w+', t: ([\d.]+), v: '\w+', sub: '(.*?)' \}", s):
        t, sub = float(m[1]), m[2]
        if 'budgetloyer' in sub.lower() and not (brand[1] <= t < brand[2]):
            sys.exit(f'Réplique avec BudgetLoyer hors du plan {brand[0]} à {t} s : corriger l\'épisode ou couper à la main.')
    segs = [(0, brand[1]), (brand[2], end)]
    fc = []
    for i, (a, b) in enumerate(segs):
        fa, fb = math.ceil(a * FPS - 1e-6), math.ceil(b * FPS - 1e-6)  # première image dont t >= a : aucun reste du plan retiré
        fc.append(f"[0:v]trim=start_frame={fa}:end_frame={fb},setpts=PTS-STARTPTS[v{i}]")
        d = (fb - fa) / FPS
        fc.append(f"[0:a]atrim={fa/FPS}:{fb/FPS},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={d-0.03}:d=0.03[a{i}]")
    fc.append('[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]', '-r', str(FPS),
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], check=True)
    print(epdir, 'plan retiré', brand, 'fin coupée à', end, '->', out)
if __name__ == '__main__': main(*sys.argv[1:4])
