// 29 nov. 2026 · DA « cartoon premium 2.5D » (src/bl2/) + voix off de personnages (ElevenLabs par le connecteur).
// A : « Abonnements · Le conseil du 1er décembre » (conseil d'élimination, format inédit ; montants d'exemple).
// B : « La lettre au Père Noël de ton neveu · Devine le total » (montants d'exemple ; budget cadeaux 340 €, Cofidis / CSA).
// Découpage, voix, musique : episodes/2026-11-29.py (A, A_PROPS, music_a ; B, B_PROPS, music_b).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant} from '../bl/anim';
import {Casque, Decouvert, Fantome, Haltere, Lettre, Manette, Nuage, P1, Tele} from '../bl/persos';
import {rand} from '../bl/theme';
import {Big, Brand2, C, Cam, Chip, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Note2, Scenes2, Subs,
  useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond, PlateauAvant, PlateauFond, Pupitre} from '../bl2/decors2';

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
    background: 'linear-gradient(180deg, rgba(10,6,30,0.85) 0%, rgba(10,6,30,0.6) 70%, transparent 100%)'}} />
);

// ===================================== A · LE CONSEIL DES ABONNEMENTS =====================================
const ENVOIE_A = 'Envoie ça à celui qui paie 4 abonnements.';
const NOEL = [C.red, C.green, C.yel, C.cyan];
type Cand = {key: string; name: string; price: string; col: string; who?: string; node: (talk?: boolean, big?: boolean) => React.ReactNode};
const CANDS: Cand[] = [
  {key: 'series', name: 'Séries', price: '14 €/mois', col: '#3D5BD0',
    node: (t, b) => <Tele x={b ? 540 : 94} y={b ? 560 : 6} w={b ? 430 : 175} expr={t ? 'worry' : 'cool'} talk={t} />},
  {key: 'musique', name: 'Musique', price: '11 €/mois', col: '#C2307A',
    node: (t, b) => <Casque x={b ? 540 : 94} y={b ? 560 : 8} w={b ? 430 : 170} expr={t ? 'angry' : 'happy'} talk={t} />},
  {key: 'sport', name: 'Salle de sport', price: '30 €/mois', col: '#2A7A5A',
    node: (t, b) => <Haltere x={b ? 540 : 94} y={b ? 640 : 40} w={b ? 470 : 185} expr={t ? 'worry' : 'neutral'} talk={t}
      note={b ? 'Dernière visite : septembre' : undefined} />},
  {key: 'jeu', name: 'Jeu en ligne', price: '9 €/mois', col: '#5B4CC4',
    node: (t, b) => <Manette x={b ? 540 : 94} y={b ? 660 : 50} w={b ? 480 : 180} expr={t ? 'cool' : 'happy'} talk={t} />},
  {key: 'cloud', name: 'Cloud photos', price: '3 €/mois', col: '#2A6BD6',
    node: (t, b) => <Nuage x={b ? 540 : 94} y={b ? 620 : 28} w={b ? 470 : 180} expr={t ? 'cool' : 'happy'} talk={t} />},
];
const COLS = [200, 470, 740];

/** Les 6 pupitres (5 candidats + 1 caché). `lit` : index allumé ; `out6` : image où le 6e est rayé ; `reveal6` : fantôme visible. */
const Grille: React.FC<{y?: number; lit?: number; reveal6?: boolean; out6?: number; w?: number}> = ({y = 700, lit, reveal6, out6, w = 240}) => {
  const f = useCurrentFrame();
  return (
    <>
      {CANDS.map((c, i) => (
        <Pupitre key={c.key} x={COLS[i % 3]} y={y + Math.floor(i / 3) * (w * 1.28)} w={w} name={c.name} price={c.price} col={c.col}
          lit={lit === i}>{c.node(false)}</Pupitre>
      ))}
      <Pupitre x={COLS[2]} y={y + w * 1.28} w={w} name={reveal6 ? 'Essai oublié' : '???'} price={reveal6 ? '8 €/mois' : '? €'}
        col="#4A3A7A" out={out6}>
        {reveal6 ? <Fantome x={94} y={0} w={160} expr="happy" /> : (
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Baloo2', fontWeight: 800, fontSize: 150, color: 'white', opacity: 0.6 + 0.3 * Math.sin(f / 5),
            textShadow: '0 6px 0 #33238F'}}>?</div>
        )}
      </Pupitre>
    </>
  );
};
const Host: React.FC<{talk: boolean; x?: number; y?: number; w?: number; expr?: 'happy' | 'shock' | 'cool'}> = (
  {talk, x = 900, y = 1060, w = 170, expr = 'happy'},
) => <Hero speak={talk} rim="#FF9A9A"><Decouvert x={x} y={y} w={w} expr={expr} talk={talk} label="" /></Hero>;

const AHook: React.FC = () => {
  const h0 = useTalk(0, 0), h1 = useTalk(0, 1);
  const talk = h0 || h1;
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.06, y: 20}, {f: 200, z: 1.0, y: 0}]}>
        <PlateauFond title="LE CONSEIL" beams={NOEL} />
        <Layer d={1}><Grille y={650} /></Layer>
        <PlateauAvant />
        <Layer d={0.12}>
          <Chip txt="MARDI 1er DÉCEMBRE · LE CONSEIL" col={C.red} y={150} />
          <Headline y={222} size={100} words={['2', 'abonnements', '\n', {t: 'vont sauter.', c: C.yel}]} />
          <Txt y={450} size={46}>Lesquels ? <span style={{color: C.cyan}}>Vote en commentaire.</span></Txt>
          <Txt y={520} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
          <Note2 y={585}>Abonnements génériques · montants d'exemple</Note2>
        </Layer>
        <Host talk={talk} x={140} y={1420} w={130} />
      </Cam>
    </Instant.Provider>
  );
};

/** Plaidoirie du candidat i (scène si, réplique li). */
const APlaide: React.FC<{i: number; si: number; li: number}> = ({i, si, li}) => {
  const talk = useTalk(si, li);
  const f = useCurrentFrame();
  const c = CANDS[i];
  const dx = [1, -1][i % 2];
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 30 * dx}, {f: 120, z: 1.08, x: -30 * dx, y: 20}]}>
      <PlateauFond title="LE CONSEIL" beams={NOEL} />
      <Layer d={1}>
        <div style={{position: 'absolute', left: 540 - 300, top: 1030, width: 600, height: 120, borderRadius: 26,
          background: `linear-gradient(180deg, ${c.col}, ${C.violetD})`, border: '7px solid #16121F', textAlign: 'center',
          boxShadow: '0 0 40px rgba(255,214,64,0.45), 0 12px 0 rgba(0,0,0,0.4)'}}>
          <div style={{fontFamily: 'Baloo2', fontWeight: 800, fontSize: 64, color: 'white', lineHeight: 1.1}}>{c.name}</div>
          <div style={{fontFamily: 'Baloo2', fontWeight: 800, fontSize: 40, color: C.yel, marginTop: -10}}>{c.price}</div>
        </div>
        <Hero speak={talk}>{c.node(talk, true)}</Hero>
      </Layer>
      <PlateauAvant />
      <Layer d={0.12}>
        <Chip txt={`PLAIDOIRIE ${i + 1}/5`} col={C.yel} fg={C.navy} />
        <Headline y={225} size={84} stagger={2} words={['«', 'Ne', 'me', 'raye', {t: 'pas !', c: C.yel}, '»']} />
        <div style={{position: 'absolute', top: 360, left: 0, right: 60, display: 'flex', justifyContent: 'center', gap: 12}}>
          {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{width: 46, height: 14, borderRadius: 7,
            background: k < i ? 'rgba(255,255,255,0.5)' : k === i ? C.yel : 'rgba(255,255,255,0.18)',
            transform: k === i ? `scaleY(${1 + 0.3 * Math.sin(f / 3)})` : undefined}} />)}
        </div>
      </Layer>
      <Brand2 />
    </Cam>
  );
};

const AVote: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const talk = useTalk(6, 7);
  const marks = [useAt(6, 7, 'trois'), useAt(6, 7, 'deux'), useAt(6, 7, 'un…')];
  const cur = marks.filter((m) => f >= m).length;
  const s = cur ? spring({frame: f - marks[cur - 1], fps, config: {damping: 8, stiffness: 200}}) : 0;
  const lit = Math.floor(f / 5) % 6;
  return (
    <Cam keys={[{f: 0, z: 1.0}, {f: 140, z: 1.12, y: 60}]} hand={1.5}>
      <PlateauFond title="LE VOTE" beams={NOEL} />
      <Layer d={1}><Grille y={680} lit={lit < 5 ? lit : undefined} /></Layer>
      <PlateauAvant />
      <Layer d={0.12}>
        <Chip txt="LE VOTE" col={C.red} />
        <Headline y={225} size={92} words={['Qui', {t: 'saute ?', c: C.yel}]} stagger={2} />
        {cur ? <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', fontFamily: 'Baloo2',
          fontWeight: 800, fontSize: 250, color: 'white', transform: `scale(${0.5 + 0.5 * s})`, opacity: Math.min(1, s * 2),
          textShadow: `0 8px 0 ${C.violetD}, 0 0 40px ${C.red}`}}>{4 - cur}</div> : null}
      </Layer>
      <Host talk={talk} x={140} y={1420} w={130} />
    </Cam>
  );
};

const ATwist: React.FC = () => {
  const f = useCurrentFrame();
  const t1 = useTalk(7, 8), t2 = useTalk(7, 9);
  const out = useAt(7, 9);
  const tot = useAt(7, 9, 'Au total');
  const k = interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <Cam keys={[{f: 0, z: 1.15, y: 60}, {f: out, z: 1.05, y: 20}, {f: 270, z: 1.0}]}>
      <PlateauFond title="LE CONSEIL" beams={['#B8A8FF', C.cyan, '#B8A8FF', C.cyan]} />
      <Layer d={1}>
        <AbsoluteFill style={{opacity: 0.35, filter: 'blur(3px)'}}><Grille y={700} reveal6 /></AbsoluteFill>
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * 300}px)`, opacity: k}}>
          <Hero speak={t1} rim="#C8B8FF">
            <Fantome x={540} y={560} w={430} expr={f >= out ? 'shock' : 'happy'} talk={t1} alpha={0.75 + 0.15 * Math.sin(f / 6)} />
          </Hero>
          <Pupitre x={540} y={1040 - 330 * 0.78} w={330} name="Essai oublié" price="8 €/mois" col="#4A3A7A" out={out} />
        </div>
      </Layer>
      <PlateauAvant />
      <Layer d={0.12}>
        <Chip txt={f >= out ? 'RAYÉ D’OFFICE' : 'LE 6e CANDIDAT'} col={f >= out ? C.red : C.violet} />
        {f < tot ? <Headline y={225} size={84} stagger={2} words={['Personne', 'ne', "l'a", '\n', {t: 'résilié…', c: '#C8B8FF'}]} /> :
          <Big y={230} size={170} col={C.yel} delay={tot} sub="par mois · 900 € par an">75 €</Big>}
        <Note2 y={1200}>Montants d'exemple</Note2>
      </Layer>
      <Host talk={t2} x={140} y={1420} w={130} expr={f >= out ? 'cool' : 'shock'} />
    </Cam>
  );
};

const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const talk = useTalk(8, 10);
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: len, z: 0.98}]}>
      <PlateauFond title="LE CONSEIL" beams={NOEL} />
      <Layer d={1}><Grille y={700} reveal6 out6={-100} /></Layer>
      <PlateauAvant />
      <Layer d={0.12}>
        <Headline y={160} size={90} stagger={2} words={['Il', 'en', 'reste', {t: 'un', c: C.yel}, '\n', 'à', {t: 'rayer.', c: C.red}]} />
        <Txt y={380} size={46} col={C.yel}>Lequel ? Réponds avec son nom.</Txt>
        {f >= end ? (
          <>
            <Txt y={455} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
            <EndCard y={515} note="Montants d'exemple" />
          </>
        ) : null}
      </Layer>
      <Host talk={talk} x={140} y={1420} w={130} />
    </Cam>
  );
};

export const A_DURATIONS = [6.51, 4.22, 3.96, 4.12, 3.44, 3.62, 4.48, 8.88, 4.2];

export const AbonnementsConseil: React.FC<{durations: number[]; audio?: string; lines?: Line[]}> = ({durations, audio, lines = []}) => {
  useFonts2();
  const starts: number[] = [];
  durations.reduce((a, d) => { starts.push(a); return a + Math.round(d * FPS); }, 0);
  const last = Math.round(durations[8] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <AbsoluteFill style={{background: '#0E0624'}}>
        <Scenes2 durations={durations} trans={['cut', 'zoom', 'whip', 'whip', 'whip', 'whip', 'zoom', 'iris', 'zoom']} scenes={[
          <AHook />, <APlaide i={0} si={1} li={2} />, <APlaide i={1} si={2} li={3} />, <APlaide i={2} si={3} li={4} />,
          <APlaide i={3} si={4} li={5} />, <APlaide i={4} si={5} li={6} />, <AVote />, <ATwist />, <AFin len={last} />,
        ]} />
        <Flash at={starts.slice(1)} />
        <Subs lines={lines} y={1255} names={{frere: 'Les Séries', tata: 'La Musique', tonton: 'La Salle de sport',
          cousin: 'Le Jeu en ligne', objet: 'Le Cloud photos', mamie: "L'Essai oublié"}} />
        <Grade warm="#B08AFF" leak="#FF5FA0" />
        {audio ? <Audio src={staticFile(audio)} /> : null}
      </AbsoluteFill>
    </LinesCtx.Provider>
  );
};

// ===================================== B · LA LETTRE AU PÈRE NOËL =====================================
const ENVOIE_B = 'Envoie ça au parrain ou à la marraine de la famille.';
const LIGNES = ['1. Un dinosaure', '2. Une trottinette', '3. Des briques (1 000)', '4. Un chien (un vrai)'];

/** Pastille « Total » dont le montant bascule à l'image `at`. */
const TotalPill: React.FC<{from: number; to: number; at: number; y?: number; col?: string}> = ({from, to, at, y = 440, col = C.yel}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const v = f >= at ? to : from;
  const s = f >= at ? spring({frame: f - at, fps, config: {damping: 8, stiffness: 220}}) : 1;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 60, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(10,8,28,0.85)', border: `4px solid ${col}`, borderRadius: 26, padding: '4px 30px 0',
        display: 'flex', alignItems: 'baseline', gap: 16, boxShadow: `0 0 26px ${col}55`}}>
        <span style={{fontFamily: 'Baloo2', fontWeight: 800, fontSize: 40, color: 'white'}}>Total</span>
        <span style={{fontFamily: 'Baloo2', fontWeight: 800, fontSize: 76, color: col, display: 'inline-block',
          transform: `scale(${1.25 - 0.25 * s})`}}>{v} €</span>
      </div>
    </div>
  );
};
const Prix: React.FC<{txt: string; at: number; x: number; y: number}> = ({txt, at, x, y}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const s = spring({frame: f - at, fps, config: {damping: 9, stiffness: 260}});
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(-8deg) scale(${2.2 - 1.2 * s})`, opacity: Math.min(1, s * 2),
      fontFamily: 'Baloo2', fontWeight: 800, fontSize: 92, color: C.red, background: 'rgba(255,255,255,0.94)', padding: '0 22px',
      border: `8px solid ${C.red}`, borderRadius: 22, lineHeight: 1.1}}>{txt}</div>
  );
};
const Neige: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: 40}, (_, i) => {
        const x = rand(i + 11) * 1080 + Math.sin(f / 20 + i) * 30;
        const y = ((rand(i + 5) * 1920 + f * (1.5 + rand(i) * 2)) % 1920);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 8 + rand(i + 2) * 10, height: 8 + rand(i + 2) * 10,
          borderRadius: '50%', background: 'white', opacity: 0.35 + rand(i + 9) * 0.4}} />;
      })}
    </>
  );
};
/** Décor : salon de nuit (AppartFond) avec neige derrière la fenêtre et guirlande. */
const Salon: React.FC<{tint?: string}> = ({tint = '#1A1446'}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AppartFond tint={tint} />
      <Layer d={0.4}><Neige /></Layer>
      <Layer d={0.5}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d="M -20 120 Q 270 220 540 130 Q 810 220 1100 120" fill="none" stroke="#1E5A3A" strokeWidth={10} />
          {Array.from({length: 14}, (_, i) => {
            const x = -20 + i * 85;
            const y = 120 + Math.sin((i / 13) * Math.PI * 2) * 0 + (i % 6 < 3 ? 60 : 60) * Math.sin(((i % 7) / 6) * Math.PI);
            return <circle key={i} cx={x} cy={y + 30} r={13} fill={[C.red, C.yel, C.green, C.cyan][i % 4]}
              opacity={0.55 + 0.45 * Math.abs(Math.sin(f / 6 + i))} />;
          })}
        </svg>
      </Layer>
    </>
  );
};
const Narr: React.FC<{talk: boolean; x?: number; y?: number; w?: number}> = ({talk, x = 170, y = 1150, w = 170}) =>
  talk ? <Hero speak rim="#FF9A9A"><Decouvert x={x} y={y} w={w} expr="happy" talk label="" /></Hero> : null;

const BHook: React.FC = () => {
  const d0 = useTalk(0, 0), d2 = useTalk(0, 2);
  const d = d0 || d2;
  const p = useTalk(0, 1);
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.08, y: 30}, {f: 240, z: 1.0}]}>
        <Salon />
        <Layer d={1}>
          <Hero speak={false}><Lettre x={430} y={640} w={470} shown={0} expr="happy" /></Hero>
          <Hero speak={p}><P1 x={860} y={860} w={300} expr={p ? 'happy' : 'cool'} talk={p} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={640} />
        <Layer d={0.12}>
          <Chip txt="LETTRE AU PÈRE NOËL" col={C.red} />
          <Headline y={222} size={104} words={['Devine', 'le', {t: 'total.', c: C.yel}]} />
          <Txt y={360} size={46}>Ton neveu t'a confié sa lettre.</Txt>
          <Txt y={420} size={46} col={C.green}>Et tu es le parrain.</Txt>
          <Txt y={490} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
        </Layer>
        <Narr talk={d} />
      </Cam>
    </Instant.Provider>
  );
};

/** Ligne n de la lettre : la lettre lit (réplique li), Monsieur Découvert annonce le prix (réplique li+1). */
const BLigne: React.FC<{n: number; si: number; li: number; from: number; to: number}> = ({n, si, li, from, to}) => {
  const l = useTalk(si, li), d = useTalk(si, li + 1);
  const at = useAt(si, li + 1);
  return (
    <Cam keys={[{f: 0, z: 1.12, y: 80, x: 20 * (n % 2 ? 1 : -1)}, {f: at, z: 1.05, y: 40}, {f: 150, z: 1.06, y: 40}]}>
      <Salon tint={['#1A1446', '#14305A', '#3A1446'][n % 3]} />
      <Layer d={1}>
        <Hero speak={l}><Lettre x={460} y={560} w={560} lines={LIGNES} shown={n + 1} expr={d ? 'neutral' : 'happy'} talk={l} /></Hero>
        <Hero dim={l}><P1 x={900} y={1000} w={240} expr={d ? (n === 2 ? 'shock' : 'worry') : 'happy'} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={560} />
      <Layer d={0.12}>
        <Chip txt={`LIGNE ${n + 1}`} col={C.green} />
        <TotalPill from={from} to={to} at={at} y={240} />
        <Prix txt={`+${to - from} €`} at={at} x={560} y={360} />
        <Note2 y={1460}>Montants d'exemple</Note2>
      </Layer>
      <Narr talk={d} x={170} y={1180} w={150} />
    </Cam>
  );
};

const BChien: React.FC = () => {
  const l = useTalk(4, 9), p = useTalk(4, 10);
  const cross = useAt(4, 10, 'perdu');
  const f = useCurrentFrame();
  return (
    <Cam keys={[{f: 0, z: 1.18, y: 120}, {f: cross, z: 1.08, y: 60}, {f: 140, z: 1.1, y: 60}]}>
      <Salon tint="#2A1446" />
      <Layer d={1}>
        <Hero speak={l}><Lettre x={460} y={560} w={560} lines={LIGNES} shown={4} crossed={f >= cross ? [3] : []}
          expr={f >= cross ? 'shock' : 'happy'} talk={l} /></Hero>
        <Hero speak={p}><P1 x={880} y={960} w={290} expr={p ? 'cool' : 'shock'} talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={560} />
      <Layer d={0.12}>
        <Chip txt="LIGNE 4" col={C.green} />
        <TotalPill from={175} to={175} at={0} y={240} />
        {f >= cross ? <Txt y={370} size={50} col={C.yel}>(ligne perdue par le Père Noël)</Txt> : null}
      </Layer>
    </Cam>
  );
};

const BPs: React.FC = () => {
  const f = useCurrentFrame();
  const l = useTalk(5, 11), d = useTalk(5, 12);
  const x2 = useAt(5, 12, 'fois');
  const r = useAt(5, 12, '350');
  return (
    <Cam keys={[{f: 0, z: 1.1, y: 60}, {f: x2, z: 1.0}, {f: r, z: 1.2, y: 80}, {f: 240, z: 1.22, y: 80}]} hand={1.6}>
      <Salon tint="#3A0E2A" />
      <Layer d={1}>
        <Hero speak={l}><Lettre x={440} y={600} w={540} lines={LIGNES} shown={4} crossed={[3]} ps expr="happy" talk={l} /></Hero>
        <Hero dim={l}><P1 x={880} y={980} w={270} expr={f >= x2 ? 'shock' : 'worry'} shake={f >= r ? 6 : 0} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={640} />
      <Layer d={0.12}>
        <Chip txt="P.S." col={C.red} />
        {f < x2 ? <TotalPill from={175} to={175} at={0} y={240} /> : f < r
          ? <Big y={230} size={150} col="white" delay={x2}>175 € × 2</Big>
          : <Big y={230} size={200} col={C.red} delay={r} sub="pour 2 enfants">350 €</Big>}
        <Note2 y={1460}>Montants d'exemple</Note2>
      </Layer>
      <Narr talk={d} x={170} y={1180} w={150} />
    </Cam>
  );
};

const Barre: React.FC<{y: number; label: string; val: number; max: number; col: string; at: number}> = ({y, label, val, max, col, at}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: y, left: 80, width: 860}}>
      <div style={{fontFamily: 'Baloo2', fontWeight: 800, fontSize: 40, color: 'white', marginBottom: 6, textShadow: '0 3px 0 rgba(0,0,0,0.6)'}}>{label}</div>
      <div style={{height: 84, borderRadius: 22, background: 'rgba(10,8,28,0.7)', border: '5px solid #16121F', overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${(val / max) * 100 * k}%`, background: `linear-gradient(180deg, ${col}, ${col}AA)`,
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 20, boxSizing: 'border-box',
          fontFamily: 'Baloo2', fontWeight: 800, fontSize: 56, color: 'white', textShadow: '0 3px 0 rgba(0,0,0,0.5)'}}>{k > 0.6 ? `${val} €` : ''}</div>
      </div>
    </div>
  );
};

const BBilan: React.FC = () => {
  const d = useTalk(6, 13);
  const at = useAt(6, 13, '340');
  return (
    <Cam keys={[{f: 0, z: 1.04}, {f: 150, z: 1.0}]}>
      <Salon tint="#1A1446" />
      <Layer d={1}><Hero dim><P1 x={800} y={1000} w={300} expr="shock" /></Hero></Layer>
      <AppartAvant />
      <Scrim h={1000} />
      <Layer d={0.12}>
        <Chip txt="LE VRAI CHOC" col={C.yel} fg={C.navy} />
        <Headline y={220} size={80} stagger={2} words={['Plus', 'que', 'le', 'budget', '\n', {t: 'cadeaux', c: C.green}, {t: 'moyen !', c: C.green}]} />
        <Barre y={470} label="La lettre (× 2)" val={350} max={360} col={C.red} at={6} />
        <Barre y={640} label="Budget cadeaux moyen prévu en 2026" val={340} max={360} col={C.green} at={at} />
        <Note2 y={810}>Budget cadeaux moyen prévu pour Noël 2026 : 340 € (enquête Cofidis réalisée par CSA Research, nov. 2026)</Note2>
      </Layer>
      <Narr talk={d} x={170} y={1180} w={160} />
    </Cam>
  );
};

const BFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const p = useTalk(7, 14), d = useTalk(7, 15);
  return (
    <Cam keys={[{f: 0, z: 1.1}, {f: len, z: 1.0}]}>
      <Salon />
      <Layer d={1}>
        <Hero dim={!!p ? false : true}><Lettre x={330} y={720} w={420} lines={LIGNES} shown={4} crossed={[3]} ps expr="happy" /></Hero>
        <Hero speak={p}><P1 x={820} y={820} w={340} expr={p ? 'cool' : 'happy'} talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={700} />
      <Layer d={0.12}>
        <Headline y={160} size={84} stagger={2} words={['Tu', 'avais', 'deviné', '\n', {t: 'combien ?', c: C.yel}]} />
        <Txt y={360} size={44} col={C.green}>Réponds en euros.</Txt>
        {f >= end ? (
          <>
            <Txt y={440} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
            <EndCard y={500} note="Montants d'exemple" />
          </>
        ) : null}
      </Layer>
      <Narr talk={d} x={170} y={1180} w={160} />
    </Cam>
  );
};

export const B_DURATIONS = [8.24, 4.69, 3.96, 4.45, 4.58, 7.97, 4.93, 6.05];

export const LettrePereNoel: React.FC<{durations: number[]; audio?: string; lines?: Line[]}> = ({durations, audio, lines = []}) => {
  useFonts2();
  const starts: number[] = [];
  durations.reduce((a, d) => { starts.push(a); return a + Math.round(d * FPS); }, 0);
  const last = Math.round(durations[7] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <AbsoluteFill style={{background: '#12061A'}}>
        <Scenes2 durations={durations} trans={['cut', 'zoom', 'whip', 'whip', 'whip', 'iris', 'zoom', 'zoom']} scenes={[
          <BHook />, <BLigne n={0} si={1} li={3} from={0} to={25} />, <BLigne n={1} si={2} li={5} from={25} to={85} />,
          <BLigne n={2} si={3} li={7} from={85} to={175} />, <BChien />, <BPs />, <BBilan />, <BFin len={last} />,
        ]} />
        <Flash at={starts.slice(1)} />
        <Subs lines={lines} y={1290} names={{objet: 'La lettre', p1: 'Toi (le parrain)'}} />
        <Grade />
        {audio ? <Audio src={staticFile(audio)} /> : null}
      </AbsoluteFill>
    </LinesCtx.Provider>
  );
};
