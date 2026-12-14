// 15 déc. 2026 · « BudgetLoyer en 30 s · ép. 1 » (série 4, 100 % marque, décision du propriétaire du 14 déc. 2026).
// Modèle de la série (archivé dans series/budgetloyer/ep01/) : accroche « problème » dès l'image 0, la fonctionnalité en
// 3 gestes sur un téléphone BudgetLoyer reconstruit en motion design (`AppPhone`, écrans `EcranSaisie`, `EcranReste`,
// `EcranRepere`), le résultat concret, la question finale + carte de fin. DA 2.5D (src/bl2/), voix ElevenLabs.
// Découpage, voix, musique : episodes/2026-12-15.py (A, A_PROPS, music_a).
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant, Mouth, useInstant} from '../bl/anim';
import {P1} from '../bl/persos';
import {Big, C, Cam, Chip, DISPLAY, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Note2, Scenes2, Subs, useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond} from '../bl2/decors2';

const FPS = 30;
const SERIE = 'BUDGETLOYER EN 30 S · ÉP. 1';
const ENVOIE = 'Envoie ça au pote qui est à sec le 15.';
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

// ---- téléphone BudgetLoyer reconstruit en motion design --------------------------------------------------------
const INK = '#16121F';
export const AppPhone: React.FC<{x: number; y: number; w?: number; rot?: number; delay?: number; children: React.ReactNode}> = (
  {x, y, w = 520, rot = -3, delay = 0, children},
) => {
  const f = useCurrentFrame();
  const s = usePop(delay);
  const h = w * 1.9;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y + (1 - s) * 260, width: w, height: h, opacity: Math.min(1, s * 2),
      transform: `rotate(${rot + Math.sin(f / 26) * 0.6}deg) scale(${0.85 + 0.15 * s})`, transformOrigin: '50% 60%',
      filter: 'drop-shadow(-6px -5px 0 #FFD9A0AA) drop-shadow(14px 34px 30px rgba(0,0,0,0.55))'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: w * 0.12, background: 'linear-gradient(160deg, #3A3150, #17121F)',
        border: `8px solid ${INK}`}} />
      <div style={{position: 'absolute', left: w * 0.05, right: w * 0.05, top: w * 0.07, bottom: w * 0.07, borderRadius: w * 0.08,
        background: C.cream, overflow: 'hidden', border: `4px solid ${INK}`}}>
        <div style={{height: w * 0.2, background: `linear-gradient(180deg, ${C.green}, ${C.greenD})`, display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: 12}}>
          <Img src={staticFile('logo.png')} style={{width: w * 0.11, height: w * 0.11}} />
          <span style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: w * 0.075, color: 'white', textShadow: '0 3px 0 #0A7A46'}}>BudgetLoyer</span>
        </div>
        <div style={{position: 'relative', padding: `${w * 0.05}px ${w * 0.06}px`}}>{children}</div>
      </div>
      {/* reflet qui glisse */}
      <div style={{position: 'absolute', inset: 0, borderRadius: w * 0.12, pointerEvents: 'none',
        background: `linear-gradient(115deg, transparent ${30 + ((f * 0.8) % 80) - 20}%, rgba(255,255,255,0.18) ${40 + ((f * 0.8) % 80) - 20}%, transparent ${50 + ((f * 0.8) % 80) - 20}%)`}} />
    </div>
  );
};
const Lbl: React.FC<{children: React.ReactNode; size?: number; col?: string}> = ({children, size = 30, col = '#6B5F7A'}) => (
  <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: size, color: col}}>{children}</div>
);
const Champ: React.FC<{label: string; val: string; at: number; on?: boolean}> = ({label, val, at, on}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(val.length, Math.floor((f - at) / 2)));
  const shown = val.slice(0, n);
  return (
    <div style={{marginBottom: 18}}>
      <Lbl size={26}>{label}</Lbl>
      <div style={{marginTop: 6, background: 'white', border: `4px solid ${on ? C.green : '#DCD3C2'}`, borderRadius: 16, padding: '8px 18px',
        fontFamily: 'Inter', fontWeight: 900, fontSize: 40, color: INK, minHeight: 52}}>
        {shown}{f >= at && n < val.length && Math.floor(f / 6) % 2 ? '|' : ''}
      </div>
    </div>
  );
};
const EcranSaisie: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const tap = t0 + 62;
  const pressed = f >= tap && f < tap + 8;
  const ok = f >= tap + 8;
  return (
    <>
      <Lbl size={34} col={INK}>Nouvelle dépense</Lbl>
      <div style={{height: 14}} />
      <Champ label="Date" val="15/12" at={t0} on={f >= t0 && f < t0 + 20} />
      <Champ label="Catégorie" val="Courses" at={t0 + 18} on={f >= t0 + 18 && f < t0 + 40} />
      <Champ label="Montant" val="18,40 €" at={t0 + 40} on={f >= t0 + 40 && f < tap} />
      <div style={{marginTop: 10, background: ok ? C.greenD : C.green, borderRadius: 20, padding: '14px 0', textAlign: 'center',
        fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, color: 'white', transform: `scale(${pressed ? 0.93 : 1})`,
        boxShadow: `0 6px 0 ${C.greenD}`}}>{ok ? '✓ Ajoutée' : 'Ajouter'}</div>
    </>
  );
};
const EcranReste: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [t0, t0 + 30], [0, 1], clamp);
  return (
    <>
      <Lbl size={30}>Décembre</Lbl>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: INK, marginTop: 4, whiteSpace: 'nowrap'}}>Il te reste ce mois</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, lineHeight: 1.05, color: C.greenD}}>{Math.round(312 * k)} €</div>
      {[['Revenus', 1, C.green], ['Dépenses', 0.78, C.red]].map(([n, v, c]) => (
        <div key={n as string} style={{marginTop: 18}}>
          <Lbl size={26}>{n as string}</Lbl>
          <div style={{marginTop: 6, height: 28, background: '#E6E0D4', borderRadius: 14, overflow: 'hidden'}}>
            <div style={{width: `${(v as number) * k * 100}%`, height: '100%', background: c as string, borderRadius: 14}} />
          </div>
        </div>
      ))}
      <div style={{marginTop: 24, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
const EcranRepere: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [t0, t0 + 24], [0, 1], clamp);
  return (
    <>
      <Lbl size={30}>Prévisions</Lbl>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: INK, marginTop: 4, lineHeight: 1.05}}>Repère du jour<br />jusqu'à la paie</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 140, lineHeight: 1.05, color: C.greenD}}>{Math.round(24 * k)} €</div>
      <div style={{whiteSpace: 'nowrap'}}><Lbl size={26} col={INK}>par jour · encore 13 jours</Lbl></div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 18}}>
        {Array.from({length: 14}, (_, i) => {
          const d = 15 + i, on = f >= t0 + 10 + i * 2;
          return <div key={i} style={{width: 52, height: 46, borderRadius: 10, background: d === 28 ? C.yel : on ? C.green : '#E6E0D4',
            color: d === 28 ? INK : 'white', fontFamily: 'Inter', fontWeight: 900, fontSize: 22, display: 'flex', alignItems: 'center',
            justifyContent: 'center', border: `3px solid ${d === 15 ? INK : 'transparent'}`}}>{d}</div>;
        })}
      </div>
      <div style={{marginTop: 10, textAlign: 'center'}}><Lbl size={22}>paie le 28 · montants d'exemple</Lbl></div>
    </>
  );
};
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

// ===================================== scènes =====================================
const AHook: React.FC = () => {
  const p = useTalk(0, 0);
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.06, y: 20}, {f: 200, z: 1.0}]}>
        <AppartFond tint="#14305A" />
        <Layer d={1}>
          <Hero speak={p}><P1 x={300} y={900} w={400} expr="worry" talk={p} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={820} />
        <Layer d={0.12}>
          <Serie />
          <Headline y={230} size={84} words={['On', 'est', 'le', {t: '15.', c: C.yel}, '\n', 'Ta', 'paie', 'tombe', 'le', {t: '28.', c: C.green}]} stagger={1} />
          <Txt y={445} size={50}>Il te reste combien… <span style={{color: C.yel}}>par jour ?</span></Txt>
          <Txt y={525} size={34} col={C.cyan}>{ENVOIE}</Txt>
        </Layer>
        <Layer d={0.5}>
          <div style={{position: 'absolute', left: 640, top: 720, width: 300, height: 330, borderRadius: 26, background: C.cream,
            border: `8px solid ${INK}`, transform: 'rotate(5deg)', boxShadow: '0 20px 30px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
            <div style={{height: 80, background: C.red, color: 'white', fontFamily: DISPLAY, fontWeight: 800, fontSize: 48, textAlign: 'center',
              lineHeight: '86px'}}>DÉCEMBRE</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 170, color: INK, textAlign: 'center', lineHeight: '230px'}}>15</div>
          </div>
        </Layer>
      </Cam>
    </Instant.Provider>
  );
};

const AGeste: React.FC<{si: number; n: number; txt: string; ecran: 'saisie' | 'reste' | 'repere'}> = ({si, n, txt, ecran}) => {
  const t0 = useAt(si, si + 1) + 18;
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 6}, {f: 150, z: 1.05, x: -6}]}>
      <AppartFond tint={ecran === 'saisie' ? '#14305A' : ecran === 'reste' ? '#123A2A' : '#2A1A4A'} />
      <Layer d={1}>
        <Hero dim><P1 x={170} y={1000} w={260} expr={ecran === 'repere' ? 'happy' : 'neutral'} look={1} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={420} />
      <Layer d={0.12}>
        <Etape n={n} txt={txt} />
        <AppPhone x={600} y={370} w={460} rot={n === 2 ? 2 : -3} delay={2}>
          {ecran === 'saisie' ? <EcranSaisie t0={t0} /> : ecran === 'reste' ? <EcranReste t0={t0} /> : <EcranRepere t0={t0} />}
        </AppPhone>
        {ecran === 'saisie' ? <Doigt x={640} y={1010} at={t0 + 62} /> : null}
      </Layer>
    </Cam>
  );
};

const AResultat: React.FC = () => {
  const p = useTalk(4, 5);
  const big = useAt(4, 5);
  return (
    <Cam keys={[{f: 0, z: 1.08, y: 20}, {f: 140, z: 1.0}]} hand={1.2}>
      <AppartFond tint="#123A2A" />
      <Layer d={1}>
        <Hero speak={p}><P1 x={540} y={830} w={400} expr="happy" talk={p} wave={!p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={760} />
      <Layer d={0.12}>
        <Serie />
        <Big y={225} size={170} delay={big} col={C.green} sub="par jour, pendant 13 jours">24 €</Big>
        <Txt y={560} size={46} col={C.yel}>Du 15 au 28 : ça tient.</Txt>
      </Layer>
    </Cam>
  );
};

const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 66;
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: len, z: 1.0}]}>
      <AppartFond tint="#14305A" />
      <Layer d={1}>
        <Hero dim><P1 x={540} y={900} w={360} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Serie />
        <Headline y={225} size={70} stagger={2} words={['Et', 'toi,', 'il', 'te', 'reste', '\n', {t: 'combien', c: C.yel}, {t: 'par', c: C.yel}, {t: 'jour ?', c: C.yel}]} />
        <Txt y={430} size={42} col={C.green}>Réponds en euros.</Txt>
        {f >= end ? (
          <>
            <Txt y={500} size={32} col={C.cyan}>{ENVOIE}</Txt>
            <EndCard y={560} note="Essaie-le : lien en bio · montants d'exemple" />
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

export const A_DURATIONS = [9.5, 4.9, 4.8, 5.2, 4.8, 5.6];

export const BudgetLoyer30sEp1: React.FC<EpP> = ({durations, audio, lines = [], mouth}) => {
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
            <AGeste si={1} n={1} txt="Tu notes ta dépense." ecran="saisie" />,
            <AGeste si={2} n={2} txt="Il te reste ce mois." ecran="reste" />,
            <AGeste si={3} n={3} txt="Ton repère du jour." ecran="repere" />,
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
