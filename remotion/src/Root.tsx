// Registre des compositions. Chaque épisode reçoit ses durées de scène (secondes) et sa piste audio en props,
// passées par outils/rendu_remotion.py depuis le fichier Python de l'épisode (même découpage que la musique).
import React from 'react';
import {Composition} from 'remotion';
import {totalFrames} from './bl/anim';
import {GTA_DURATIONS, Gta6CompteurHeure} from './episodes/2026-11-18';
import {A_DURATIONS, B_DURATIONS, CalendrierPompiers, SurvieADeux1} from './episodes/2026-11-19';
import {A_DURATIONS as A20, B_DURATIONS as B20, SecretSantaTirage, SurvieADeux2} from './episodes/2026-11-20';
import {A_DURATIONS as A21, B_DURATIONS as B21, MarcheNoelTotal, SamediJeSorsPas} from './episodes/2026-11-21';
import {A_DURATIONS as A22, B_DURATIONS as B22, AdditionArrive, DefiCinqDimanches} from './episodes/2026-11-22';
import {A_DURATIONS as A23, B_DURATIONS as B23, PovDecouvert, SurvieEtudiant1} from './episodes/2026-11-23';
import {A_DURATIONS as A24, B_DURATIONS as B24, BlackFridayVraieFausse, SurvieEtudiant2} from './episodes/2026-11-24';
import {A_DURATIONS as A25, B_DURATIONS as B25, SapinMatch, SpeedrunListeNoel} from './episodes/2026-11-25';
import {A_DURATIONS as A26, B_DURATIONS as B26, CalendrierAventColoc, GuirlandesPapa} from './episodes/2026-11-26';
import {A_DURATIONS as A27, B_DURATIONS as B27, ChauffageMatch, ReveillonChezToi} from './episodes/2026-11-27';
import {B2_DURATIONS, ReveillonChezToi2} from './episodes/2026-11-27-v2';
import {A_DURATIONS as A28, B_DURATIONS as B28, InflationPodium, Paie72Heures} from './episodes/2026-11-28';
import {A_DURATIONS as A29, B_DURATIONS as B29, AbonnementsConseil, LettrePereNoel} from './episodes/2026-11-29';
import {A_DURATIONS as A30, B_DURATIONS as B30, MeteoDecembre, SurvieBelleFamille} from './episodes/2026-11-30';
import {A_DURATIONS as A01, B_DURATIONS as B01, FantomesNoel, SurvieBelleFamille2} from './episodes/2026-12-01';
import {AssistantCadeaux, A_DURATIONS as A02, CarteMamie, B_DURATIONS as B02} from './episodes/2026-12-02';
import {A_DURATIONS as A15, BudgetLoyer30sEp1} from './episodes/2026-12-15';
import {A_DURATIONS as A17, BudgetLoyer30sEp2} from './episodes/2026-12-17';
import {A_DURATIONS as A19, BudgetLoyer30sEp3} from './episodes/2026-12-19';
import {A_DURATIONS as A21D, BudgetLoyer30sEp4} from './episodes/2026-12-21';
import {A_DURATIONS as A23D, BudgetLoyer30sEp5} from './episodes/2026-12-23';
import {A_DURATIONS as A25D, BudgetLoyer30sEp6} from './episodes/2026-12-25';
import {A_DURATIONS as A27D, BudgetLoyer30sEp7} from './episodes/2026-12-27';
import {A_DURATIONS as A29D, BudgetLoyer30sEp8} from './episodes/2026-12-29';
import {A_DURATIONS as A31D, BudgetLoyer30sEp9} from './episodes/2026-12-31';
import {A_DURATIONS as A02D, BudgetLoyer30sEp10} from './episodes/2027-01-02';
import {Galerie} from './Galerie';

type EpProps = {durations: number[]; audio?: string};

const ep = (id: string, component: React.FC<EpProps>, durations: number[]) => (
  <Composition key={id} id={id} component={component} fps={30} width={1080} height={1920}
    durationInFrames={totalFrames(durations)} defaultProps={{durations, audio: undefined} as EpProps}
    calculateMetadata={({props}) => ({durationInFrames: totalFrames(props.durations)})} />
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="galerie" component={Galerie} fps={30} width={1080} height={1920} durationInFrames={60} />
    {ep('gta6-compteur-heure', Gta6CompteurHeure, GTA_DURATIONS)}
    {ep('survie-a-deux-1', SurvieADeux1, A_DURATIONS)}
    {ep('calendrier-pompiers', CalendrierPompiers, B_DURATIONS)}
    {ep('survie-a-deux-2', SurvieADeux2, A20)}
    {ep('secret-santa-tirage', SecretSantaTirage, B20)}
    {ep('marche-noel-total', MarcheNoelTotal, A21)}
    {ep('samedi-je-sors-pas', SamediJeSorsPas, B21)}
    {ep('defi-cinq-dimanches', DefiCinqDimanches, A22)}
    {ep('addition-arrive', AdditionArrive, B22)}
    {ep('pov-decouvert', PovDecouvert, A23)}
    {ep('survie-etudiant-1', SurvieEtudiant1, B23)}
    {ep('survie-etudiant-2', SurvieEtudiant2, A24)}
    {ep('black-friday-vraie-fausse', BlackFridayVraieFausse, B24)}
    {ep('sapin-match', SapinMatch, A25)}
    {ep('speedrun-liste-noel', SpeedrunListeNoel, B25)}
    {ep('guirlandes-papa', GuirlandesPapa, A26)}
    {ep('calendrier-avent-coloc', CalendrierAventColoc, B26)}
    {ep('chauffage-match', ChauffageMatch, A27)}
    {ep('reveillon-chez-toi', ReveillonChezToi, B27)}
    {ep('reveillon-chez-toi-v2', ReveillonChezToi2 as React.FC<EpProps>, B2_DURATIONS)}
    {ep('inflation-podium', InflationPodium as React.FC<EpProps>, A28)}
    {ep('paie-72-heures', Paie72Heures as React.FC<EpProps>, B28)}
    {ep('abonnements-conseil', AbonnementsConseil as React.FC<EpProps>, A29)}
    {ep('lettre-pere-noel', LettrePereNoel as React.FC<EpProps>, B29)}
    {ep('meteo-decembre', MeteoDecembre as React.FC<EpProps>, A30)}
    {ep('survie-belle-famille-e1', SurvieBelleFamille as React.FC<EpProps>, B30)}
    {ep('survie-belle-famille-e2', SurvieBelleFamille2 as React.FC<EpProps>, A01)}
    {ep('fantomes-noel-4-fois', FantomesNoel as React.FC<EpProps>, B01)}
    {ep('assistant-cadeaux', AssistantCadeaux as React.FC<EpProps>, A02)}
    {ep('carte-mamie', CarteMamie as React.FC<EpProps>, B02)}
    {ep('budgetloyer-30s-ep01', BudgetLoyer30sEp1 as React.FC<EpProps>, A15)}
    {ep('budgetloyer-30s-ep02', BudgetLoyer30sEp2 as React.FC<EpProps>, A17)}
    {ep('budgetloyer-30s-ep03', BudgetLoyer30sEp3 as React.FC<EpProps>, A19)}
    {ep('budgetloyer-30s-ep04', BudgetLoyer30sEp4 as React.FC<EpProps>, A21D)}
    {ep('budgetloyer-30s-ep05', BudgetLoyer30sEp5 as React.FC<EpProps>, A23D)}
    {ep('budgetloyer-30s-ep06', BudgetLoyer30sEp6 as React.FC<EpProps>, A25D)}
    {ep('budgetloyer-30s-ep07', BudgetLoyer30sEp7 as React.FC<EpProps>, A27D)}
    {ep('budgetloyer-30s-ep08', BudgetLoyer30sEp8 as React.FC<EpProps>, A29D)}
    {ep('budgetloyer-30s-ep09', BudgetLoyer30sEp9 as React.FC<EpProps>, A31D)}
    {ep('budgetloyer-30s-ep10', BudgetLoyer30sEp10 as React.FC<EpProps>, A02D)}
  </>
);
