// 1er déc. 2026 · DA « cartoon premium 2.5D » (src/bl2/) + voix off de personnages (ElevenLabs par le connecteur).
// A : « Survie · Noël chez la belle-famille · Épisode 2/2 » (suite promise ; histoire inventée, montants d'exemple).
// B : « Les fantômes de Noël · Noël en 4 fois » (format inédit : visite de fantômes-échéances ; FLOA–YouGov, oct. 2026).
// Découpage, voix, musique : episodes/2026-12-01.py (A, A_PROPS, music_a ; B, B_PROPS, music_b).
import React from 'react';
import {AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant, Mouth} from '../bl/anim';
import {Collegue, Decouvert, Fantome, Manette, P1, Sam, Sapin} from '../bl/persos';
import {Option, Roll} from '../bl/ui';
import {Big, C, Cam, Chip, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Note2, Scenes2, Subs, useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond, Echeance, Echeances, SalleAvant, SalleFond} from '../bl2/decors2';

const FPS = 30;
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

const Txt: React.FC<{y: number; size?: number; col?: string; children: React.ReactNode; w?: number}> = (
  {y, size = 44, col = 'white', children, w = 900},
) => (
  <div style={{position: 'absolute', top: y, left: (1080 - w) / 2 - 30, width: w, textAlign: 'center', fontFamily: 'Inter', fontWeight: 900,
    fontSize: size, color: col, lineHeight: 1.15, textShadow: '0 4px 0 rgba(0,0,0,0.65), 0 0 18px rgba(0,0,0,0.5)'}}>{children}</div>
);
const Scrim: React.FC<{h?: number}> = ({h = 720}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h,
    background: 'linear-gradient(180deg, rgba(6,10,30,0.88) 0%, rgba(6,10,30,0.62) 72%, transparent 100%)'}} />
);
const Moins: React.FC<{txt: string; at: number; x?: number; y?: number; col?: string}> = ({txt, at, x = 640, y = 400, col = C.red}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const s = spring({frame: f - at, fps, config: {damping: 9, stiffness: 260}});
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(-8deg) scale(${2.2 - 1.2 * s})`, opacity: Math.min(1, s * 2),
      fontFamily: 'Baloo2', fontWeight: 800, fontSize: 84, color: col, background: 'rgba(255,255,255,0.94)', padding: '0 22px',
      border: `8px solid ${col}`, borderRadius: 22, lineHeight: 1.1}}>{txt}</div>
  );
};
const Narr: React.FC<{talk: boolean; x?: number}> = ({talk, x = 150}) =>
  talk ? <Hero speak rim="#FF9A9A"><Decouvert x={x} y={1150} w={160} expr="happy" talk label="" /></Hero> : null;

// ===================================== A · SURVIE · BELLE-FAMILLE · ÉP. 2/2 =====================================
const ENVOIE_A = 'Envoie ça à ta moitié.';
type PP = {x: number; y: number; w: number; expr?: 'happy' | 'neutral' | 'worry' | 'sad' | 'angry' | 'shock' | 'cool'; talk?: boolean};
const BelleMere: React.FC<PP> = (p) => <Collegue {...p} hair="chignon" hairCol="#8A3A1E" top="#2FA86A" acc="lunettes" seed={81} />;
const BeauPere: React.FC<PP> = (p) => <Collegue {...p} hair="chauve" top="#C23A3A" acc="none" skin={['#E8B48A', '#C8946A']} seed={83} />;
const MamieB: React.FC<PP> = (p) => <Collegue {...p} hair="chignon" hairCol="#ECECF4" top="#7A4AC8" acc="lunettes" skin={['#F2CDB0', '#D8A888']} seed={85} />;

/** Compteur de jeu de la série Survie (même modèle que l'é1). */
const Hud: React.FC<{a: number; b: number; at?: number; jour: string; reste: number; y?: number; x?: number; w?: number; tag?: string;
  col?: string}> = ({a, b, at = 0, jour, reste, y = 255, x = 110, w = 800, tag, col = C.green}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 170, borderRadius: 30, background: 'rgba(10,14,44,0.93)',
    border: `6px solid ${col}`, boxShadow: `0 0 28px ${col}77`, boxSizing: 'border-box', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', padding: '0 30px'}}>
    <div>
      <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 30, color: col, letterSpacing: 2}}>{tag ?? 'IL TE RESTE'}</div>
      <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: w < 600 ? 72 : 88, color: 'white', lineHeight: 1.05}}>
        {a === b ? `${a} €` : <Roll a={a} b={b} f0={at} f1={at + 20} />}
      </div>
    </div>
    {w >= 600 ? (
      <div style={{textAlign: 'right'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 46, color: C.yel}}>{jour}</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 36, color: 'white', marginTop: 6}}>{reste} jours</div>
      </div>
    ) : null}
  </div>
);
const Chalet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg width={260 * s} height={220 * s} viewBox="0 0 260 220" style={{position: 'absolute', left: x, top: y}}>
    <path d="M 10 110 L 130 10 L 250 110 Z" fill="#F4F6FF" stroke="#16121F" strokeWidth={6} />
    <rect x={40} y={100} width={180} height={110} fill="#8A5A3A" stroke="#16121F" strokeWidth={6} />
    <rect x={110} y={140} width={40} height={70} fill="#5A3A1E" stroke="#16121F" strokeWidth={5} />
    <rect x={60} y={125} width={36} height={32} fill={C.yel} stroke="#16121F" strokeWidth={4} />
    <rect x={164} y={125} width={36} height={32} fill={C.yel} stroke="#16121F" strokeWidth={4} />
  </svg>
);
const Cartes: React.FC<{x: number; y: number}> = ({x, y}) => (
  <>
    {['A♥', 'R♠', 'D♦', 'V♣'].map((c, i) => <div key={c} style={{position: 'absolute', left: x + i * 70, top: y, width: 100, height: 140,
      borderRadius: 12, background: 'white', border: '5px solid #16121F', transform: `rotate(${-15 + i * 10}deg)`, fontFamily: 'Baloo2',
      fontWeight: 800, fontSize: 52, color: i % 2 ? '#16121F' : C.red, textAlign: 'center', lineHeight: '140px'}}>{c}</div>)}
  </>
);

const AHook: React.FC = () => {
  const s = useTalk(0, 0), d = useTalk(0, 1);
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.08, y: 30}, {f: 240, z: 1.0}]}>
        <SalleFond />
        <Layer d={1}>
          <Hero speak={s}><Sam x={330} y={820} w={340} expr="happy" talk={s} /></Hero>
          <Hero dim><BeauPere x={560} y={770} w={330} expr="happy" /></Hero>
          <Hero dim={s}><P1 x={830} y={880} w={290} expr="worry" /></Hero>
        </Layer>
        <SalleAvant />
        <Scrim h={760} />
        <Layer d={0.12}>
          <Chip txt="SURVIE · NOËL CHEZ LA BELLE-FAMILLE · ÉP. 2/2" col={C.red} size={32} />
          <Headline y={212} size={72} words={['Chalet', 'à', {t: '120 €', c: C.yel}, '\n', 'ou', 'le', '31', {t: 'à', c: C.cyan}, {t: 'deux ?', c: C.cyan}]}
            stagger={1} />
          <Hud a={378} b={378} jour="26 déc." reste={6} y={415} />
          <Txt y={605} size={42} col={C.yel}>Voici les deux fins. <span style={{fontSize: 28, color: '#CFC8E8'}}>(montants d'exemple)</span></Txt>
          <Txt y={662} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
        </Layer>
        <Narr talk={d} />
      </Cam>
    </Instant.Provider>
  );
};

const AFinA: React.FC = () => {
  const t = useTalk(1, 2), n = useTalk(1, 3);
  const minus = useAt(1, 3, '−120');
  return (
    <Cam keys={[{f: 0, z: 1.12, y: 50}, {f: 250, z: 1.02, y: 10}]}>
      <SalleFond />
      <Layer d={1}>
        <Chalet x={720} y={640} s={1.1} />
        <Hero speak={t}><BeauPere x={360} y={720} w={420} expr="happy" talk={t} /></Hero>
        <Hero dim={t}><P1 x={790} y={900} w={280} expr={t ? 'worry' : 'neutral'} /></Hero>
      </Layer>
      <SalleAvant />
      <Scrim h={720} />
      <Layer d={0.12}>
        <Chip txt="FIN A · LE CHALET" col={C.yel} fg={C.navy} />
        <Hud a={378} b={258} at={minus} jour="26 déc." reste={6} y={235} />
        <Moins txt="−120 €" at={minus} x={600} y={440} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const AFinB: React.FC = () => {
  const s = useTalk(2, 4), n = useTalk(2, 5);
  const minus = useAt(2, 5, '−40');
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 20}, {f: 260, z: 1.08, x: -20}]}>
      <AppartFond tint="#2A1446" />
      <Layer d={1}>
        <Hero speak={s}><Sam x={380} y={820} w={360} expr="happy" talk={s} /></Hero>
        <Hero dim={s}><P1 x={720} y={840} w={340} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={720} />
      <Layer d={0.12}>
        <Chip txt="FIN B · LE 31 À DEUX" col={C.cyan} fg={C.navy} />
        <Hud a={378} b={338} at={minus} jour="26 déc." reste={6} y={235} />
        <Moins txt="−40 €" at={minus} x={620} y={440} col={C.violet} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const AImprevu: React.FC = () => {
  const t = useTalk(3, 6), n = useTalk(3, 7);
  const hit = useAt(3, 7);
  return (
    <Cam keys={[{f: 0, z: 1.12, y: 60}, {f: 200, z: 1.03, y: 20}]} hand={1.3}>
      <SalleFond />
      <Layer d={1}>
        <Hero speak={t}><BelleMere x={380} y={720} w={420} expr="happy" talk={t} /></Hero>
        <Hero dim={t}><P1 x={820} y={880} w={290} expr={t ? 'shock' : 'worry'} /></Hero>
      </Layer>
      <SalleAvant />
      <Scrim h={720} />
      <Layer d={0.12}>
        <Chip txt="28 DÉC. · L'IMPRÉVU (POUR LES DEUX FINS)" col={C.red} size={34} />
        <Hud tag="FIN A" a={258} b={208} at={hit} jour="" reste={0} x={70} w={450} y={240} col={C.yel} />
        <Hud tag="FIN B" a={338} b={288} at={hit} jour="" reste={0} x={560} w={450} y={240} col={C.cyan} />
        <Moins txt="−50 € chacun" at={useAt(3, 6, '50')} x={250} y={450} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const Colonne: React.FC<{x: number; val: number; max: number; col: string; label: string; at: number}> = ({x, val, max, col, label, at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 14, stiffness: 90}});
  const h = 520 * (val / max) * s;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: 1180 - h, width: 260, height: h, borderRadius: '24px 24px 0 0',
        background: `linear-gradient(180deg, ${col}, ${col}99)`, border: '6px solid #16121F', boxShadow: `0 0 30px ${col}88`}} />
      <div style={{position: 'absolute', left: x - 40, width: 340, top: 1100 - h - 30, textAlign: 'center', fontFamily: 'Baloo2',
        fontWeight: 800, fontSize: 80, color: 'white', opacity: s, textShadow: '0 5px 0 rgba(0,0,0,0.6)'}}>{val} €</div>
      <div style={{position: 'absolute', left: x - 40, width: 340, top: 1195, textAlign: 'center', fontFamily: 'Inter', fontWeight: 900,
        fontSize: 40, color: col}}>{label}</div>
    </>
  );
};

const ACompare: React.FC = () => {
  const n = useTalk(4, 8);
  const a = useAt(4, 8), b = useAt(4, 8, 'Fin B'), e = useAt(4, 8, '80');
  const f = useCurrentFrame();
  return (
    <Cam keys={[{f: 0, z: 1.04}, {f: 200, z: 1.0}]}>
      <AppartFond tint="#101A40" />
      <Scrim h={600} />
      <Layer d={0.12}>
        <Chip txt="31 DÉC. · LES DEUX FINS" col={C.violet} />
        <Headline y={230} size={74} words={['Il', 'te', 'reste…']} />
        <Colonne x={190} val={208} max={300} col={C.yel} label="A · chalet" at={a} />
        <Colonne x={630} val={288} max={300} col={C.cyan} label="B · à deux" at={b} />
        {f >= e ? <Txt y={380} size={60} col={C.green}>80 € d'écart</Txt> : null}
      </Layer>
      <Narr talk={n} x={540} />
    </Cam>
  );
};

const AVraie: React.FC = () => {
  const f = useCurrentFrame();
  const n = useTalk(5, 9), m = useTalk(5, 10);
  const mAt = useAt(5, 10);
  return (
    <Cam keys={[{f: 0, z: 1.02}, {f: mAt, z: 1.1, y: 40}, {f: 300, z: 1.12, y: 40}]}>
      <SalleFond snow={false} />
      <Layer d={1}>
        {f >= mAt ? (
          <>
            <Hero speak={m}><MamieB x={380} y={720} w={400} expr="cool" talk={m} /></Hero>
            <Hero dim={m}><P1 x={820} y={880} w={290} expr="shock" /></Hero>
            <Cartes x={250} y={1010} />
          </>
        ) : (
          <>
            <Hero><Sam x={360} y={830} w={330} expr="happy" /></Hero>
            <Hero><P1 x={730} y={850} w={320} expr="cool" /></Hero>
          </>
        )}
      </Layer>
      <SalleAvant />
      <Scrim h={700} />
      <Layer d={0.12}>
        <Chip txt="LA VRAIE FIN" col={C.green} fg={C.navy} />
        {f < mAt ? (
          <>
            <Headline y={235} size={70} words={['Les', 'deux', 'tiennent', '\n', "jusqu'au", {t: '31.', c: C.green}]} stagger={1} />
            <Txt y={450} size={40}>Parce que tu savais chaque jour<br />ce qu'il te restait.</Txt>
          </>
        ) : (
          <>
            <Headline y={235} size={74} words={['Revanche', 'à', 'la', '\n', {t: 'belote ?', c: C.yel}]} />
            <Txt y={450} size={48} col={C.red}>2 € la partie</Txt>
          </>
        )}
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const n = useTalk(6, 11);
  return (
    <Cam keys={[{f: 0, z: 1.08}, {f: len, z: 1.0}]}>
      <SalleFond />
      <Layer d={1}>
        <Hero dim><MamieB x={360} y={760} w={360} expr="cool" /></Hero>
        <Hero dim><Sam x={780} y={820} w={320} expr="happy" /></Hero>
      </Layer>
      <SalleAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Headline y={150} size={80} stagger={2} words={['Toi,', 'tu', 'choisis…']} />
        <Option x={90} y={280} w={430} h={200} letter="A" title="Le chalet" sub="208 € à la fin" col={C.yel} />
        <Option x={560} y={280} w={430} h={200} letter="B" title="Le 31 à deux" sub="288 € à la fin" col={C.cyan} delay={6} />
        <Txt y={510} size={40} col={C.green}>Réponds A ou B. Et la revanche ?</Txt>
        {f >= end ? (
          <>
            <Txt y={580} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
            <EndCard y={640} note="Histoire inventée · montants d'exemple" />
          </>
        ) : null}
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

export const A_DURATIONS = [8.55, 8.42, 8.9, 6.65, 6.61, 8.63, 5.0];

export const SurvieBelleFamille2: React.FC<{durations: number[]; audio?: string; lines?: Line[]; mouth?: number[]}> = (
  {durations, audio, lines = [], mouth},
) => {
  useFonts2();
  const fr = useCurrentFrame();
  const starts: number[] = [];
  durations.reduce((a, d) => { starts.push(a); return a + Math.round(d * FPS); }, 0);
  const last = Math.round(durations[6] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <Mouth.Provider value={mouth ? (mouth[fr] ?? 0) : null}>
      <AbsoluteFill style={{background: '#12061A'}}>
        <Scenes2 durations={durations} trans={['cut', 'whip', 'whip', 'zoom', 'iris', 'whip', 'zoom']} scenes={[
          <AHook />, <AFinA />, <AFinB />, <AImprevu />, <ACompare />, <AVraie />, <AFin len={last} />,
        ]} />
        <Flash at={starts.slice(1)} />
        <Subs lines={lines} y={1290} names={{sam: 'Sam (ta moitié)', tata: 'Ta belle-mère', tonton: 'Ton beau-père',
          mamie: 'La mamie de Sam', p1: 'Toi'}} />
        <Grade />
        {audio ? <Audio src={staticFile(audio)} /> : null}
      </AbsoluteFill>
      </Mouth.Provider>
    </LinesCtx.Provider>
  );
};

// ===================================== B · LES FANTÔMES DE NOËL · NOËL EN 4 FOIS =====================================
const ENVOIE_B = 'Envoie ça au pote qui paie tout en 4 fois.';
const MOIS = ['DÉC', 'JANV', 'FÉV', 'MARS', 'AVR'];
const ROW_CAD: Echeance = {label: 'Cadeaux', col: C.yel, amt: 85, from: 0};
const ROW_CON: Echeance = {label: 'Console', col: C.cyan, amt: 60, from: 0};
const ROW_SOL: Echeance = {label: 'Soldes', col: '#FF8AC8', amt: 50, from: 1};
const GHOSTS = [{tag: 'CADEAUX · 85 €', col: C.yel, body: '#F6F1FF'}, {tag: 'CONSOLE · 60 €', col: C.cyan, body: '#EAF6FF'},
  {tag: 'SOLDES · 50 €', col: '#FF8AC8', body: '#FFF0F7'}];
const Ghost: React.FC<{i: number; x: number; y: number; w: number; talk?: boolean; expr?: PP['expr']; alpha?: number; delay?: number}> = (
  {i, x, y, w, talk, expr = 'happy', alpha = 0.95, delay},
) => <Fantome x={x} y={y} w={w} talk={talk} expr={expr} alpha={alpha} tag={GHOSTS[i].tag} tagCol={GHOSTS[i].col} body={GHOSTS[i].body}
  delay={delay} />;
const Cadeau: React.FC<{x: number; y: number; s?: number; col?: string; i?: number}> = ({x, y, s = 90, col = C.red, i = 0}) => {
  const f = useCurrentFrame();
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y + Math.sin(f / 8 + i) * 4}}>
      <rect x={12} y={38} width={76} height={56} rx={6} fill={col} stroke="#16121F" strokeWidth={5} />
      <rect x={6} y={26} width={88} height={18} rx={4} fill={col} stroke="#16121F" strokeWidth={5} />
      <rect x={45} y={26} width={10} height={68} fill={C.yel} />
      <path d="M 50 26 Q 28 2 26 22 Q 32 28 50 26 Q 72 2 74 22 Q 68 28 50 26" fill={C.yel} stroke="#16121F" strokeWidth={4} />
    </svg>
  );
};
const Gifts: React.FC<{y?: number}> = ({y = 1120}) => (
  <>{[C.red, C.green, C.cyan, C.violet, C.red].map((c, i) => <Cadeau key={i} x={150 + i * 150} y={y + (i % 2) * 30} s={120} col={c} i={i} />)}</>
);

const BHook: React.FC = () => {
  const p = useTalk(0, 0), d = useTalk(0, 1);
  const f = useCurrentFrame();
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.08, y: 30}, {f: 250, z: 1.0}]}>
        <AppartFond tint="#1A1446" />
        <Layer d={1}>
          {[0, 1, 2].map((i) => <Ghost key={i} i={i} x={190 + i * 350} y={700 + (i % 2) * 40} w={230} alpha={0.32 + 0.06 * Math.sin(f / 9 + i)} />)}
          <Gifts />
          <Hero speak={p}><P1 x={540} y={800} w={380} expr={d ? 'worry' : 'happy'} talk={p} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={720} />
        <Layer d={0.12}>
          <Chip txt="LES FANTÔMES DE NOËL" col={C.violet} />
          <Headline y={215} size={88} words={['Noël', 'payé', '\n', {t: 'en', c: C.yel}, {t: '4', c: C.yel}, {t: 'fois.', c: C.yel}]} stagger={1} />
          <Txt y={445} size={48}>En mars, il paie encore <span style={{color: C.red}}>combien&nbsp;?</span></Txt>
          <Txt y={520} size={40} col={C.green}>Devine.</Txt>
          <Txt y={585} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
        </Layer>
        <Narr talk={d} />
      </Cam>
    </Instant.Provider>
  );
};

const BCadeaux: React.FC = () => {
  const n = useTalk(1, 2);
  const at = useAt(1, 2, '340');
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 20}, {f: 190, z: 1.06, x: -20}]}>
      <AppartFond tint="#14305A" />
      <Layer d={1}>
        <Gifts y={1150} />
        <Hero><P1 x={540} y={880} w={330} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Chip txt="10 DÉCEMBRE · LES CADEAUX" col={C.yel} fg={C.navy} />
        <Big y={225} size={120} delay={at} sub="en 4 fois">340 €</Big>
        <Echeances months={MOIS} rows={[{...ROW_CAD, at: at + 20}]} y={470} hide={[3, 4]} />
        <Note2 y={715}>19 % des moins de 35 ans envisagent de payer leurs cadeaux en plusieurs fois (enquête YouGov pour FLOA, oct. 2026) · montants d'exemple</Note2>
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const BConsole: React.FC = () => {
  const p = useTalk(2, 3), n = useTalk(2, 4);
  const at = useAt(2, 4);
  return (
    <Cam keys={[{f: 0, z: 1.06, y: 20}, {f: 170, z: 1.0}]}>
      <AppartFond tint="#14305A" />
      <Layer d={1}>
        <Hero speak={p}><P1 x={380} y={860} w={330} expr="happy" talk={p} /></Hero>
        <Hero><Manette x={760} y={940} w={260} expr="happy" label="" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Chip txt="20 DÉCEMBRE · LA CONSOLE" col={C.cyan} fg={C.navy} />
        <Big y={225} size={120} delay={at} sub="en 4 fois aussi">240 €</Big>
        <Echeances months={MOIS} rows={[ROW_CAD, {...ROW_CON, at: at + 10}]} y={470} hide={[3, 4]} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const BNoel: React.FC = () => {
  const p = useTalk(3, 5);
  return (
    <Cam keys={[{f: 0, z: 1.12, y: 40}, {f: 110, z: 1.02}]}>
      <AppartFond tint="#3A1430" />
      <Layer d={1}>
        <Sapin x={250} y={860} w={330} kind="naturel" expr="happy" />
        <Gifts y={1190} />
        <Hero speak={p}><P1 x={720} y={840} w={360} expr="happy" talk={p} wave /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={620} />
      <Layer d={0.12}>
        <Chip txt="24 DÉCEMBRE" col={C.red} />
        <Headline y={230} size={92} words={[{t: 'Joyeux', c: C.green}, {t: 'Noël !', c: C.red}]} />
        <Txt y={380} size={44}>En décembre, il paie : <span style={{color: C.yel}}>145 €</span></Txt>
        <Txt y={445} size={36} col={C.cyan}>« Je sens rien. »</Txt>
      </Layer>
    </Cam>
  );
};

const BJanvier: React.FC = () => {
  const f = useCurrentFrame();
  const g1 = useTalk(4, 6), g2 = useTalk(4, 7), p = useTalk(4, 8), g3 = useTalk(4, 9);
  const a1 = useAt(4, 6), a2 = useAt(4, 7), a3 = useAt(4, 9), sol = useAt(4, 8);
  return (
    <Cam keys={[{f: 0, z: 1.0}, {f: a2, z: 1.04, x: 20}, {f: a3, z: 1.08, x: -20}, {f: 420, z: 1.08}]} hand={1.2}>
      <AppartFond tint="#0E1A3A" />
      <Layer d={1}>
        {f >= a1 ? <Ghost i={0} x={190} y={760} w={280} talk={g1} delay={a1} /> : null}
        {f >= a2 ? <Ghost i={1} x={470} y={700} w={280} talk={g2} delay={a2} /> : null}
        {f >= a3 ? <Ghost i={2} x={750} y={760} w={280} talk={g3} expr="cool" delay={a3} /> : null}
        <Hero speak={p}><P1 x={540} y={1000} w={300} expr={f >= a2 ? 'shock' : 'worry'} talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Chip txt="10 JANVIER · DING DONG" col={C.violet} />
        <Echeances months={MOIS} rows={[ROW_CAD, ROW_CON, {...ROW_SOL, at: sol}]} y={235} hi={1} hide={[3, 4]} />
      </Layer>
    </Cam>
  );
};

const BFevrier: React.FC = () => {
  const n = useTalk(5, 10);
  const f = useCurrentFrame();
  return (
    <Cam keys={[{f: 0, z: 1.1}, {f: 120, z: 1.02}]}>
      <AppartFond tint="#0E1A3A" />
      <Layer d={1}>
        {[0, 1, 2].map((i) => <Ghost key={i} i={i} x={190 + i * 280} y={720 + Math.sin(f / 7 + i) * 10} w={260} expr="happy" />)}
        <Hero><P1 x={540} y={1010} w={290} expr="sad" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Chip txt="FÉVRIER · ILS REVIENNENT" col={C.violet} />
        <Echeances months={MOIS} rows={[ROW_CAD, ROW_CON, ROW_SOL]} y={235} hi={2} hide={[3, 4]} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const Decompte: React.FC<{at: number; step: number}> = ({at, step}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const k = Math.min(2, Math.floor((f - at) / step));
  const s = spring({frame: f - at - k * step, fps, config: {damping: 8, stiffness: 220}});
  return (
    <div style={{position: 'absolute', top: 680, left: 0, right: 0, textAlign: 'center', fontFamily: 'Baloo2', fontWeight: 800,
      fontSize: 260, color: C.yel, transform: `scale(${1.6 - 0.6 * s})`, opacity: Math.min(1, s * 2),
      textShadow: '0 10px 0 #7A3A0A'}}>{3 - k}</div>
  );
};

const BPari: React.FC = () => {
  const n = useTalk(6, 11);
  const {lines} = React.useContext(LinesCtx);
  const a = useAt(6, 11, 'A :'), b = useAt(6, 11, 'B :'), c = useAt(6, 11, 'C :');
  const cnt = useAt(6, 11, '3, 2');
  const step = lines[11] ? Math.round(lines[11].d * FPS * 0.11) : 10;
  return (
    <Cam keys={[{f: 0, z: 1.02}, {f: cnt, z: 1.08}]} hand={1.3}>
      <AppartFond tint="#1A0E3A" />
      <Scrim h={1100} />
      <Layer d={0.12}>
        <Chip txt="TON PARI" col={C.yel} fg={C.navy} />
        <Headline y={225} size={90} words={['Et', 'en', {t: 'mars ?', c: C.yel}]} />
        <Txt y={360} size={40}>Il paie encore combien ce mois-là ?</Txt>
        <Option x={60} y={440} w={300} h={200} letter="A" title="0 €" sub="tout est fini" col={C.green} delay={a} />
        <Option x={390} y={440} w={300} h={200} letter="B" title="85 €" sub="un fantôme" col={C.cyan} delay={b} />
        <Option x={720} y={440} w={300} h={200} letter="C" title="195 €" sub="les trois" col={C.red} delay={c} />
        <Decompte at={cnt} step={step} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const BReveal: React.FC = () => {
  const f = useCurrentFrame();
  const n1 = useTalk(7, 12), p = useTalk(7, 13), n2 = useTalk(7, 14);
  const avr = useAt(7, 12, 'avril'), mars = useAt(7, 13), moral = useAt(7, 14);
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: mars, z: 1.1, y: 30}, {f: moral, z: 1.02}]}>
      <AppartFond tint="#1A2A1A" />
      <Layer d={1}>
        {[0, 1, 2].map((i) => <Ghost key={i} i={i} x={190 + i * 350} y={760 + (i % 2) * 30} w={250} expr="cool" />)}
        <Hero speak={p}><P1 x={540} y={1000} w={300} expr={f >= mars ? 'shock' : 'worry'} talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Chip txt="RÉPONSE C · 195 € EN MARS" col={C.red} />
        {f < moral ? (
          <Echeances months={MOIS} rows={[ROW_CAD, ROW_CON, {...ROW_SOL}]} y={235} hi={f >= avr ? 4 : 3} hide={f >= avr ? [] : [4]} />
        ) : (
          <>
            <Headline y={240} size={70} words={['En', '4', 'fois,', 'ça', 'ne', 'coûte', '\n', {t: 'pas', c: C.yel}, {t: 'moins.', c: C.yel}]} stagger={1} />
            <Headline y={430} size={70} delay={20} words={['Ça', 'coûte', {t: 'plus', c: C.red}, {t: 'tard.', c: C.red}]} />
            <Txt y={560} size={40} col={C.green}>Total : 780 €, payés jusqu'en avril.</Txt>
          </>
        )}
      </Layer>
      <Narr talk={n1 || n2} />
    </Cam>
  );
};

const BFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const n = useTalk(8, 15);
  return (
    <Cam keys={[{f: 0, z: 1.08}, {f: len, z: 1.0}]}>
      <AppartFond tint="#1A1446" />
      <Layer d={1}>
        {[0, 1, 2].map((i) => <Ghost key={i} i={i} x={190 + i * 350} y={760} w={230} alpha={0.3} />)}
        <Gifts />
        <Hero dim><P1 x={540} y={840} w={340} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Headline y={150} size={80} stagger={2} words={['Tes', 'cadeaux', ':']} />
        <Option x={90} y={280} w={430} h={200} letter="1" title="En une fois" sub="tout en décembre" col={C.green} />
        <Option x={560} y={280} w={430} h={200} letter="4" title="En quatre fois" sub="jusqu'en mars" col={C.violet} delay={6} />
        <Txt y={510} size={40} col={C.green}>Réponds 1 ou 4.</Txt>
        {f >= end ? (
          <>
            <Txt y={580} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
            <EndCard y={640} note="Histoire inventée · montants d'exemple" />
          </>
        ) : null}
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

export const B_DURATIONS = [8.57, 6.15, 5.73, 3.56, 13.7, 3.94, 8.27, 10.13, 5.07];

export const FantomesNoel: React.FC<{durations: number[]; audio?: string; lines?: Line[]; mouth?: number[]}> = (
  {durations, audio, lines = [], mouth},
) => {
  useFonts2();
  const fr = useCurrentFrame();
  const starts: number[] = [];
  durations.reduce((a, d) => { starts.push(a); return a + Math.round(d * FPS); }, 0);
  const last = Math.round(durations[8] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <Mouth.Provider value={mouth ? (mouth[fr] ?? 0) : null}>
      <AbsoluteFill style={{background: '#0A0820'}}>
        <Scenes2 durations={durations} trans={['cut', 'whip', 'whip', 'zoom', 'iris', 'whip', 'zoom', 'iris', 'zoom']} scenes={[
          <BHook />, <BCadeaux />, <BConsole />, <BNoel />, <BJanvier />, <BFevrier />, <BPari />, <BReveal />, <BFin len={last} />,
        ]} />
        <Flash at={starts.slice(1)} />
        <Subs lines={lines} y={1290} names={{p1: 'Toi', objet: 'Fantôme des cadeaux', cousin: 'Fantôme de la console',
          frere: 'Fantôme des soldes', decouvert: 'Monsieur Découvert'}} />
        <Grade warm="#B8A0FF" leak="#7A5AFF" />
        {audio ? <Audio src={staticFile(audio)} /> : null}
      </AbsoluteFill>
      </Mouth.Provider>
    </LinesCtx.Provider>
  );
};
