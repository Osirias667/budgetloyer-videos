// 19 déc. 2026 · « BudgetLoyer en 30 s · ép. 3 » : l'enquête « qui a volé mes 60 € ? » (saisie, recherche, « Il te reste ce mois »).
// Modèle : 2026-12-17.tsx. Nouveaux : `Portefeuille` (vide, avec mouche), `Avis` (fiche « suspect n° 1 »), `Ruban`, `Plot` (indices),
// `Kebab`, écrans `EcranSaisie`, `EcranRecherche`, `EcranReste`. Découpage, voix, musique : episodes/2026-12-19.py.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant, Mouth, useInstant} from '../bl/anim';
import {P1} from '../bl/persos';
import {Big, C, Cam, Chip, DISPLAY, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Scenes2, Subs, useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond} from '../bl2/decors2';
import {AppPhone} from './2026-12-15';

const FPS = 30;
const SERIE = 'BUDGETLOYER EN 30 S · ÉP. 3';
const ENVOIE = 'Envoie ça au pote qui est sorti hier soir.';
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



// ---- accessoires de l'enquête (dessins originaux) ----------------------------------------------------------------
const Ruban: React.FC<{y: number; rot: number}> = ({y, rot}) => (
  <div style={{position: 'absolute', left: -140, top: y, width: 1400, height: 62, background: C.yel, transform: `rotate(${rot}deg)`, display: 'flex',
    alignItems: 'center', whiteSpace: 'nowrap', borderTop: `6px solid ${INK}`, borderBottom: `6px solid ${INK}`, boxShadow: '0 12px 18px rgba(0,0,0,0.4)'}}>
    {Array.from({length: 7}, (_, i) => <span key={i} style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 38, color: INK, marginRight: 34}}>SCÈNE DE DÉPENSE ★</span>)}
  </div>
);
const Plot: React.FC<{x: number; y: number; n: number}> = ({x, y, n}) => (
  <svg width={120} height={110} viewBox="0 0 120 110" style={{position: 'absolute', left: x - 60, top: y - 110, filter: 'drop-shadow(0 10px 8px rgba(0,0,0,0.4))'}}>
    <path d="M32 6 L88 6 L112 102 L8 102 Z" fill={C.yel} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <text x={60} y={78} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={64} fill={INK}>{n}</text>
  </svg>
);
/** Portefeuille ouvert et vide, avec une mouche qui s'en va. */
const Portefeuille: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const f = useCurrentFrame();
  const mx = 190 + Math.sin(f / 9) * 70, my = 20 + Math.cos(f / 6) * 26;
  return (
    <svg width={400 * s} height={380 * s} viewBox="0 -60 400 380" style={{position: 'absolute', left: x - 200 * s, top: y - 320 * s,
      transform: `rotate(${4 + Math.sin(f / 22) * 1.5}deg)`, filter: 'drop-shadow(0 20px 16px rgba(0,0,0,0.45))', overflow: 'visible'}}>
      <path d="M30 120 L370 100 L384 290 Q200 320 22 300 Z" fill="#7A4526" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M44 132 L356 114 L360 176 Q200 190 42 186 Z" fill="#3A2114" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M22 196 Q200 214 376 184 L384 290 Q200 320 22 300 Z" fill="#9A5A32" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M40 214 Q200 230 360 204" fill="none" stroke="#C98A54" strokeWidth={5} strokeDasharray="16 10" />
      <text x={200} y={276} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={72} fill={C.cream}>0 €</text>
      <g transform={`translate(${mx} ${my})`}>
        <ellipse cx={-11} cy={-10} rx={13} ry={8} fill="#CFEFFF" stroke={INK} strokeWidth={3} transform={`rotate(${f % 2 ? 30 : -10} -11 -10)`} />
        <ellipse cx={11} cy={-10} rx={13} ry={8} fill="#CFEFFF" stroke={INK} strokeWidth={3} transform={`rotate(${f % 2 ? -30 : 10} 11 -10)`} />
        <ellipse cx={0} cy={0} rx={15} ry={11} fill={INK} />
      </g>
    </svg>
  );
};
/** Fiche « suspect n° 1 » qui tombe sur l'écran : c'est toi. */
const Avis: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = spring({frame: f - at, fps: FPS, config: {damping: 11, stiffness: 190}});
  const tampon = spring({frame: f - at - 20, fps: FPS, config: {damping: 9, stiffness: 220}});
  return (
    <div style={{position: 'absolute', left: 215, top: 640, width: 620, height: 620, background: '#F6E7C6', border: `10px solid ${INK}`, borderRadius: 14,
      transform: `translateY(${(1 - k) * -900}px) rotate(${-5 * k}deg)`, boxShadow: '0 30px 40px rgba(0,0,0,0.55)', overflow: 'hidden'}}>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 78, textAlign: 'center', color: INK, lineHeight: 1, marginTop: 20}}>SUSPECT N° 1</div>
      <div style={{position: 'absolute', left: 120, top: 112, width: 360, height: 380, background: '#BFD3DE', border: `7px solid ${INK}`, overflow: 'hidden'}}>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 46 + i * 70, height: 4, background: 'rgba(0,0,0,0.18)'}} />)}
        <Instant.Provider value><P1 x={180} y={24} w={300} expr="shock" /></Instant.Provider>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center', fontFamily: 'Inter', fontWeight: 900, fontSize: 38, color: INK}}>Toi, hier soir, 23 h 47</div>
      <div style={{position: 'absolute', left: 66, top: 398, width: 470, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 92, color: C.red,
        border: `10px solid ${C.red}`, borderRadius: 18, lineHeight: '104px', background: 'rgba(246,231,198,0.86)', opacity: Math.min(1, tampon * 2),
        transform: `rotate(-12deg) scale(${2 - tampon})`}}>COUPABLE</div>
    </div>
  );
};
/** Kebab (dessin original) avec étiquette. */
const Kebab: React.FC<{x: number; y: number; s: number; at: number; txt: string; rot?: number; hot?: boolean}> = ({x, y, s, at, txt, rot = 0, hot}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = spring({frame: f - at, fps: FPS, config: {damping: 10, stiffness: 170}});
  return (
    <svg width={220 * s} height={300 * s} viewBox="0 0 220 300" style={{position: 'absolute', left: x - 110 * s, top: y - 150 * s, overflow: 'visible',
      transform: `translateY(${(1 - k) * -420}px) rotate(${rot + Math.sin(f / 10 + x) * 3}deg) scale(${0.7 + 0.3 * k})`, filter: 'drop-shadow(0 16px 12px rgba(0,0,0,0.45))'}}>
      {[[60, 50, '#6FBF4A'], [104, 34, '#E8462E'], [150, 48, '#6FBF4A'], [82, 62, '#B8743C'], [128, 60, '#A5622E']].map(([a, b, c], i) =>
        <ellipse key={i} cx={a as number} cy={b as number} rx={32} ry={25} fill={c as string} stroke={INK} strokeWidth={6} />)}
      <path d="M26 66 Q110 100 194 66 L162 214 Q110 236 58 214 Z" fill="#F0C98A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M40 130 L110 154 L180 130 L162 214 Q110 236 58 214 Z" fill="#F7F3EA" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {[[70, 92], [104, 106], [146, 94]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#C08A4A" />)}
      <rect x={-6} y={232} width={232} height={64} rx={16} fill={hot ? C.yel : C.cream} stroke={INK} strokeWidth={7} />
      <text x={110} y={277} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={40} fill={INK}>{txt}</text>
    </svg>
  );
};
// ---- écrans ------------------------------------------------------------------------------------------------------
const Champ: React.FC<{label: string; val: string; at: number; on?: boolean}> = ({label, val, at, on}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(val.length, Math.floor((f - at) / 2)));
  return (
    <div style={{marginBottom: 18}}>
      <Lbl size={26}>{label}</Lbl>
      <div style={{marginTop: 6, background: 'white', border: `4px solid ${on ? C.green : '#DCD3C2'}`, borderRadius: 16, padding: '8px 18px',
        fontFamily: 'Inter', fontWeight: 900, fontSize: 40, color: INK, minHeight: 52}}>{val.slice(0, n)}{f >= at && n < val.length && Math.floor(f / 6) % 2 ? '|' : ''}</div>
    </div>
  );
};
const EcranSaisie: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const tap = t0 + 112, ok = f >= tap + 6;
  return (
    <>
      <Lbl size={34} col={INK}>Nouvelle dépense</Lbl>
      <div style={{height: 14}} />
      <Champ label="Date" val="18/12" at={t0 + 40} on={f >= t0 + 40 && f < t0 + 70} />
      <Champ label="Catégorie" val="Sorties" at={t0 + 70} on={f >= t0 + 70 && f < t0 + 94} />
      <Champ label="Montant" val="24 €" at={t0 + 96} on={f >= t0 + 94 && f < tap} />
      <div style={{marginTop: 10, background: ok ? C.greenD : C.green, borderRadius: 20, padding: '14px 0', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800,
        fontSize: 42, color: 'white', transform: `scale(${f >= tap && f < tap + 6 ? 0.93 : 1})`, boxShadow: `0 6px 0 ${C.greenD}`}}>{ok ? '✓ Ajoutée' : 'Ajouter'}</div>
      <div style={{marginTop: 22, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
const LIGNES = ['4 déc.', '11 déc.', '15 déc.', '18 déc.'];
const EcranRecherche: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const a = t0 + 34, mot = 'kebab'.slice(0, Math.max(0, Math.floor((f - a) / 5)));
  const at = (i: number) => t0 + 66 + i * 9;
  const n = LIGNES.filter((_, i) => f >= at(i)).length;
  return (
    <>
      <Lbl size={34} col={INK}>Rechercher</Lbl>
      <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 14, background: 'white', border: `5px solid ${C.green}`, borderRadius: 40, padding: '8px 20px'}}>
        <svg width={40} height={40} viewBox="0 0 40 40"><circle cx={17} cy={17} r={11} fill="none" stroke={INK} strokeWidth={5} /><path d="M25 25 L36 36" stroke={INK} strokeWidth={6} strokeLinecap="round" /></svg>
        <span style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 40, color: INK, minHeight: 48}}>{mot}{Math.floor(f / 7) % 2 ? '|' : '\u00a0'}</span>
      </div>
      {LIGNES.map((d, i) => {
        const k = interpolate(f, [at(i), at(i) + 6], [0, 1], clamp);
        return (
          <div key={d} style={{marginTop: 12, background: 'white', border: `4px solid ${i === 3 ? C.yel : '#DCD3C2'}`, borderRadius: 16, padding: '8px 16px', display: 'flex',
            justifyContent: 'space-between', opacity: k, transform: `translateX(${(1 - k) * 120}px)`, whiteSpace: 'nowrap'}}>
            <Lbl size={30}>{d}</Lbl><Lbl size={30} col={INK}>Kebab</Lbl><Lbl size={30} col={INK}>9 €</Lbl></div>
        );
      })}
      <div style={{marginTop: 18, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 60, lineHeight: 1, color: C.red, whiteSpace: 'nowrap', opacity: n ? 1 : 0}}>{n} fois · {n * 9} €</div>
      <div style={{marginTop: 12, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
const EcranReste: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [t0 + 6, t0 + 34], [0, 1], clamp);
  return (
    <>
      <Lbl size={30}>Décembre</Lbl>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: INK, marginTop: 4, whiteSpace: 'nowrap'}}>Il te reste ce mois</div>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, lineHeight: 1.05, color: C.greenD, whiteSpace: 'nowrap'}}>{Math.round(214 * k)} €</div>
      {([['Revenus', 1, C.green], ['Dépenses', 0.86, C.red]] as [string, number, string][]).map(([n, v, c]) => (
        <div key={n} style={{marginTop: 18}}>
          <Lbl size={26}>{n}</Lbl>
          <div style={{marginTop: 6, height: 28, background: '#E6E0D4', borderRadius: 14, overflow: 'hidden'}}>
            <div style={{width: `${v * k * 100}%`, height: '100%', background: c, borderRadius: 14}} /></div>
        </div>
      ))}
      <div style={{marginTop: 24, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
// ===================================== scènes =====================================
const AHook: React.FC = () => {
  const p = useTalk(0, 0);
  const f = useCurrentFrame();
  const toi = useAt(0, 1);
  return (
    <Cam keys={[{f: 0, z: 1.08, y: 20}, {f: 90, z: 1.0}, {f: 138, z: 1.03}, {f: 187, z: 1.0}]} hand={1.5}>
      <Instant.Provider value>
        <AppartFond tint="#14204A" />
        <Layer d={1}>
          <Hero speak={p}><P1 x={285} y={890} w={400} expr={f > 70 ? 'shock' : 'worry'} talk={p} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={800} />
        <Layer d={0.5}>
          <Portefeuille x={755} y={1180} s={0.98} />
          <Plot x={575} y={1290} n={1} /><Plot x={930} y={1290} n={2} />
          <Ruban y={640} rot={-3} />
        </Layer>
        <Layer d={0.12}>
          <Serie />
          <Headline y={228} size={88} words={[{t: '60 €', c: C.yel}, 'ont', 'disparu', '\n', 'hier', 'soir.', {t: 'Qui ?', c: C.red}]} stagger={1} />
          <Txt y={448} size={46}>L'enquête, en 3 gestes.</Txt>
          <Txt y={522} size={34} col={C.cyan}>{ENVOIE}</Txt>
        </Layer>
      </Instant.Provider>
      <Layer d={0.2}><Avis at={toi - 4} /></Layer>
    </Cam>
  );
};
const AGeste: React.FC<{si: number; n: number; txt: string; ecran: 'saisie' | 'recherche' | 'reste'}> = ({si, n, txt, ecran}) => {
  const t0 = useAt(si, si + 1);
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 6}, {f: 120, z: 1.06, x: -6}]}>
      <AppartFond tint={ecran === 'saisie' ? '#14305A' : ecran === 'recherche' ? '#4A1A2A' : '#123A2A'} />
      <Layer d={1}>
        <Hero dim><P1 x={170} y={1000} w={260} expr={ecran === 'recherche' ? 'shock' : ecran === 'saisie' ? 'neutral' : 'happy'} look={1} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={420} />
      <Layer d={0.12}>
        <Etape n={n} txt={txt} />
        <AppPhone x={600} y={370} w={460} rot={n === 2 ? 2 : -3} delay={2}>
          {ecran === 'saisie' ? <EcranSaisie t0={t0} /> : ecran === 'recherche' ? <EcranRecherche t0={t0} /> : <EcranReste t0={t0} />}
        </AppPhone>
        {ecran === 'saisie' ? <Doigt x={640} y={1020} at={t0 + 112} /> : null}
      </Layer>
    </Cam>
  );
};
const KEB: [number, number, number][] = [[166, 486, -4], [402, 498, 2], [638, 498, -2], [874, 486, 4]];
const AResultat: React.FC = () => {
  const p = useTalk(4, 5);
  const q = useAt(4, 5, 'Le quatrième');
  const f = useCurrentFrame();
  return (
    <Cam keys={[{f: 0, z: 1.07, y: 16}, {f: 60, z: 1.0}, {f: 121, z: 1.04}]} hand={1.4}>
      <AppartFond tint="#4A1A2A" />
      <Layer d={1}>
        <Hero speak={p}><P1 x={540} y={800} w={430} expr={f > q ? 'angry' : 'worry'} talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={740} />
      <Layer d={0.12}>
        <Serie />
        {KEB.map(([x, y, r], i) => <Kebab key={i} x={x} y={y} s={0.94} rot={r} at={2 + i * 5} txt={i < 3 ? `n° ${i + 1}` : f > q ? 'un pote ?' : 'n° 4'} hot={i === 3 && f > q} />)}
        <Txt y={676} size={44} col={C.yel}>4 × 9 € = 36 €</Txt>
      </Layer>
    </Cam>
  );
};
const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: len, z: 1.0}]}>
      <AppartFond tint="#14204A" />
      <Layer d={1}>
        <Hero dim><P1 x={285} y={900} w={380} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.5}>
        <Portefeuille x={755} y={1180} s={0.98} />
        <Plot x={575} y={1290} n={1} /><Plot x={930} y={1290} n={2} />
      </Layer>
      <Layer d={0.12}>
        <Serie />
        <Headline y={230} size={84} stagger={1} words={['Ton', 'coupable,', '\n', "c'est", {t: 'quoi ?', c: C.yel}]} />
        <Txt y={430} size={46} col={C.green}>Réponds en un mot.</Txt>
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

export const A_DURATIONS = [6.23, 4.59, 4.44, 2.84, 4.03, 4.9];

export const BudgetLoyer30sEp3: React.FC<EpP> = ({durations, audio, lines = [], mouth}) => {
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
            <AGeste si={1} n={1} txt="Note sur le moment." ecran="saisie" />,
            <AGeste si={2} n={2} txt="Cherche le coupable." ecran="recherche" />,
            <AGeste si={3} n={3} txt="Il te reste…" ecran="reste" />,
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
