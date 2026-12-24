// 25 déc. 2026 · « BudgetLoyer en 30 s · ép. 6 » : Monsieur Découvert arrive le jour de Noël et veut claquer l'argent de Noël (objectif d'épargne).
// Modèle : 2026-12-23.tsx (ép. 5). Nouveaux : `Enveloppe` (l'argent de Noël), écrans `EcranObjectif`, `EcranRanger`, `EcranBarre`.
// Découpage, voix, musique : episodes/2026-12-25.py.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant, Mouth, useInstant} from '../bl/anim';
import {Decouvert, P1} from '../bl/persos';
import {C, Cam, Chip, DISPLAY, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Scenes2, Subs, useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond} from '../bl2/decors2';
import {AppPhone} from './2026-12-15';

const FPS = 30;
const SERIE = 'BUDGETLOYER EN 30 S · ÉP. 6';
const ENVOIE = 'Envoie ça au pote qui a déjà tout claqué.';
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




// ---- décor : l'entrée de l'appart, porte ouverte sur la neige ------------------------------------------------------
const OR = '#F08A24';
const PX = 330, PW = 640, PY = 600, PH = 700;   // ouverture de la porte
/** Mur, porte et neige. `open` : 1 = grande ouverte, 0 = fermée. Les enfants sont dehors, dans l'ouverture. */
const Entree: React.FC<{open?: number; children?: React.ReactNode; jour?: string; complet?: number}> = ({open = 1, children, jour = '25', complet = 0}) => {
  const f = useCurrentFrame();
  return (
    <>
      <Layer d={0.5}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#3B2A78 0%,#4A3590 45%,#33235F 100%)'}} />
        {Array.from({length: 13}, (_, i) => <div key={i} style={{position: 'absolute', left: -120 + i * 110, top: -100, width: 46, height: 1500, background: 'rgba(255,255,255,0.035)'}} />)}
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, overflow: 'hidden', background: 'linear-gradient(180deg,#0B1440,#25408A 78%,#DCE8FF 79%)'}}>
          <div style={{position: 'absolute', left: 60, top: 50, width: 84, height: 84, borderRadius: 42, background: '#FFF3C8', boxShadow: '0 0 60px #FFF3C888'}} />
          {Array.from({length: 34}, (_, i) => {
            const x = (i * 97) % PW, v = 2 + (i % 4), y = (i * 131 + f * v) % PH;
            return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 14 + i) * 12, top: y, width: 8 + (i % 3) * 5, height: 8 + (i % 3) * 5, borderRadius: 20, background: 'white', opacity: 0.85}} />;
          })}
        </div>
      </Layer>
      <div style={{position: 'absolute', inset: 0, clipPath: open < 1 ? `inset(0 ${1080 - PX - PW}px 0 ${PX}px)` : undefined}}><Layer d={1}>{children}</Layer></div>
      <Layer d={0.5}>
        {/* battant */}
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, perspective: 1400, overflow: 'visible'}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg,#8A4E2C,#B8703F 55%,#8A4E2C)', border: `12px solid ${INK}`, boxSizing: 'border-box',
            transformOrigin: '100% 50%', transform: `scaleX(${1 - open * 0.9})`}}>
            <div style={{position: 'absolute', left: 60, right: 60, top: 50, height: 230, border: '9px solid rgba(0,0,0,0.25)', borderRadius: 16}} />
            <div style={{position: 'absolute', left: 60, right: 60, top: 340, height: 270, border: '9px solid rgba(0,0,0,0.25)', borderRadius: 16}} />
            {open < 0.3 ? <div style={{position: 'absolute', left: 28, top: 320, width: 40, height: 40, borderRadius: 20, background: C.yel, border: `7px solid ${INK}`}} /> : null}
          </div>
        </div>
        {/* cadre de porte et sol */}
        <div style={{position: 'absolute', left: PX - 34, top: PY - 34, width: PW + 68, height: PH + 34, border: `34px solid #E9D3AE`, borderBottom: 'none', boxSizing: 'border-box', outline: `8px solid ${INK}`}} />
        <div style={{position: 'absolute', left: -300, top: PY + PH, width: 1700, height: 900, background: 'linear-gradient(180deg,#6B4030,#3E2420)', borderTop: `12px solid ${INK}`}} />
        <div style={{position: 'absolute', left: PX + 40, top: PY + PH + 26, width: PW - 80, height: 80, borderRadius: 40, background: '#7A3A5A', border: `8px solid ${INK}`}} />
        {/* éphéméride */}
        <div style={{display: jour ? 'block' : 'none', position: 'absolute', left: 74, top: 630, width: 178, height: 200, background: C.cream, border: `8px solid ${INK}`, borderRadius: 14, overflow: 'hidden', textAlign: 'center', transform: 'rotate(-4deg)', boxShadow: '0 12px 16px rgba(0,0,0,0.4)'}}>
          <div style={{background: C.red, color: 'white', fontFamily: DISPLAY, fontWeight: 800, fontSize: 36, lineHeight: '50px'}}>DÉC.</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 124, lineHeight: '136px', color: INK}}>{jour}</div>
        </div>
      </Layer>
      {complet ? <Layer d={0.5}><div style={{position: 'absolute', left: PX + 90, top: PY + 190, width: PW - 180, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 96,
        lineHeight: '130px', background: C.cream, color: C.red, border: `12px solid ${C.red}`, borderRadius: 24, transform: `rotate(-6deg) scale(${complet})`, boxShadow: '0 16px 24px rgba(0,0,0,0.5)'}}>COMPLET</div></Layer> : null}
    </>
  );
};
/** Monsieur Découvert en tenue de réveillon : bonnet rouge entre les cornes (dessin original). */
const Invite: React.FC<{x: number; y: number; w: number; expr: any; talk?: boolean; look?: number; delay?: number; speak?: boolean}> = ({x, y, w, expr, talk, look, delay = 0, speak}) => {
  const f = useCurrentFrame();
  const s = usePop(delay), k = w / 320, by = Math.sin(f / 7 + 13) * 9.6 + (1 - s) * 420;
  return (
    <Hero speak={speak}>
      <Decouvert x={x} y={y} w={w} expr={expr} talk={talk} look={look} delay={delay} label="-20 €" />
      <svg width={220 * k} height={170 * k} viewBox="0 0 220 170" style={{position: 'absolute', left: x - 104 * k, top: y + by - 102 * k, overflow: 'visible', transform: `rotate(${Math.sin(f / 9) * 4}deg)`, transformOrigin: '50% 100%'}}>
        <path d="M28 138 C40 40 96 4 150 20 C196 34 216 70 206 108 L176 138 Z" fill="#E5342B" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={204} cy={106} r={23} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={12} y={122} width={190} height={42} rx={21} fill="white" stroke={INK} strokeWidth={8} />
      </svg>
    </Hero>
  );
};
const Valise: React.FC<{x: number; y: number; s: number; at?: number}> = ({x, y, s, at = -99}) => {
  const f = useCurrentFrame();
  const k = f < at ? 0 : spring({frame: f - at, fps: FPS, config: {damping: 10, stiffness: 160}});
  if (!k) return null;
  return (
    <svg width={260 * s} height={250 * s} viewBox="0 0 260 250" style={{position: 'absolute', left: x - 130 * s, top: y - 250 * s - (1 - k) * 200, overflow: 'visible', filter: 'drop-shadow(0 14px 10px rgba(0,0,0,0.45))'}}>
      <path d="M92 52 V18 H168 V52" fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <rect x={10} y={50} width={240} height={180} rx={22} fill="#7A1426" stroke={INK} strokeWidth={9} />
      <rect x={48} y={52} width={22} height={176} fill="#B8863A" /><rect x={190} y={52} width={22} height={176} fill="#B8863A" />
      <g transform="rotate(-6 130 140)"><rect x={60} y={104} width={140} height={70} rx={10} fill={C.cream} stroke={INK} strokeWidth={6} />
        <text x={130} y={135} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={27} fill={INK}>JUSQU'EN</text>
        <text x={130} y={163} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={29} fill={C.red}>FÉVRIER</text></g>
    </svg>
  );
};
/** L'enveloppe de Noël qui s'ouvre : 50 € de Mamie + 30 € de Tonton (montants d'exemple). */
const Enveloppe: React.FC<{x: number; y: number; s: number; at: number}> = ({x, y, s: sc, at}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = spring({frame: f - at, fps: FPS, config: {damping: 11, stiffness: 170}});
  const rows: [string, number][] = [['Mamie', 50], ['Tonton', 30]];
  return (
    <div style={{position: 'absolute', left: x - 210 * sc, top: y, width: 420 * sc, transform: `rotate(-4deg) scale(${k})`, transformOrigin: '50% 0%',
      background: '#FFF3DA', border: `6px solid ${INK}`, borderRadius: 14, padding: `${16 * sc}px ${26 * sc}px`, boxShadow: '0 16px 20px rgba(0,0,0,0.45)'}}>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 40 * sc, color: C.red, textAlign: 'center'}}>ARGENT DE NOËL</div>
      {rows.map(([n, v], i) => (
        <div key={n} style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Inter', fontWeight: 800, fontSize: 32 * sc, color: INK,
          opacity: f > at + 6 + i * 6 ? 1 : 0}}><span>{n}</span><span>{v} €</span></div>
      ))}
      <div style={{borderTop: `4px dashed ${INK}`, marginTop: 8, paddingTop: 6, display: 'flex', justifyContent: 'space-between', fontFamily: DISPLAY, fontWeight: 800,
        fontSize: 46 * sc, color: C.greenD, opacity: f > at + 22 ? 1 : 0}}><span>TOTAL</span><span>80 €</span></div>
      <div style={{textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: 20 * sc, color: '#6B5F7A'}}>montants d'exemple</div>
    </div>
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
const Barre: React.FC<{k: number; h?: number}> = ({k, h = 34}) => (
  <div style={{height: h, borderRadius: h / 2, background: '#E6E0D4', border: `4px solid ${INK}`, overflow: 'hidden'}}>
    <div style={{width: `${Math.max(0, Math.min(100, k * 100))}%`, height: '100%', background: `linear-gradient(90deg, ${C.green}, ${C.greenD})`}} />
  </div>
);
const EcranObjectif: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const tap = t0 + 80, ok = f >= tap + 6;
  return (
    <>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1}}>Objectif d'épargne</div>
      <div style={{height: 18}} />
      <Champ label="Nom" val="Vacances d'été" at={t0 + 12} on={f >= t0 + 12 && f < t0 + 48} />
      <Champ label="Montant visé" val="400 €" at={t0 + 50} on={f >= t0 + 50 && f < tap} />
      <div style={{marginTop: 10, background: ok ? C.greenD : C.green, borderRadius: 20, padding: '14px 0', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800,
        fontSize: 42, color: 'white', transform: `scale(${f >= tap && f < tap + 6 ? 0.93 : 1})`, boxShadow: `0 6px 0 ${C.greenD}`}}>{ok ? '✓ Objectif créé' : 'Créer'}</div>
      <div style={{marginTop: 22, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
const EcranRanger: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const tap = t0 + 46, ok = f >= tap + 6;
  const k = interpolate(f, [tap + 6, tap + 26], [0, 0.2], clamp);
  return (
    <>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1}}>Vacances d'été</div>
      <Lbl size={26}>objectif : 400 €</Lbl>
      <div style={{height: 16}} />
      <Champ label="Ajouter" val="80 €" at={t0 + 12} on={f >= t0 + 12 && f < tap} />
      <div style={{marginTop: 4, background: ok ? C.greenD : C.green, borderRadius: 20, padding: '14px 0', textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800,
        fontSize: 42, color: 'white', transform: `scale(${f >= tap && f < tap + 6 ? 0.93 : 1})`, boxShadow: `0 6px 0 ${C.greenD}`}}>{ok ? '✓ Rangé' : 'Ranger'}</div>
      <div style={{height: 22}} />
      <Barre k={k} />
      <div style={{marginTop: 18, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
const EcranBarre: React.FC<{t0: number}> = ({t0}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [t0 + 4, t0 + 30], [0, 1], clamp);
  return (
    <>
      <div style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1}}>Vacances d'été</div>
      <div style={{height: 20}} />
      <div style={{textAlign: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 120, color: C.greenD, lineHeight: 1}}>{Math.round(20 * k)} %</div>
      <div style={{height: 16}} />
      <Barre k={0.2 * k} h={44} />
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10}}><Lbl size={30} col={INK}>{Math.round(80 * k)} €</Lbl><Lbl size={30}>400 €</Lbl></div>
      <div style={{marginTop: 20, textAlign: 'center'}}><Lbl size={22}>montants d'exemple</Lbl></div>
    </>
  );
};
// ===================================== scènes =====================================
const AHook: React.FC = () => {
  const p = useTalk(0, 0);
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.06, y: 16}, {f: 70, z: 1.0}, {f: 125, z: 1.05, y: -6}]} hand={1.5}>
        <Entree>
          <Invite x={655} y={830} w={440} expr="happy" talk={p} speak={p} />
        </Entree>
        <Layer d={1}><Valise x={270} y={1395} s={0.94} /></Layer>
        <Scrim h={800} />
        <Layer d={0.12}>
          <Serie />
          <Headline y={226} size={96} words={['80 € pour Noël…', '\n', {t: 'il veut les claquer.', c: C.yel}]} stagger={1} />
          <Txt y={468} size={40} col={C.cyan}>{ENVOIE}</Txt>
        </Layer>
      </Cam>
    </Instant.Provider>
  );
};
const AInvite: React.FC = () => {
  const p = useTalk(1, 1), d = useTalk(1, 2);
  const h = useAt(1, 1, 'demain');
  const f = useCurrentFrame();
  const q = useAt(1, 2);
  return (
    <Cam keys={[{f: 0, z: 1.1, x: -30}, {f: q, z: 1.04, x: -20}, {f: q + 10, z: 1.08, x: 30}, {f: 130, z: 1.04, x: 10}]} hand={1.4}>
      <Entree>
        <Invite x={715} y={850} w={380} expr={f > q ? 'cool' : 'happy'} talk={d} speak={d} look={-1} />
      </Entree>
      <Layer d={1}><Hero speak={p}><P1 x={255} y={890} w={400} expr={f > h ? 'worry' : 'shock'} talk={p} look={1} /></Hero></Layer>
      <Scrim h={620} />
      <Layer d={0.12}>
        <Serie />
        <Headline y={226} size={76} words={f < q ? [{t: 'De Mamie !', c: C.yel}] : [{t: 'Mamie', c: C.red}, 'comprendra.']} stagger={1} delay={f < q ? 0 : q} />
        <Enveloppe x={540} y={430} s={0.9} at={4} />
        <Txt y={346} size={25} col={C.cyan}>Soldes d'hiver annoncés du 6 janv. au 9 févr. (arrêté à paraître ; jds.fr, 22 déc.)</Txt>
      </Layer>
    </Cam>
  );
};
const AGeste: React.FC<{si: number; n: number; txt: string; ecran: 'foyer' | 'commun' | 'parts'}> = ({si, n, txt, ecran}) => {
  const t0 = useAt(si, si + 1);
  const talk = useTalk(si, si + 1);
  const deux = useAt(si, si + 1, ecran === 'foyer' ? 'Vacances' : ecran === 'commun' ? 'Quelle' : 'Bon');
  const f = useCurrentFrame();
  const late = f > deux;
  const off = ecran === 'foyer' ? 0 : ecran === 'commun' ? 0 : 0;
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 6}, {f: 130, z: 1.06, x: -6}]}>
      <AppartFond tint={ecran === 'foyer' ? '#14305A' : ecran === 'commun' ? '#4A1A2A' : '#123A2A'} />
      <Layer d={1}>
        <Invite x={222} y={930} w={330} expr={late ? (ecran === 'parts' ? 'sad' : 'angry') : ecran === 'commun' ? 'shock' : 'worry'} talk={talk} speak={talk} look={1} />
        {ecran === 'parts' ? <Valise x={170} y={1330} s={0.62} at={deux} /> : null}
      </Layer>
      <AppartAvant />
      <Scrim h={420} />
      <Layer d={0.12}>
        <Etape n={n} txt={txt} />
        <AppPhone x={660} y={360} w={465} rot={n === 2 ? 2 : -3} delay={2}>
          {ecran === 'foyer' ? <EcranObjectif t0={t0 + off} /> : ecran === 'commun' ? <EcranRanger t0={t0 + off} /> : <EcranBarre t0={t0 + off} />}
        </AppPhone>
        {ecran === 'foyer' ? <Doigt x={800} y={1010} at={t0 + off + 80} /> : ecran === 'commun' ? <Doigt x={800} y={800} at={t0 + off + 46} /> : null}
      </Layer>
    </Cam>
  );
};
const AResultat: React.FC = () => {
  const p = useTalk(5, 6), d = useTalk(5, 7);
  const c = useAt(5, 6, 'vacances'), q = useAt(5, 7), end = useAt(5, 7, 'solde') + 20;
  const f = useCurrentFrame();
  const open = interpolate(f, [end, end + 7], [0.62, 0], clamp);
  const k = f < c ? 0 : spring({frame: f - c, fps: FPS, config: {damping: 9, stiffness: 200}});
  return (
    <Cam keys={[{f: 0, z: 1.04}, {f: q, z: 1.04, x: -10}, {f: q + 12, z: 1.12, x: 40}, {f: end + 8, z: 1.0}]} hand={1.2}>
      <Entree open={open}>
        <Invite x={560} y={890} w={340} expr="sad" talk={d} speak={d} look={-1} />
      </Entree>
      <Layer d={1}><Hero speak={p}><P1 x={225} y={900} w={370} expr="happy" talk={p} look={1} /></Hero></Layer>
      <Scrim h={560} />
      <Layer d={0.12}>
        <Serie />
        <div style={{transform: `rotate(-3deg) scale(${k})`, transformOrigin: '540px 330px', position: 'absolute', inset: 0}}>
          <Headline y={240} size={124} words={[{t: '80 €', c: C.green}, 'rangés']} stagger={1} /></div>
        {k ? <Txt y={420} size={44} col="white">20 % des vacances. Et lui reste dehors.</Txt> : null}
      </Layer>
    </Cam>
  );
};
const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const p = useTalk(6, 8);
  const end = len - 60;
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: len, z: 1.0}]}>
      <Entree jour={f >= end ? '' : '?'}>
        <Invite x={655} y={f >= end ? 860 : 830} w={f >= end ? 410 : 440} expr="happy" talk={p} speak={p} />
      </Entree>
      <Layer d={1}><Valise x={270} y={1395} s={0.94} /></Layer>
      <Scrim h={900} />
      <Layer d={0.12}>
        <Serie />
        <Headline y={226} size={86} stagger={1} words={['Tu le dépenses…', '\n', {t: 'ou tu le ranges ?', c: C.yel}]} />
        <Txt y={424} size={46} col={C.green}>Réponds en un mot.</Txt>
        {f >= end ? (
          <>
            <Txt y={490} size={34} col={C.cyan}>{ENVOIE}</Txt>
            <EndCard y={548} note="Essaie-le : lien en bio · montants d'exemple" />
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

export const A_DURATIONS = [5.14, 4.03, 4.99, 3.31, 3.18, 5.5, 4.6];

export const BudgetLoyer30sEp6: React.FC<EpP> = ({durations, audio, lines = [], mouth}) => {
  useFonts2();
  const fr = useCurrentFrame();
  const starts = starts0(durations);
  const last = Math.round(durations[6] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <Mouth.Provider value={mouth ? (mouth[fr] ?? 0) : null}>
        <AbsoluteFill style={{background: '#0A0E2C'}}>
          <Scenes2 durations={durations} trans={['cut', 'cut', 'whip', 'whip', 'whip', 'zoom', 'iris']} scenes={[
            <AHook />, <AInvite />,
            <AGeste si={2} n={1} txt="Un objectif." ecran="foyer" />,
            <AGeste si={3} n={2} txt="Tu ranges." ecran="commun" />,
            <AGeste si={4} n={3} txt="Ça avance." ecran="parts" />,
            <AResultat />, <AFin len={last} />,
          ]} />
          <Flash at={starts.slice(1)} />
          <Subs lines={lines} y={1262} names={{p1: 'Toi'}} />
          <Grade warm="#A8FFD0" leak="#20E388" />
          {audio ? <Audio src={staticFile(audio)} /> : null}
        </AbsoluteFill>
      </Mouth.Provider>
    </LinesCtx.Provider>
  );
};
