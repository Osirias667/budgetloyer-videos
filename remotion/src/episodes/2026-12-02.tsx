// 2 déc. 2026 · DA « cartoon premium 2.5D » (src/bl2/) + voix off ElevenLabs + test « animation plus riche »
// (synchronisation labiale, mains qui parlent, entrées en marchant ; demande du propriétaire du 1er déc.).
// A : « L'assistant cadeaux » (IA générique sans budget ; Fevad / Toluna Harris Interactive, nov. 2026 ; prix d'exemple).
// B : « La carte de Mamie · 20 ans plus tard » (format inédit « même lieu, années d'écart » ; histoire inventée).
// Découpage, voix, musique : episodes/2026-12-02.py (A, A_PROPS, music_a ; B, B_PROPS, music_b).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant, Mouth} from '../bl/anim';
import {Bocal, Collegue, Decouvert, P1, Robot} from '../bl/persos';
import {Option, Splits, Total} from '../bl/ui';
import {Big, C, Cam, Chip, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Note2, Scenes2, Subs, useFonts2} from '../bl2/studio';
import {Annee, AppartAvant, AppartFond, Billet, CarteVoeux, Epoque, SalleAvant, SalleFond} from '../bl2/decors2';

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
const Narr: React.FC<{talk: boolean; x?: number}> = ({talk, x = 150}) =>
  talk ? <Hero speak rim="#FF9A9A"><Decouvert x={x} y={1150} w={160} expr="happy" talk label="" /></Hero> : null;
const Decompte: React.FC<{at: number; step: number; y?: number}> = ({at, step, y = 700}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const k = Math.min(2, Math.floor((f - at) / step));
  const s = spring({frame: f - at - k * step, fps, config: {damping: 8, stiffness: 220}});
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', fontFamily: 'Baloo2', fontWeight: 800,
      fontSize: 260, color: C.yel, transform: `scale(${1.6 - 0.6 * s})`, opacity: Math.min(1, s * 2),
      textShadow: '0 10px 0 #7A3A0A'}}>{3 - k}</div>
  );
};
type EpP = {durations: number[]; audio?: string; lines?: Line[]; mouth?: number[]};
const starts0 = (durations: number[]) => {
  const s: number[] = [];
  durations.reduce((a, d) => { s.push(a); return a + Math.round(d * FPS); }, 0);
  return s;
};

// ===================================== A · L'ASSISTANT CADEAUX =====================================
const ENVOIE_A = "Envoie ça au pote qui demande tout à l'IA.";
const ROWS = [
  {name: 'Maman · week-end spa', val: '180 €'}, {name: 'Papa · barbecue connecté', val: '250 €'},
  {name: 'Ta sœur · trottinette élec.', val: '300 €'}, {name: 'Mamie · tablette', val: '200 €'},
  {name: 'Ton pote · casque audio', val: '150 €'},
];
const ROWS_OK = [
  {name: 'Maman', val: '30 €'}, {name: 'Papa', val: '30 €'}, {name: 'Ta sœur', val: '30 €'}, {name: 'Mamie', val: '30 €'},
  {name: 'Ton pote', val: '30 €'},
];

const AHook: React.FC = () => {
  const p = useTalk(0, 0), d = useTalk(0, 1);
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.08, y: 30}, {f: 220, z: 1.0}]}>
        <AppartFond tint="#14305A" />
        <Layer d={1}>
          <Hero speak={p}><P1 x={330} y={830} w={360} expr="happy" talk={p} /></Hero>
          <Hero dim={p}><Robot x={770} y={790} w={300} expr="happy" think={!p} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={760} />
        <Layer d={0.12}>
          <Chip txt="L'ASSISTANT CADEAUX" col={C.cyan} fg={C.navy} />
          <Headline y={225} size={80} words={['Une', {t: 'IA', c: C.cyan}, 'fait', 'tes', '\n', {t: 'cadeaux', c: C.yel}, 'de', 'Noël.']} stagger={1} />
          <Txt y={410} size={44}>5 personnes. <span style={{color: C.red}}>Aucun budget donné.</span></Txt>
          <Total a={0} b={0} unknown label="DEVINE LE TOTAL" x={140} y={480} w={800} col={C.yel} />
          <Txt y={690} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
        </Layer>
        <Narr talk={d} />
      </Cam>
    </Instant.Provider>
  );
};

const AListe: React.FC<{si: number; first: number; n: number; li: number[]}> = ({si, first, n, li}) => {
  const f = useCurrentFrame();
  const r0 = useTalk(si, li[0]), r1 = li[1] !== undefined ? useTalk(si, li[1]) : false;
  // apparition de chaque ligne au moment où le robot la dit
  const ats = [
    useAt(si, 2, 'Maman'), useAt(si, 3, 'Papa'), useAt(si, 3, 'Ta sœur'), useAt(si, 4, 'Mamie'), useAt(si, 4, 'Ton pote'),
  ];
  const at = ats.map((a, i) => (i < first ? -100 : a));
  const roboTalk = si === 1 ? (r0 || r1) : r0;
  const p1Talk = si === 2 ? r1 : false;
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 10}, {f: 300, z: 1.05, x: -10}]}>
      <AppartFond tint="#14305A" />
      <Layer d={1}>
        <Hero speak={roboTalk}><Robot x={760} y={1000} w={220} expr="happy" talk={roboTalk} enter={si === 1 ? 'right' : undefined} /></Hero>
        <Hero speak={p1Talk} dim={roboTalk}><P1 x={420} y={1010} w={240} expr={si === 2 ? 'worry' : 'happy'} talk={p1Talk} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Chip txt={`LA LISTE DE L'IA · ${Math.min(5, at.filter((a) => f >= a).length)}/5`} col={C.cyan} fg={C.navy} />
        <Splits rows={ROWS.slice(0, n)} at={at.slice(0, n)} y={225} rowH={64} />
        <Total a={0} b={0} unknown label="TOTAL" x={110} y={600} w={860} col={C.yel} />
        {si === 1 ? <Note2 y={805}>Environ 1 Français sur 2 envisage d'utiliser l'IA pour ses cadeaux, 75 % des moins de 35 ans (Fevad / Toluna Harris Interactive, nov. 2026) · prix d'exemple</Note2> : null}
      </Layer>
    </Cam>
  );
};

const APari: React.FC = () => {
  const n = useTalk(3, 6);
  const {lines} = React.useContext(LinesCtx);
  const a = useAt(3, 6, 'A :'), b = useAt(3, 6, 'B :'), c = useAt(3, 6, 'C :');
  const cnt = useAt(3, 6, '3, 2');
  const step = lines[6] ? Math.round(lines[6].d * FPS * 0.11) : 10;
  return (
    <Cam keys={[{f: 0, z: 1.02}, {f: cnt, z: 1.08}]} hand={1.3}>
      <AppartFond tint="#1A0E3A" />
      <Scrim h={1100} />
      <Layer d={0.12}>
        <Chip txt="TON PARI" col={C.yel} fg={C.navy} />
        <Headline y={225} size={86} words={['Le', {t: 'total', c: C.yel}, 'de', 'la', 'liste ?']} />
        <Txt y={360} size={40}>5 cadeaux, aucun budget donné.</Txt>
        <Option x={60} y={440} w={300} h={200} letter="A" title="150 €" sub="raisonnable" col={C.green} delay={a} />
        <Option x={390} y={440} w={300} h={200} letter="B" title="600 €" sub="ça pique" col={C.cyan} delay={b} />
        <Option x={720} y={440} w={300} h={200} letter="C" title="+ 1 000 €" sub="aïe" col={C.red} delay={c} />
        <Decompte at={cnt} step={step} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const AReveal: React.FC = () => {
  const n = useTalk(4, 7), p = useTalk(4, 8), r = useTalk(4, 9);
  const big = useAt(4, 7, '1 080');
  return (
    <Cam keys={[{f: 0, z: 1.1, y: 30}, {f: 150, z: 1.02}]} hand={1.4}>
      <AppartFond tint="#3A1430" />
      <Layer d={1}>
        <Hero speak={p}><P1 x={430} y={880} w={330} expr="shock" talk={p} shake={p ? 3 : 0} /></Hero>
        <Hero speak={r} dim={p}><Robot x={760} y={880} w={260} expr={r ? 'neutral' : 'happy'} talk={r} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={820} />
      <Layer d={0.12}>
        <Chip txt="RÉPONSE C" col={C.red} />
        <Big y={230} size={150} delay={big} col={C.red} sub="pour 5 cadeaux">1 080 €</Big>
        <Txt y={560} size={44} col={C.yel}>« J'avais dit 150 € ! » · « Tu ne me l'as pas dit. »</Txt>
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const AMorale: React.FC = () => {
  const f = useCurrentFrame();
  const n = useTalk(5, 10), p = useTalk(5, 11), r = useTalk(5, 12);
  const pAt = useAt(5, 11), rAt = useAt(5, 12);
  const rows = [0, 1, 2, 3, 4].map((i) => rAt + 8 + i * 7);
  return (
    <Cam keys={[{f: 0, z: 1.04}, {f: pAt, z: 1.0}, {f: 330, z: 1.05}]}>
      <AppartFond tint="#123A2A" />
      <Layer d={1}>
        <Hero speak={p}><P1 x={420} y={950} w={280} expr="cool" talk={p} /></Hero>
        <Hero speak={r} dim={p}><Robot x={770} y={930} w={240} expr="happy" talk={r} think={f >= pAt && f < rAt} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        {f < pAt ? (
          <>
            <Chip txt="LA MORALE" col={C.green} fg={C.navy} />
            <Headline y={240} size={76} words={['Une', 'IA', 'trouve', '\n', {t: 'des', c: C.cyan}, {t: 'idées.', c: C.cyan}]} stagger={1} />
            <Headline y={440} size={66} delay={30} words={['Le', {t: 'budget,', c: C.yel}, "c'est", '\n', {t: 'toi', c: C.green}, 'qui', 'le', 'donnes.']} />
          </>
        ) : (
          <>
            <Chip txt="2E ESSAI · BUDGET 150 €" col={C.green} fg={C.navy} />
            <Splits rows={ROWS_OK} at={rows} y={225} rowH={66} total={{a: 0, b: 150, f0: rows[4], f1: rows[4] + 14, col: C.green, steps: [30, 30, 30, 30, 30]}} />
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
  const n = useTalk(6, 13);
  return (
    <Cam keys={[{f: 0, z: 1.08}, {f: len, z: 1.0}]}>
      <AppartFond tint="#14305A" />
      <Layer d={1}>
        <Hero dim><P1 x={430} y={860} w={330} expr="happy" /></Hero>
        <Hero dim><Robot x={800} y={840} w={270} expr="happy" /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Headline y={150} size={70} stagger={2} words={['Tes', 'cadeaux', 'par', 'une', {t: 'IA ?', c: C.cyan}]} />
        <Option x={90} y={280} w={430} h={200} letter="✔" title="Oui" sub="avec un budget" col={C.green} />
        <Option x={560} y={280} w={430} h={200} letter="✖" title="Non" sub="je choisis moi-même" col={C.red} delay={6} />
        <Txt y={510} size={40} col={C.green}>Réponds oui ou non.</Txt>
        {f >= end ? (
          <>
            <Txt y={580} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
            <EndCard y={640} note="Histoire inventée · prix d'exemple" />
          </>
        ) : null}
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

export const A_DURATIONS = [7.04, 10.38, 6.74, 8.01, 5.26, 10.79, 5.0];

export const AssistantCadeaux: React.FC<EpP> = ({durations, audio, lines = [], mouth}) => {
  useFonts2();
  const fr = useCurrentFrame();
  const starts = starts0(durations);
  const last = Math.round(durations[6] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <Mouth.Provider value={mouth ? (mouth[fr] ?? 0) : null}>
        <AbsoluteFill style={{background: '#0A0E2C'}}>
          <Scenes2 durations={durations} trans={['cut', 'whip', 'cut', 'zoom', 'iris', 'whip', 'zoom']} scenes={[
            <AHook />, <AListe si={1} first={0} n={3} li={[2, 3]} />, <AListe si={2} first={0} n={5} li={[4, 5]} />,
            <APari />, <AReveal />, <AMorale />, <AFin len={last} />,
          ]} />
          <Flash at={starts.slice(1)} />
          <Subs lines={lines} y={1290} names={{p1: 'Toi', objet: "L'assistant IA", decouvert: 'Monsieur Découvert'}} />
          <Grade warm="#A8D8FF" leak="#36D6F0" />
          {audio ? <Audio src={staticFile(audio)} /> : null}
        </AbsoluteFill>
      </Mouth.Provider>
    </LinesCtx.Provider>
  );
};

// ===================================== B · LA CARTE DE MAMIE · 20 ANS PLUS TARD =====================================
const ENVOIE_B = 'Envoie ça à ton cousin qui avait la même carte.';
type PP = {x: number; y: number; w: number; expr?: 'happy' | 'neutral' | 'worry' | 'sad' | 'angry' | 'shock' | 'cool'; talk?: boolean;
  enter?: 'left' | 'right'; delay?: number};
const HAIR: Record<number, string> = {2006: '#8C8C9C', 2012: '#ADADBC', 2018: '#CFCFDA', 2026: '#ECECF4'};
const Mamie: React.FC<PP & {year: number}> = ({year, ...p}) => (
  <Collegue {...p} hair="chignon" hairCol={HAIR[year]} top="#C2307A" acc="lunettes" skin={['#F2CDB0', '#D8A888']} seed={87} />
);
/** P1 à l'âge voulu : plus petit quand il est enfant, les pieds toujours au même sol. */
const P1Age: React.FC<{age: number; x: number; expr?: PP['expr']; talk?: boolean; enter?: 'left' | 'right'; wave?: boolean}> = (
  {age, x, ...p},
) => {
  const w = age <= 8 ? 230 : age <= 14 ? 290 : age <= 20 ? 330 : 350;
  return <P1 x={x} y={1190 - w * 1.079} w={w} {...p} />;
};
const Salon: React.FC<{year: number; children: React.ReactNode; ui?: React.ReactNode; cam: {f: number; z?: number; x?: number; y?: number}[];
  hand?: number}> = ({year, children, ui, cam, hand}) => (
  <>
    <Epoque year={year}>
      <Cam keys={cam} hand={hand}>
        <SalleFond />
        {children}
      </Cam>
    </Epoque>
    {/* texte hors filtre d'époque : couleurs de marque lisibles */}
    {ui ? <Cam keys={cam} hand={hand}>{ui}</Cam> : null}
  </>
);

const BHook: React.FC = () => {
  const n = useTalk(0, 0), m = useTalk(0, 1);
  return (
    <Instant.Provider value>
      <Salon year={2006} cam={[{f: 0, z: 1.08, y: 30}, {f: 180, z: 1.0}]} ui={
        <>
          <Scrim h={780} />
          <Layer d={0.12}>
            <Chip txt="MÊME SALON · 20 ANS D'ÉCART" col={C.yel} fg={C.navy} />
            <Headline y={225} size={86} words={['La', 'carte', 'de', {t: 'Mamie', c: C.yel}]} />
            <Txt y={340} size={60} col={C.cyan}>2006 → 2026</Txt>
            <Txt y={430} size={46}>En 2026, qui glisse <span style={{color: C.green}}>20 €</span><br />dans la carte ? <span style={{color: C.yel}}>Devine.</span></Txt>
            <Txt y={570} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
          </Layer>
          <Narr talk={n} />
        </>
      }>
        <Layer d={1}>
          <Hero speak={m}><Mamie year={2006} x={360} y={760} w={380} expr="happy" talk={m} /></Hero>
          <Hero dim={m}><P1Age age={8} x={820} expr="happy" /></Hero>
          <CarteVoeux x={540} y={1010} w={190} open={0.2} />
        </Layer>
        <SalleAvant />
      </Salon>
    </Instant.Provider>
  );
};

const BAnnee: React.FC<{si: number; year: number; sub: string; li: number[]; who: ('p1' | 'mamie')[]; enterP1?: boolean;
  bill?: boolean; bocal?: boolean; note?: string}> = ({si, year, sub, li, who, enterP1, bill, bocal, note}) => {
  const f = useCurrentFrame();
  const talks = li.map((l) => useTalk(si, l));
  const p = talks.some((t, i) => t && who[i] === 'p1');
  const m = talks.some((t, i) => t && who[i] === 'mamie');
  const age = year - 1998;
  const b = interpolate(f, [8, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Salon year={year} cam={[{f: 0, z: 1.1, y: 40}, {f: 170, z: 1.02}]} ui={
      <>
        <Scrim h={640} />
        <Layer d={0.12}>
          <Annee year={year} sub={sub} y={200} col={year === 2026 ? C.green : C.yel} />
          {note ? <Txt y={510} size={40} col={C.cyan}>{note}</Txt> : null}
        </Layer>
      </>
    }>
      <Layer d={1}>
        <Hero speak={m} dim={p}><Mamie year={year} x={330} y={760} w={380} expr="happy" talk={m} /></Hero>
        <Hero speak={p} dim={m}><P1Age age={age} x={780} expr={year === 2018 ? 'worry' : 'happy'} talk={p} enter={enterP1 ? 'right' : undefined} /></Hero>
        {bill ? <CarteVoeux x={520} y={1000} w={200} open={b} bill={b} /> : null}
        {bocal ? <Bocal x={560} y={960} w={170} level={0.55} label="JEU" expr="happy" /> : null}
      </Layer>
      <SalleAvant />
    </Salon>
  );
};

const BPari: React.FC = () => {
  const n = useTalk(5, 10);
  const {lines} = React.useContext(LinesCtx);
  const a = useAt(5, 10, 'A :'), b = useAt(5, 10, 'B :');
  const cnt = useAt(5, 10, '3, 2');
  const step = lines[10] ? Math.round(lines[10].d * FPS * 0.1) : 10;
  return (
    <Cam keys={[{f: 0, z: 1.02}, {f: cnt, z: 1.08}]} hand={1.3}>
      <SalleFond snow={false} />
      <Scrim h={1150} />
      <Layer d={0.12}>
        <Chip txt="NOËL 2026 · TON PARI" col={C.yel} fg={C.navy} />
        <Headline y={225} size={74} words={['Qui', 'glisse', {t: '20 €', c: C.green}, '\n', 'dans', 'la', 'carte ?']} />
        <Option x={90} y={460} w={430} h={210} letter="A" title="Mamie" sub="encore et toujours" col={C.violet} delay={a} />
        <Option x={560} y={460} w={430} h={210} letter="B" title="Toi" sub="à ton tour" col={C.green} delay={b} />
        <Billet x={410} y={700} w={260} rot={-6} />
        <Decompte at={cnt} step={step} y={820} />
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

const BReveal: React.FC = () => {
  const f = useCurrentFrame();
  const p = useTalk(6, 11), m = useTalk(6, 12);
  const mAt = useAt(6, 12);
  const b = interpolate(f, [mAt - 6, mAt + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Cam keys={[{f: 0, z: 1.02}, {f: mAt, z: 1.12, y: 40}, {f: 200, z: 1.14, y: 40}]}>
      <SalleFond />
      <Layer d={1}>
        <Hero speak={m} dim={p}><Mamie year={2026} x={330} y={760} w={380} expr="happy" talk={m} /></Hero>
        <Hero speak={p} dim={m}><P1Age age={28} x={790} expr="happy" talk={p} /></Hero>
        <CarteVoeux x={430} y={960} w={240} open={b} bill={b} col={C.green} />
      </Layer>
      <SalleAvant />
      <Scrim h={640} />
      <Layer d={0.12}>
        <Chip txt="RÉPONSE B · CETTE ANNÉE, C'EST TOI" col={C.green} fg={C.navy} />
        {f >= mAt ? (
          <>
            <Headline y={240} size={84} words={['«', 'Tout', 'en', {t: 'bonbons !', c: C.yel}, '»']} />
            <Txt y={360} size={38} col={C.cyan}>(ta phrase de 2006)</Txt>
          </>
        ) : <Headline y={240} size={80} words={['Joyeux', 'Noël,', {t: 'Mamie.', c: C.yel}]} />}
      </Layer>
    </Cam>
  );
};

const BFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const n = useTalk(7, 13);
  return (
    <Cam keys={[{f: 0, z: 1.08}, {f: len, z: 1.0}]}>
      <SalleFond />
      <Layer d={1}>
        <Hero dim><Mamie year={2026} x={360} y={780} w={360} expr="happy" /></Hero>
        <Hero dim><P1Age age={28} x={780} expr="happy" /></Hero>
      </Layer>
      <SalleAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Headline y={160} size={74} stagger={2} words={['Ta', 'mamie', 'mettait', '\n', {t: 'combien ?', c: C.yel}]} />
        <Billet x={290} y={360} w={230} rot={-10} val="? €" />
        <Billet x={560} y={370} w={230} rot={8} val="20 €" />
        <Txt y={510} size={42} col={C.green}>Réponds en euros.</Txt>
        {f >= end ? (
          <>
            <Txt y={580} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
            <EndCard y={640} note="Histoire inventée" />
          </>
        ) : null}
      </Layer>
      <Narr talk={n} />
    </Cam>
  );
};

export const B_DURATIONS = [6.0, 2.31, 3.4, 5.11, 5.35, 7.99, 5.86, 5.0];

export const CarteMamie: React.FC<EpP> = ({durations, audio, lines = [], mouth}) => {
  useFonts2();
  const fr = useCurrentFrame();
  const starts = starts0(durations);
  const last = Math.round(durations[7] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <Mouth.Provider value={mouth ? (mouth[fr] ?? 0) : null}>
        <AbsoluteFill style={{background: '#12061A'}}>
          <Scenes2 durations={durations} trans={['cut', 'whip', 'whip', 'whip', 'whip', 'zoom', 'iris', 'zoom']} scenes={[
            <BHook />,
            <BAnnee si={1} year={2006} sub="tu as 8 ans" li={[2]} who={['p1']} bill />,
            <BAnnee si={2} year={2012} sub="14 ans" li={[3, 4]} who={['mamie', 'p1']} bocal />,
            <BAnnee si={3} year={2018} sub="20 ans · étudiant" li={[5, 6]} who={['p1', 'mamie']} />,
            <BAnnee si={4} year={2026} sub="28 ans · premier salaire" li={[7, 8, 9]} who={['mamie', 'p1', 'mamie']} enterP1 />,
            <BPari />, <BReveal />, <BFin len={last} />,
          ]} />
          <Flash at={starts.slice(1)} />
          <Subs lines={lines} y={1290} names={{p1: 'Toi', mamie: 'Mamie', decouvert: 'Monsieur Découvert'}} />
          <Grade />
          {audio ? <Audio src={staticFile(audio)} /> : null}
        </AbsoluteFill>
      </Mouth.Provider>
    </LinesCtx.Provider>
  );
};
