// 30 nov. 2026 · DA « cartoon premium 2.5D » (src/bl2/) + voix off de personnages (ElevenLabs par le connecteur).
// A : « La météo de ton compte · Décembre » (bulletin météo télé pastiche, format inédit ; budget de Noël 581 €, Cofidis / CSA).
// B : « Survie · Noël chez la belle-famille · Épisode 1/2 » (histoire inventée, montants d'exemple).
// Découpage, voix, musique : episodes/2026-11-30.py (A, A_PROPS, music_a ; B, B_PROPS, music_b).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Instant} from '../bl/anim';
import {Collegue, Decouvert, P1, Sam} from '../bl/persos';
import {Option, Roll} from '../bl/ui';
import {Big, Brand2, C, Cam, Chip, EndCard, Flash, Grade, Headline, Hero, Layer, Line, Note2, Scenes2, Subs,
  useFonts2} from '../bl2/studio';
import {AppartAvant, AppartFond, CarteDec, MeteoFond, MeteoIcon, MeteoKind, Pluie, RueFond, SalleAvant, SalleFond} from '../bl2/decors2';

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
    background: 'linear-gradient(180deg, rgba(6,10,30,0.85) 0%, rgba(6,10,30,0.6) 70%, transparent 100%)'}} />
);
const Live: React.FC<{txt: string}> = ({txt}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 1140, left: 60, display: 'flex', gap: 10, alignItems: 'center'}}>
      <div style={{background: C.red, color: 'white', fontFamily: 'Inter', fontWeight: 900, fontSize: 30, padding: '4px 16px', borderRadius: 10,
        opacity: Math.floor(f / 15) % 2 ? 1 : 0.75}}>● EN DIRECT</div>
      <div style={{background: 'rgba(10,14,44,0.9)', color: 'white', fontFamily: 'Inter', fontWeight: 800, fontSize: 30, padding: '4px 16px',
        borderRadius: 10}}>{txt}</div>
    </div>
  );
};

// ===================================== A · LA MÉTÉO DE TON COMPTE =====================================
const ENVOIE_A = 'Envoie ça au pote qui attaque décembre sans plan.';
const ICONS: Record<number, MeteoKind> = {1: 'pluie', 2: 'nuage', 3: 'brouillard', 5: 'brouillard', 8: 'nuage', 10: 'brouillard',
  14: 'cadeau', 15: 'cadeau', 16: 'cadeau', 17: 'cadeau', 18: 'cadeau', 19: 'cadeau', 20: 'cadeau', 22: 'nuage', 24: 'orage', 25: 'orage'};
const pick = (days: number[]) => Object.fromEntries(days.map((d) => [d, ICONS[d]])) as Record<number, MeteoKind>;

const Presenter: React.FC<{talk: boolean; x?: number; y?: number; w?: number; expr?: 'happy' | 'shock' | 'cool'}> = (
  {talk, x = 800, y = 1095, w = 165, expr = 'happy'},
) => <Hero speak={talk} rim="#9AD0FF"><Decouvert x={x} y={y} w={w} expr={expr} talk={talk} label="" /></Hero>;

const AHook: React.FC = () => {
  const t0 = useTalk(0, 0), t1 = useTalk(0, 1);
  const t = t0 || t1;
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.06, y: 20}, {f: 200, z: 1.0}]}>
        <MeteoFond />
        <Layer d={1}><CarteDec y={700} q={26} /></Layer>
        <Layer d={0.12}>
          <Chip txt="MÉTÉO DE TON COMPTE · DÉCEMBRE" col="#1E78FF" y={150} />
          <Headline y={222} size={96} words={['Alerte', {t: 'rouge', c: C.red}, '\n', 'prévue', 'le…', {t: '?', c: C.yel}]} />
          <Txt y={455} size={46}>Devine le jour. <span style={{color: C.yel}}>Réponds avec une date.</span></Txt>
          <Txt y={525} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
        </Layer>
        <Presenter talk={t} />
      </Cam>
    </Instant.Provider>
  );
};

/** Scène « studio puis duplex » : la carte (Monsieur Découvert parle), puis le terrain (P1) à partir de la réplique `fieldLi`. */
const AStudioTerrain: React.FC<{si: number; li: number; fieldLi?: number; days: number[]; newDays: number[]; chip: string; col: string;
  words: (string | {t: string; c?: string})[]; terrain?: React.ReactNode; extra?: React.ReactNode}> = (
  {si, li, fieldLi, days, newDays, chip, col, words, terrain, extra},
) => {
  const f = useCurrentFrame();
  const d = useTalk(si, li);
  const fa = useAt(si, fieldLi ?? 0);
  const pt = useTalk(si, fieldLi ?? 0);
  const fieldAt = fieldLi !== undefined ? fa : 99999;
  const p = fieldLi !== undefined ? pt : false;
  const at: Record<number, number> = Object.fromEntries(newDays.map((dd, i) => [dd, 6 + i * 4]));
  if (f >= fieldAt && terrain) {
    return (
      <Cam keys={[{f: fieldAt, z: 1.12, y: 40}, {f: fieldAt + 90, z: 1.04}]} hand={2.4}>
        {terrain}
        <Layer d={1}><Hero speak={p}><P1 x={560} y={760} w={480} expr="shock" talk={p} shake={4} /></Hero></Layer>
        <Layer d={0.12}>
          <Chip txt={chip} col={col} />
          <Headline y={225} size={84} stagger={2} words={words} />
          <Live txt="Ton envoyé spécial" />
        </Layer>
      </Cam>
    );
  }
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 20}, {f: 150, z: 1.08, x: -20, y: 30}]}>
      <MeteoFond />
      <Layer d={1}><CarteDec y={700} icons={pick(days)} at={at} hi={newDays} /></Layer>
      <Layer d={0.12}>
        <Chip txt={chip} col={col} />
        <Headline y={225} size={84} stagger={2} words={words} />
        {extra}
      </Layer>
      <Presenter talk={d} />
      <Brand2 />
    </Cam>
  );
};

const APrelev: React.FC = () => (
  <AStudioTerrain si={1} li={2} fieldLi={3} days={[1]} newDays={[1]} chip="MARDI 1er DÉCEMBRE" col="#1E78FF"
    words={['Averses', 'de', '\n', {t: 'prélèvements', c: C.cyan}]}
    extra={<Txt y={430} size={42} col={C.yel}>Loyer · box · abonnements</Txt>}
    terrain={<><RueFond /><Layer d={0.9}><Pluie items={['LOYER', 'BOX', 'ABONNEMENT', 'ASSURANCE', 'FACTURE']} n={22} /></Layer></>} />
);

const AFront: React.FC = () => {
  const at = useAt(2, 4, 'Cette');
  return (
    <AStudioTerrain si={2} li={4} days={[1, 2, 3, 5, 8, 10, 14, 15, 16, 17, 18, 19, 20]} newDays={[14, 15, 16, 17, 18, 19, 20]}
      chip="VERS LE 15 DÉCEMBRE" col={C.red} words={['Front', 'de', {t: 'cadeaux', c: C.red}]}
      extra={<>
        <Big y={340} size={150} col={C.yel} delay={at} sub="budget de Noël moyen prévu en 2026">581 €</Big>
        {useCurrentFrame() >= at ? <Note2 y={570}>Enquête Cofidis réalisée par CSA Research (nov. 2026)</Note2> : null}
      </>} />
  );
};

const ATempete: React.FC = () => (
  <AStudioTerrain si={3} li={5} fieldLi={6} days={[1, 2, 3, 5, 8, 10, 14, 15, 16, 17, 18, 19, 20, 22, 24, 25]} newDays={[24, 25]}
    chip="JEUDI 24 DÉCEMBRE" col="#7A4CFF" words={['Tempête', 'du', {t: 'réveillon', c: C.yel}]}
    extra={<Txt y={430} size={42} col={C.yel}>Rafales de courses de dernière minute</Txt>}
    terrain={<><RueFond storm /><Layer d={0.9}><Pluie items={['BÛCHE', 'HUÎTRES', 'PAIN', 'CADEAU OUBLIÉ', 'PILES']} n={16} speed={4} wind={9}
      col={C.yel} /></Layer></>} />
);

const ALL = [1, 2, 3, 5, 8, 10, 14, 15, 16, 17, 18, 19, 20, 22, 24, 25];
const APari: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const talk = useTalk(4, 7);
  const marks = [useAt(4, 7, 'Trois'), useAt(4, 7, 'deux'), useAt(4, 7, 'un…')];
  const cur = marks.filter((m) => f >= m).length;
  const s = cur ? spring({frame: f - marks[cur - 1], fps, config: {damping: 8, stiffness: 200}}) : 0;
  return (
    <Cam keys={[{f: 0, z: 1.0}, {f: 110, z: 1.1, y: 50}]} hand={1.5}>
      <MeteoFond tint="#2A0E4A" />
      <Layer d={1}><CarteDec y={700} icons={pick(ALL)} q={26} /></Layer>
      <Layer d={0.12}>
        <Chip txt="ALERTE ROUGE" col={C.red} />
        <Headline y={225} size={88} words={['Ton', {t: 'pari ?', c: C.yel}]} stagger={2} />
        {cur ? <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', fontFamily: 'Baloo2',
          fontWeight: 800, fontSize: 230, color: 'white', transform: `scale(${0.5 + 0.5 * s})`, opacity: Math.min(1, s * 2),
          textShadow: `0 8px 0 ${C.violetD}, 0 0 40px ${C.red}`}}>{4 - cur}</div> : null}
      </Layer>
      <Presenter talk={talk} />
    </Cam>
  );
};

const AReveal: React.FC = () => {
  const f = useCurrentFrame();
  const t1 = useTalk(5, 8), t2 = useTalk(5, 9);
  const sunAt = useAt(5, 9);
  const eur = useAt(5, 9, '620');
  const sunny = f >= sunAt;
  const icons: Record<number, MeteoKind> = sunny ? Object.fromEntries(Array.from({length: 31}, (_, i) => [i + 1, 'soleil'])) : {...pick(ALL), 26: 'alerte'};
  const at: Record<number, number> = sunny ? Object.fromEntries(Array.from({length: 31}, (_, i) => [i + 1, sunAt + i])) : {26: 2};
  return (
    <Cam keys={[{f: 0, z: 1.08, y: 40}, {f: sunAt, z: 1.03, y: 10}, {f: 300, z: 1.0}]}>
      <MeteoFond tint={sunny ? '#1A5AC8' : '#4A0E1E'} />
      <Layer d={1}><CarteDec y={700} icons={icons} at={at} alert={sunny ? undefined : 26} /></Layer>
      <Layer d={0.12}>
        {!sunny ? <>
          <Chip txt="ALERTE ROUGE · SAMEDI 26" col={C.red} />
          <Headline y={225} size={110} words={[{t: 'Le 26 !', c: C.red}]} />
          <Txt y={375} size={48}>Le jour où tu ouvres <span style={{color: C.yel}}>enfin</span> ton appli bancaire.</Txt>
        </> : <>
          <Chip txt="SEULE ÉCLAIRCIE" col={C.yel} fg={C.navy} />
          <Headline y={225} size={70} stagger={2} words={['Regarder', 'dès', 'le', {t: '1er', c: C.yel}]} />
          {f >= eur ? <Big y={330} size={140} col={C.green} delay={eur} sub="620 € ÷ 31 jours">20 €/jour</Big> : null}
          {f >= eur ? <Note2 y={555}>Montant d'exemple</Note2> : null}
        </>}
      </Layer>
      <Presenter talk={t1 || t2} expr={sunny ? 'cool' : 'shock'} />
    </Cam>
  );
};

const AFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const talk = useTalk(6, 10);
  const opts: [MeteoKind, string][] = [['soleil', 'Soleil'], ['nuage', 'Nuages'], ['orage', 'Tempête']];
  return (
    <Cam keys={[{f: 0, z: 1.06}, {f: len, z: 0.98}]}>
      <MeteoFond />
      {f < end ? <Layer d={1}><CarteDec y={700} icons={pick(ALL)} dim /></Layer> : null}
      <Layer d={0.12}>
        <Headline y={160} size={84} stagger={2} words={['Chez', 'toi,', '\n', {t: 'décembre', c: C.yel}, "c'est…"]} />
        {opts.map(([k, l], i) => (
          <div key={k} style={{position: 'absolute', top: 380, left: 95 + i * 290, width: 250, height: 150, borderRadius: 26,
            background: 'rgba(10,14,44,0.9)', border: `5px solid ${[C.yel, '#CFE4FF', '#9A7AFF'][i]}`}}>
            <MeteoIcon kind={k} x={125} y={50} s={66} seed={i} />
            <div style={{position: 'absolute', bottom: 8, left: 0, right: 0, textAlign: 'center', fontFamily: 'Baloo2', fontWeight: 800,
              fontSize: 40, color: 'white'}}>{l}</div>
          </div>
        ))}
        <Txt y={555} size={40} col={C.green}>Réponds en un mot.</Txt>
        {f >= end ? (
          <>
            <Txt y={620} size={32} col={C.cyan}>{ENVOIE_A}</Txt>
            <EndCard y={700} note="Montant d'exemple" />
          </>
        ) : null}
      </Layer>
      <Presenter talk={talk} />
    </Cam>
  );
};

export const A_DURATIONS = [6.32, 7.69, 5.46, 6.08, 3.73, 9.52, 4.59];

export const MeteoDecembre: React.FC<{durations: number[]; audio?: string; lines?: Line[]}> = ({durations, audio, lines = []}) => {
  useFonts2();
  const starts: number[] = [];
  durations.reduce((a, d) => { starts.push(a); return a + Math.round(d * FPS); }, 0);
  const last = Math.round(durations[6] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <AbsoluteFill style={{background: '#06122E'}}>
        <Scenes2 durations={durations} trans={['cut', 'whip', 'whip', 'whip', 'zoom', 'iris', 'zoom']} scenes={[
          <AHook />, <APrelev />, <AFront />, <ATempete />, <APari />, <AReveal />, <AFin len={last} />,
        ]} />
        <Flash at={starts.slice(1)} />
        <Subs lines={lines} y={1275} names={{decouvert: 'Monsieur Découvert · météo', p1: 'Toi (envoyé spécial)'}} />
        <Grade warm="#8AC8FF" leak="#5FA0FF" />
        {audio ? <Audio src={staticFile(audio)} /> : null}
      </AbsoluteFill>
    </LinesCtx.Provider>
  );
};

// ===================================== B · SURVIE · NOËL CHEZ LA BELLE-FAMILLE =====================================
const ENVOIE_B = 'Envoie ça à ta moitié.';
type PP = {x: number; y: number; w: number; expr?: 'happy' | 'neutral' | 'worry' | 'sad' | 'angry' | 'shock' | 'cool'; talk?: boolean};
const BelleMere: React.FC<PP> = (p) => <Collegue {...p} hair="chignon" hairCol="#8A3A1E" top="#2FA86A" acc="lunettes" seed={81} />;
const BeauPere: React.FC<PP> = (p) => <Collegue {...p} hair="chauve" top="#C23A3A" acc="none" skin={['#E8B48A', '#C8946A']} seed={83} />;
const MamieB: React.FC<PP> = (p) => <Collegue {...p} hair="chignon" hairCol="#ECECF4" top="#7A4AC8" acc="lunettes" skin={['#F2CDB0', '#D8A888']} seed={85} />;

/** Compteur de jeu de la série Survie : « IL TE RESTE » qui défile + jour et jours restants (sans repère par jour). */
const Hud: React.FC<{a: number; b: number; at?: number; jour: string; reste: number; y?: number}> = ({a, b, at = 0, jour, reste, y = 255}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 110, top: y, width: 800, height: 170, borderRadius: 30, background: 'rgba(10,14,44,0.93)',
      border: `6px solid ${C.green}`, boxShadow: `0 0 28px ${C.green}77`, boxSizing: 'border-box', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '0 36px'}}>
      <div>
        <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 32, color: C.green, letterSpacing: 2}}>IL TE RESTE</div>
        <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 88, color: 'white', lineHeight: 1.05}}>
          {a === b ? `${a} €` : <Roll a={a} b={b} f0={at} f1={at + 20} />}
        </div>
      </div>
      <div style={{textAlign: 'right'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 46, color: C.yel}}>{jour}</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 36, color: 'white', marginTop: 6}}>{reste} jours</div>
      </div>
    </div>
  );
};
const Moins: React.FC<{txt: string; at: number; x?: number; y?: number}> = ({txt, at, x = 640, y = 400}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at) return null;
  const s = spring({frame: f - at, fps, config: {damping: 9, stiffness: 260}});
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(-8deg) scale(${2.2 - 1.2 * s})`, opacity: Math.min(1, s * 2),
      fontFamily: 'Baloo2', fontWeight: 800, fontSize: 84, color: C.red, background: 'rgba(255,255,255,0.94)', padding: '0 22px',
      border: `8px solid ${C.red}`, borderRadius: 22, lineHeight: 1.1}}>{txt}</div>
  );
};
const Narr: React.FC<{talk: boolean}> = ({talk}) =>
  talk ? <Hero speak rim="#FF9A9A"><Decouvert x={150} y={1150} w={160} expr="happy" talk label="" /></Hero> : null;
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

const BHook: React.FC = () => {
  const s = useTalk(0, 0), d = useTalk(0, 1);
  return (
    <Instant.Provider value>
      <Cam keys={[{f: 0, z: 1.08, y: 30}, {f: 240, z: 1.0}]}>
        <AppartFond tint="#1A1446" />
        <Layer d={1}>
          <Hero speak={s}><Sam x={360} y={820} w={360} expr="happy" talk={s} /></Hero>
          <Hero dim={s}><P1 x={760} y={860} w={340} expr={d ? 'worry' : 'happy'} /></Hero>
        </Layer>
        <AppartAvant />
        <Scrim h={660} />
        <Layer d={0.12}>
          <Chip txt="SURVIE · NOËL CHEZ LA BELLE-FAMILLE · ÉP. 1/2" col={C.red} size={34} />
          <Headline y={215} size={78} words={['Premier', 'Noël', 'chez', '\n', {t: 'sa', c: C.yel}, {t: 'famille.', c: C.yel}]} stagger={1} />
          <Hud a={560} b={560} jour="1er déc." reste={31} y={420} />
          <Txt y={610} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
        </Layer>
        <Narr talk={d} />
      </Cam>
    </Instant.Provider>
  );
};

const BCadeaux: React.FC = () => {
  const f = useCurrentFrame();
  const p = useTalk(1, 3);
  const n2 = useTalk(1, 2), n4 = useTalk(1, 4);
  const pickAt = useAt(1, 3, 'Un cadeau');
  const minus = useAt(1, 4);
  return (
    <Cam keys={[{f: 0, z: 1.0, x: 20}, {f: 200, z: 1.06, x: -20}]}>
      <AppartFond tint="#14305A" />
      <Layer d={1}>
        {Array.from({length: 7}, (_, i) => <Cadeau key={i} x={70 + i * 130} y={1070 + (i % 2) * 30} s={110}
          col={[C.red, C.green, C.cyan, C.violet, C.red, C.green, C.yel][i]} i={i} />)}
        <Hero speak={p}><P1 x={540} y={760} w={340} expr={f >= minus ? 'shock' : 'happy'} talk={p} /></Hero>
      </Layer>
      <AppartAvant />
      <Scrim h={720} />
      <Layer d={0.12}>
        <Chip txt="JOUR 5 · LES CADEAUX" col={C.green} />
        <Hud a={560} b={420} at={minus} jour="5 déc." reste={27} y={235} />
        <Option x={90} y={440} w={430} h={240} letter="A" title="Un cadeau chacun" sub="7 × 20 € = 140 €" col={C.yel} state="pick" at={pickAt} />
        <Option x={560} y={440} w={430} h={240} letter="B" title="Un cadeau commun" sub="60 € en tout" col={C.cyan} state="off" at={pickAt} />
        <Moins txt="−140 €" at={minus} x={600} y={700} />
        <Note2 y={1455}>Montants d'exemple</Note2>
      </Layer>
      <Narr talk={n2 || n4} />
    </Cam>
  );
};

const Buche: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={300} height={160} viewBox="0 0 300 160" style={{position: 'absolute', left: x, top: y}}>
    <ellipse cx={150} cy={140} rx={150} ry={18} fill="#E8E8F0" stroke="#16121F" strokeWidth={5} />
    <rect x={30} y={50} width={230} height={85} rx={40} fill="#6A3A1E" stroke="#16121F" strokeWidth={6} />
    <path d="M 50 70 Q 150 55 240 75 M 50 100 Q 150 90 240 108" stroke="#8A5A3A" strokeWidth={6} fill="none" />
    <ellipse cx={255} cy={92} rx={22} ry={40} fill="#C89A6A" stroke="#16121F" strokeWidth={5} />
    <circle cx={120} cy={46} r={12} fill={C.red} stroke="#16121F" strokeWidth={4} /><path d="M 130 40 L 150 30 L 146 50 Z" fill={C.green} />
  </svg>
);

const BBuche: React.FC = () => {
  const t = useTalk(2, 5), p = useTalk(2, 6), n7 = useTalk(2, 7);
  const minus = useAt(2, 7);
  return (
    <Cam keys={[{f: 0, z: 1.12, y: 60}, {f: 170, z: 1.04, y: 20}]}>
      <SalleFond />
      <Layer d={1}>
        <Hero speak={t}><BelleMere x={380} y={680} w={420} expr="happy" talk={t} /></Hero>
        <Hero speak={p} dim={t}><P1 x={820} y={860} w={300} expr={p ? 'happy' : 'worry'} talk={p} /></Hero>
      </Layer>
      <SalleAvant />
      <Layer d={1.1}><Buche x={390} y={1180} /></Layer>
      <Scrim h={560} />
      <Layer d={0.12}>
        <Chip txt="JOUR 12 · LA BÛCHE POUR 12" col={C.red} />
        <Hud a={420} b={384} at={minus} jour="12 déc." reste={20} y={235} />
        <Moins txt="−36 €" at={minus} x={640} y={440} />
      </Layer>
      <Narr talk={n7} />
    </Cam>
  );
};

const BBelote: React.FC = () => {
  const f = useCurrentFrame();
  const m = useTalk(3, 8), n9 = useTalk(3, 9);
  const lost = useAt(3, 9);
  const n = f < lost ? 0 : Math.min(6, 1 + Math.floor((f - lost) / 7));
  return (
    <Cam keys={[{f: 0, z: 1.1, x: -20}, {f: 150, z: 1.02, x: 20}]} hand={1.4}>
      <SalleFond snow={false} />
      <Layer d={1}>
        <Hero speak={m}><MamieB x={360} y={700} w={400} expr={n ? 'cool' : 'happy'} talk={m} /></Hero>
        <Hero dim={m}><P1 x={820} y={880} w={290} expr={n ? 'sad' : 'neutral'} /></Hero>
        {['A♥', 'R♠', 'D♦', 'V♣'].map((c, i) => <div key={c} style={{position: 'absolute', left: 250 + i * 70, top: 990, width: 100, height: 140,
          borderRadius: 12, background: 'white', border: '5px solid #16121F', transform: `rotate(${-15 + i * 10}deg)`, fontFamily: 'Baloo2',
          fontWeight: 800, fontSize: 52, color: i % 2 ? '#16121F' : C.red, textAlign: 'center', lineHeight: '140px'}}>{c}</div>)}
      </Layer>
      <SalleAvant />
      <Scrim h={560} />
      <Layer d={0.12}>
        <Chip txt="JOUR 25 · LA BELOTE DE MAMIE" col={C.violet} />
        <Hud a={384} b={378} at={lost + 40} jour="25 déc." reste={7} y={235} />
        {n ? <Txt y={440} size={56} col={C.yel}>Parties perdues : {n}/6</Txt> : null}
        {n >= 6 ? <Moins txt="−6 €" at={lost + 40} x={680} y={510} /> : null}
      </Layer>
      <Narr talk={n9} />
    </Cam>
  );
};

const Chalet: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={260} height={220} viewBox="0 0 260 220" style={{position: 'absolute', left: x, top: y}}>
    <path d="M 10 110 L 130 10 L 250 110 Z" fill="#F4F6FF" stroke="#16121F" strokeWidth={6} />
    <rect x={40} y={100} width={180} height={110} fill="#8A5A3A" stroke="#16121F" strokeWidth={6} />
    <rect x={110} y={140} width={40} height={70} fill="#5A3A1E" stroke="#16121F" strokeWidth={5} />
    <rect x={60} y={125} width={36} height={32} fill={C.yel} stroke="#16121F" strokeWidth={4} />
    <rect x={164} y={125} width={36} height={32} fill={C.yel} stroke="#16121F" strokeWidth={4} />
  </svg>
);

const BChalet: React.FC = () => {
  const t = useTalk(4, 10), d = useTalk(4, 11);
  const opt = useAt(4, 11, 'A :');
  return (
    <Cam keys={[{f: 0, z: 1.14, y: 70}, {f: opt, z: 1.04, y: 20}, {f: 380, z: 1.06, y: 30}]}>
      <SalleFond />
      <Layer d={1}>
        <Hero speak={t}><BeauPere x={400} y={700} w={430} expr="happy" talk={t} /></Hero>
        <Hero dim={t}><P1 x={830} y={880} w={290} expr="shock" /></Hero>
        <Chalet x={780} y={660} />
      </Layer>
      <SalleAvant />
      <Scrim h={720} />
      <Layer d={0.12}>
        <Chip txt="JOUR 26 · LE 31 AU CHALET ?" col={C.cyan} fg={C.navy} />
        <Hud a={378} b={378} jour="26 déc." reste={6} y={235} />
        <OptionsAB at={opt} />
      </Layer>
      <Narr talk={d} />
    </Cam>
  );
};
const OptionsAB: React.FC<{at: number; y?: number}> = ({at, y = 440}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <>
      <Option x={90} y={y} w={430} h={210} letter="A" title="Le chalet" sub="−120 € chacun" col={C.yel} delay={at} />
      <Option x={560} y={y} w={430} h={210} letter="B" title="Le 31 à deux" sub="−40 €" col={C.cyan} delay={at + 6} />
    </>
  );
};

const BFin: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const end = len - 60;
  const s = useTalk(5, 12), d = useTalk(5, 13);
  return (
    <Cam keys={[{f: 0, z: 1.1}, {f: len, z: 1.0}]}>
      <SalleFond />
      <Layer d={1}>
        <Hero speak={s}><Sam x={360} y={820} w={360} expr="happy" talk={s} /></Hero>
        <Hero dim><BeauPere x={800} y={760} w={330} expr="happy" /></Hero>
      </Layer>
      <SalleAvant />
      <Scrim h={900} />
      <Layer d={0.12}>
        <Headline y={150} size={84} stagger={2} words={['Tu', 'dis', {t: 'quoi ?', c: C.yel}]} />
        <OptionsAB at={0} y={290} />
        <Txt y={530} size={42} col={C.green}>Réponds A ou B. Épisode 2 demain.</Txt>
        {f >= end ? (
          <>
            <Txt y={600} size={32} col={C.cyan}>{ENVOIE_B}</Txt>
            <EndCard y={655} note="Histoire inventée · montants d'exemple" />
          </>
        ) : null}
      </Layer>
      <Narr talk={d} />
    </Cam>
  );
};

export const B_DURATIONS = [7.81, 7.77, 6.07, 5.29, 12.12, 5.53];

export const SurvieBelleFamille: React.FC<{durations: number[]; audio?: string; lines?: Line[]}> = ({durations, audio, lines = []}) => {
  useFonts2();
  const starts: number[] = [];
  durations.reduce((a, d) => { starts.push(a); return a + Math.round(d * FPS); }, 0);
  const last = Math.round(durations[5] * FPS);
  return (
    <LinesCtx.Provider value={{lines, starts}}>
      <AbsoluteFill style={{background: '#12061A'}}>
        <Scenes2 durations={durations} trans={['cut', 'whip', 'zoom', 'whip', 'iris', 'zoom']} scenes={[
          <BHook />, <BCadeaux />, <BBuche />, <BBelote />, <BChalet />, <BFin len={last} />,
        ]} />
        <Flash at={starts.slice(1)} />
        <Subs lines={lines} y={1290} names={{sam: 'Sam (ta moitié)', tata: 'Ta belle-mère', tonton: 'Ton beau-père',
          mamie: 'La mamie de Sam', p1: 'Toi'}} />
        <Grade />
        {audio ? <Audio src={staticFile(audio)} /> : null}
      </AbsoluteFill>
    </LinesCtx.Provider>
  );
};
