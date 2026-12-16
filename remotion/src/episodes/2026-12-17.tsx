// 17 déc. 2026 · « BudgetLoyer en 30 s · ép. 2 » : les repères par catégorie + l'alerte, sur les cadeaux de Noël.
// Modèle : 2026-12-15.tsx (téléphone `AppPhone`). Nouveaux : `Cadeau` (paquet original), `Pile` (cadeaux qui tombent),
// écrans `EcranCat` (repère par catégorie), `EcranListe` (cadeaux notés), `EcranAlerte`, `Chaussette` (gag de fin).
// Découpage, voix, musique : episodes/2026-12-17.py (A, A_PROPS, music_a).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant, Mouth, useInstant} from '../bl/anim';
import {P1} from '../bl/persos';
import {Big, C, Cam, Chip, DISPLAY, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Scenes2, Subs, useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond} from '../bl2/decors2';
import {AppPhone} from './2026-12-15';

const FPS = 30;
const SERIE = 'BUDGETLOYER EN 30 S · ÉP. 2';
const ENVOIE = 'Envoie ça au pote qui a pas fini ses cadeaux.';
const INK = '#16121F';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const LinesCtx = React.createContext<{lines: Line[]; starts: number[]}>({lines: [], starts: []});
const useAt = (si: number, li: number, w?: string) => {
  const {lines, starts} = React.useContext(LinesCtx);
  const l = lines[li];
  if (!l) return 0;
  const k = w ? Math.max(0, l.text.indexOf(w)) / l.text.length : 0;
  return Math.round((l.t + k * l.d) * FPS) - (starts[si] ?? 0);
};
const useTalk = (si: number, li: number) => {
  const f = useCurrentFrame();
  const {lines} = React.useContext(LinesCtx);
  const a = useAt(si, li);
  const d = lines[li] ? Math.round(lines[li].d * FPS) : 0;
  return f >= a && f < a + d;
};
const usePop = (at: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = useInstant();
  return instant ? 1 : spring({frame: f - at, fps, config: {damping: 10, stiffness: 170}});
};

const Txt: React.FC<{y: number; size?: number; col?: string; children: React.ReactNode; w?: number}> = (
  {y, size = 44, col = 'white', children, w = 900},
) => (
  <div style={{position: 'absolute', top: y, left: (1080 - w) / 2 - 30, width: w, textAlign: 'center', fontFamily: 'Inter', fontWeight: 900,
    fontSize: size, color: col, lineHeight: 1.15, textShadow: '0 4px 0 rgba(0,0,0,0.65), 0 0 18px rgba(0,0,0,0.5)'}}>{children}</div>
);
const Scrim: React.FC<{h?: number}> = ({h = 720}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h,
    background: 'linear-gradient(180deg, rgba(6,10,30,0.9) 0%, rgba(6,10,30,0.66) 72%, transparent 100%)'}} />
);
/** Pastille du titre de série (toujours en haut, visible dès l'image 0). */
const Serie: React.FC = () => <Chip txt={SERIE} col={C.green} fg={C.navy} size={36} />;

const Lbl: React.FC<{children: React.ReactNode; size?: number; col?: string}> = ({children, size = 30, col = '#6B5F7A'}) => (
  <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: size, color: col}}>{children}</div>
);
/** Doigt qui tape (geste à l'écran). */
const Doigt: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const f = useCurrentFrame();
  const press = interpolate(f, [at - 6, at, at + 8], [0, 1, 0], clamp);
  const ring = interpolate(f, [at, at + 14], [0, 1], clamp);
  return (
    <>
      {f >= at && f < at + 14 ? <div style={{position: 'absolute', left: x - 60 * ring, top: y - 60 * ring, width: 120 * ring, height: 120 * ring,
        borderRadius: '50%', border: `6px solid ${C.yel}`, opacity: 1 - ring}} /> : null}
      <div style={{position: 'absolute', left: x - 10, top: y + 10 - press * 14, width: 90, height: 150, borderRadius: '45px 45px 30px 30px',
        background: '#FFD9B5', border: `7px solid ${INK}`, transform: 'rotate(-18deg)', transformOrigin: '50% 0%'}} />
    </>
  );
};
/** Pastille d'étape « 1 · … ». */
const Etape: React.FC<{n: number; txt: string}> = ({n, txt}) => (
  <>
    <Serie />
    <Headline y={225} size={76} words={[{t: `${n} ·`, c: C.green}, ...txt.split(' ')]} stagger={1} />
  </>
);


const OR = '#F08A24';
/** Paquet cadeau original (dessin vectoriel) avec étiquette de prix. */
const Cadeau: React.FC<{x: number; y: number; w: number; h: number; col: string; rub: string; prix?: string; rot?: number; at?: number}> = (
  {x, y, w, h, col, rub, prix, rot = 0, at = -99},
) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const instant = useInstant();
  const s = instant && at <= 0 ? 1 : spring({frame: f - at, fps, config: {damping: 11, stiffness: 150}});
  if (s <= 0.001) return null;
  return (
    <svg width={w + 60} height={h + 110} viewBox={`-30 -80 ${w + 60} ${h + 110}`} style={{position: 'absolute', left: x - w / 2 - 30, top: y - h - 80 - (1 - s) * 520,
      transform: `rotate(${rot + (1 - s) * 14}deg)`, filter: 'drop-shadow(0 16px 14px rgba(0,0,0,0.4))'}}>
      <rect x={0} y={0} width={w} height={h} rx={12} fill={col} stroke={INK} strokeWidth={8} />
      <rect x={w * 0.62} y={4} width={w * 0.38 - 4} height={h - 8} fill="rgba(0,0,0,0.13)" />
      <rect x={w / 2 - 15} y={4} width={30} height={h - 8} fill={rub} />
      <rect x={-10} y={-8} width={w + 20} height={34} rx={9} fill={col} stroke={INK} strokeWidth={8} />
      <rect x={w / 2 - 15} y={-4} width={30} height={26} fill={rub} />
      <path d={`M ${w / 2} -8 C ${w / 2 - 70} -80, ${w / 2 - 90} -6, ${w / 2} -8 C ${w / 2 + 70} -80, ${w / 2 + 90} -6, ${w / 2} -8 Z`} fill={rub} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {prix ? (
        <g transform={`translate(${w / 2} ${h * 0.6})`}>
          <rect x={-62} y={-30} width={124} height={60} rx={14} fill={C.cream} stroke={INK} strokeWidth={6} />
          <text x={0} y={15} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={44} fill={INK}>{prix}</text>
        </g>
      ) : null}
    </svg>
  );
};
const CATS: [string, string, number][] = [['Courses', '320 €', 0.6], ['Transport', '120 €', 0.45], ['Loisirs', '80 €', 0.3]];
const Barre: React.FC<{k: number; col: string}> = ({k, col}) => (
  <div style={{marginTop: 6, height: 22, background: '#E6E0D4', borderRadius: 12, overflow: 'hidden'}}>
    <div style={{width: `${k * 100}%`, height: '100%', background: col, borderRadius: 12}} /></div>
);
const EcranCat: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const a = t0 + 34;
  const val = Math.round(interpolate(f, [a, a + 22], [0, 150], clamp));
  const on = f >= t0;
  return (
    <>
      <div style={{whiteSpace: 'nowrap'}}><Lbl size={30} col={INK}>Repères par catégorie</Lbl></div>
      <div style={{marginTop: 18, background: 'white', border: `5px solid ${on ? C.green : '#DCD3C2'}`, borderRadius: 22, padding: '12px 18px'}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, color: INK}}>Cadeaux</div>
        <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 110, lineHeight: 1, color: C.greenD, whiteSpace: 'nowrap'}}>{f < a ? (Math.floor(f / 7) % 2 ? '|' : '\u00a0') : `${val} €`}</div>
      </div>
      {CATS.map(([n, v, k]) => (
        <div key={n} style={{marginTop: 20, opacity: 0.75}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Lbl size={28}>{n}</Lbl><Lbl size={28} col={INK}>{v}</Lbl></div>
          <Barre k={k} col={C.green} />
        </div>
      ))}
      <div style={{marginTop: 20, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
const ACHATS: [string, number][] = [['Parfum', 45], ['Jeu', 38], ['Pull', 52]];
const EcranListe: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const at = (i: number) => t0 + 8 + i * 18;
  const tot = ACHATS.reduce((s, [, v], i) => s + (f >= at(i) ? v : 0), 0);
  return (
    <>
      <Lbl size={34} col={INK}>Cadeaux · décembre</Lbl>
      {ACHATS.map(([n, v], i) => {
        const k = interpolate(f, [at(i), at(i) + 6], [0, 1], clamp);
        return (
          <div key={n} style={{marginTop: 18, background: 'white', border: `4px solid ${C.green}`, borderRadius: 18, padding: '10px 18px', display: 'flex',
            justifyContent: 'space-between', opacity: k, transform: `translateX(${(1 - k) * 120}px)`}}>
            <Lbl size={38} col={INK}>{n}</Lbl><Lbl size={38} col={INK}>{v} €</Lbl></div>
        );
      })}
      <div style={{marginTop: 26}}><Lbl size={28}>Déjà noté</Lbl></div>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 108, lineHeight: 1, color: INK, whiteSpace: 'nowrap'}}>{tot} €</div>
      <Barre k={tot / 150} col={tot > 120 ? OR : C.green} />
      <div style={{marginTop: 8}}><Lbl size={26}>sur 150 €</Lbl></div>
    </>
  );
};
const EcranAlerte: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const k = spring({frame: f - t0 - 12, fps: FPS, config: {damping: 10, stiffness: 180}});
  const shake = f > t0 + 12 && f < t0 + 30 ? Math.sin(f * 2.2) * 5 : 0;
  const r = useAt(3, 4, '15 €') - 14;
  const big = spring({frame: f - r, fps: FPS, config: {damping: 9, stiffness: 150}});
  return (
    <>
      <div style={{background: OR, border: `5px solid ${INK}`, borderRadius: 22, padding: '14px 18px', transform: `translate(${shake}px, ${(1 - k) * -200}px) scale(${0.8 + 0.2 * k})`, opacity: Math.min(1, k * 2)}}>
        <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, lineHeight: 1.1, whiteSpace: 'nowrap', color: 'white', textShadow: '0 3px 0 rgba(0,0,0,0.35)'}}>Alerte Cadeaux</div>
        <Lbl size={25} col="white">Tu approches de ton repère.</Lbl>
      </div>
      <div style={{marginTop: 24}}><Lbl size={30}>135 € sur 150 €</Lbl></div>
      <Barre k={0.9} col={OR} />
      <div style={{marginTop: 26, opacity: Math.min(1, big * 2), transform: `scale(${0.6 + 0.4 * big})`, transformOrigin: '0 50%'}}>
        <Lbl size={38} col={INK}>Il te reste</Lbl>
        <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 190, lineHeight: 0.95, color: C.greenD, whiteSpace: 'nowrap'}}>15 €</div>
      </div>
      <div style={{marginTop: 14, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
/** Chaussette de Noël (gag). */
const Chaussette: React.FC<{x: number; y: number; s: number; col: string; flip?: boolean; at: number}> = ({x, y, s, col, flip, at}) => {
  const f = useCurrentFrame();
  const k = spring({frame: f - at, fps: FPS, config: {damping: 9, stiffness: 130}});
  if (f < at) return null;
  return (
    <svg width={300 * s} height={380 * s} viewBox="-20 -20 300 380" style={{position: 'absolute', left: x - 150 * s, top: y - 190 * s,
      transform: `scale(${(flip ? -1 : 1) * k}, ${k}) rotate(${Math.sin(f / 7) * 6}deg)`, filter: 'drop-shadow(0 18px 14px rgba(0,0,0,0.45))'}}>
      <path d="M40 60 L170 60 L170 200 C230 215 262 250 250 290 C240 325 190 330 130 322 C60 312 40 280 40 230 Z" fill={col} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {[105, 150, 195].map((yy, i) => <path key={yy} d={`M45 ${yy} l20 -16 l20 16 l20 -16 l20 16 l20 -16 l20 16`} fill="none" stroke={i % 2 ? C.yel : 'white'} strokeWidth={9} />)}
      <path d="M205 232 C245 240 258 262 248 290 C240 318 215 324 195 325 Z" fill={C.cream} stroke={INK} strokeWidth={7} />
      <rect x={26} y={14} width={158} height={56} rx={20} fill={C.cream} stroke={INK} strokeWidth={9} />
    </svg>
  );
};
// ===================================== scènes =====================================
const AHook: React.FC = () => {
  const p = useTalk(0, 0);
  const f = useCurrentFrame();
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.07, y: 20}, {f: 150, z: 1.0}]} hand={1.4}>
        <AppartFond tint="#3A1430" />
        <Layer d={1}>
          <Hero speak={p}><P1 x={285} y={900} w={390} expr={f > 45 ? 'shock' : 'worry'} talk={p} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={800} />
        <Layer d={0.5}>
          <Cadeau x={640} y={1270} w={230} h={170} col="#D83A4E" rub={C.yel} prix="45 €" />
          <Cadeau x={860} y={1270} w={170} h={210} col="#2A9D8F" rub="#FFF1D6" prix="38 €" />
          <Cadeau x={745} y={1062} w={250} h={130} col="#6C4AC8" rub={C.cyan} prix="52 €" rot={-3} at={-99} />
          <Cadeau x={720} y={930} w={150} h={110} col="#F08A24" rub="white" prix="?" rot={4} at={34} />
          <Cadeau x={905} y={1050} w={120} h={100} col={C.yel} rub="#D83A4E" prix="?" rot={-5} at={64} />
          <Cadeau x={745} y={812} w={120} h={80} col="#E85DA0" rub={C.yel} prix="?" rot={-7} at={88} />
        </Layer>
        <Layer d={0.12}>
          <Serie />
          <Headline y={230} size={90} words={['Noël', 'dans', {t: '8 jours.', c: C.yel}, '\n', "T'en", 'es', 'à', {t: 'combien ?', c: C.green}]} stagger={1} />
          <Txt y={455} size={46}>en cadeaux… sans tricher.</Txt>
          <Txt y={530} size={34} col={C.cyan}>{ENVOIE}</Txt>
        </Layer>
      </Cam>
    </Instant.Provider>
  );
};

const AGeste: React.FC<{si: number; n: number; txt: string; ecran: 'cat' | 'liste' | 'alerte'}> = ({si, n, txt, ecran}) => {
  const t0 = useAt(si, si + 1) + 8;
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 6}, {f: 120, z: 1.06, x: -6}]}>
      <AppartFond tint={ecran === 'cat' ? '#14305A' : ecran === 'liste' ? '#2A1A4A' : '#4A2410'} />
      <Layer d={1}>
        <Hero dim><P1 x={170} y={1000} w={260} expr={ecran === 'alerte' ? 'shock' : ecran === 'liste' ? 'neutral' : 'happy'} look={1} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={420} />
      <Layer d={0.12}>
        <Etape n={n} txt={txt} />
        <AppPhone x={600} y={370} w={460} rot={n === 2 ? 2 : -3} delay={2}>
          {ecran === 'cat' ? <EcranCat t0={t0} /> : ecran === 'liste' ? <EcranListe t0={t0} /> : <EcranAlerte t0={t0} />}
        </AppPhone>
        {ecran === 'cat' ? <Doigt x={775} y={665} at={t0 + 30} /> : null}
      </Layer>
    </Cam>
  );
};

const AResultat: React.FC = () => {
  const p = useTalk(4, 5);
  const sock = useAt(4, 5, 'chaussettes.');
  const sock2 = useAt(4, 5, 'TRÈS');
  return (
    <Cam keys={[{f: 0, z: 1.08, y: 20}, {f: 130, z: 1.0}]} hand={1.2}>
      <AppartFond tint="#123A2A" />
      <Layer d={1}>
        <Hero speak={p}><P1 x={540} y={850} w={380} expr="happy" talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={760} />
      <Layer d={0.12}>
        <Serie />
        <Big y={225} size={180} delay={0} col={C.green} sub="pour le cadeau de Maman">15 €</Big>
        <Chaussette x={215} y={790} s={0.95} col="#D83A4E" at={sock} />
        <Chaussette x={845} y={790} s={0.95} col="#2A9D8F" flip at={sock2} />
      </Layer>
    </Cam>
  );
};

const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: len, z: 1.0}]}>
      <AppartFond tint="#3A1430" />
      <Layer d={1}>
        <Hero dim><P1 x={300} y={900} w={370} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.5}>
        <Cadeau x={640} y={1270} w={230} h={170} col="#D83A4E" rub={C.yel} prix="45 €" />
        <Cadeau x={860} y={1270} w={170} h={210} col="#2A9D8F" rub="#FFF1D6" prix="38 €" />
        <Cadeau x={745} y={1062} w={250} h={130} col="#6C4AC8" rub={C.cyan} prix="52 €" rot={-3} />
      </Layer>
      <Layer d={0.12}>
        <Serie />
        <Headline y={230} size={84} stagger={1} words={['Et', 'toi,', "t'en", 'es', 'à', '\n', {t: 'combien ?', c: C.green}]} />
        <Txt y={430} size={46} col={C.yel}>Réponds en euros.</Txt>
        {f >= end ? (
          <>
            <Txt y={505} size={34} col={C.cyan}>{ENVOIE}</Txt>
            <EndCard y={565} note="Essaie-le : lien en bio · montants d'exemple" />
          </>
        ) : null}
      </Layer>
    </Cam>
  );
};

type EpP = {durations: number[]; audio?: string; lines?: Line[]; mouth?: number[]};
const starts0 = (durations: number[]) => {
  const s: number[] = [];
  durations.reduce((a, d) => { s.push(a); return a + Math.round(d * FPS); }, 0);
  return s;
};

export const A_DURATIONS = [5.16, 3.21, 2.94, 4.14, 4.6, 4.8];

export const BudgetLoyer30sEp2: React.FC<EpP> = ({durations, audio, lines = [], mouth}) => {
  useFonts2();
  const fr = useCurrentFrame();
  const starts = starts0(durations);
  const last = Math.round(durations[5] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <Mouth.Provider value={mouth ? (mouth[fr] ?? 0) : null}>
        <AbsoluteFill style={{background: '#0A0E2C'}}>
          <Scenes2 durations={durations} trans={['cut', 'whip', 'whip', 'whip', 'zoom', 'iris']} scenes={[
            <AHook />,
            <AGeste si={1} n={1} txt="Ton repère Cadeaux." ecran="cat" />,
            <AGeste si={2} n={2} txt="Chaque cadeau noté." ecran="liste" />,
            <AGeste si={3} n={3} txt="L'alerte, avant." ecran="alerte" />,
            <AResultat />, <AFin len={last} />,
          ]} />
          <Flash at={starts.slice(1)} />
          <Subs lines={lines} y={1300} names={{p1: 'Toi'}} />
          <Grade warm="#A8FFD0" leak="#20E388" />
          {audio ? <Audio src={staticFile(audio)} /> : null}
        </AbsoluteFill>
      </Mouth.Provider>
    </LinesCtx.Provider>
  );
};
