"""Version TikTok sans marque d'un épisode du Téléporteur à loyer (compte TikTok perso @vaskgary, décision du propriétaire du 17 déc. 2026).
Usage : python3 outils/tiktok_sans_marque_teleporteur.py <dossier source, ex. series/teleporteur/ep11> <vidéo finale avec marque .mp4> <sortie .mp4>
Lit CUTS dans main.js : l'épisode s'arrête au début de l'avant-dernier plan (la réplique BudgetLoyer de Vask + le téléphone),
la carte de fin BUDGETLOYER disparaît avec. L'épisode finit donc sur la chute de Gary (fondu audio de 0,35 s).
Refuse si une réplique gardée cite BudgetLoyer. Règle de fabrication : la réplique BudgetLoyer de Vask et le téléphone restent dans l'avant-dernier plan."""
import re, sys, subprocess
FPS = 24
def main(epdir, src, out):
    s = open(f'{epdir}/main.js', encoding='utf-8').read()
    cuts = [float(x) for x in re.search(r"const CUTS = \[([^\]]*)\]", s)[1].split(',')]
    cut = cuts[-2]
    for m in re.finditer(r"\{ id: '\w+', who: '\w+', t: ([\d.]+), subs: (\[.*?\]) \}", s):
        if float(m[1]) < cut and 'budgetloyer' in m[2].lower():
            sys.exit(f'Réplique avec BudgetLoyer avant {cut} s : corriger l\'épisode ou couper à la main.')
    fb = round(cut * FPS); d = fb / FPS
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-filter_complex',
                    f"[0:v]trim=end_frame={fb},setpts=PTS-STARTPTS[v];[0:a]atrim=0:{d},asetpts=PTS-STARTPTS,afade=t=out:st={d-0.35}:d=0.35[a]",
                    '-map', '[v]', '-map', '[a]', '-r', str(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], check=True)
    print(epdir, 'coupé à', cut, 's ->', out)
if __name__ == '__main__': main(*sys.argv[1:4])
