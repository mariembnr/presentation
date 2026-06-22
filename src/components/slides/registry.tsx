import type { ReactNode } from "react";
import { CoverSlide } from "./CoverSlide";
import { PlanSlide } from "./PlanSlide";
import { SectionTransitionSlide } from "./shared/SectionTransitionSlide";

import {
  BillComSlide,
  ContexteSlide,
  ProblematiqueSlide,
  ObjectifsSlide,
  BesoinsSlide,
  NonFunctionalBesoinsSlide,
} from './1-introduction';

import { EtatArtSlide, CrispDmSlide } from "./2-etat-art-methodologie";

import {
  ArchitectureSlide,
  DataSourcesSlide,
  PipelineSlide,
  FeatureEngineeringSlide,
} from "./3-conception-architecture";

import {
  NboIntroSlide,
  ModelChoixSlide,
  NboPipelineSlide,
  ChurnSlide,
  CtiSlide,
  NboTreeSlide,
} from "./4-implementation-ia";

import {
  ResultsSlide,
  ConfusionMatrixSlide,
  FeatureImportanceSlide,
} from "./5-resultats-validation";

import {
  VideoSlide,
  ImpactBusinessSlide,
  InterfaceAgentSlide,
  InterfaceAdminSlide,
} from "./7-demo-valeur";

import {
  PerspectivesSlide,
  ConclusionSlide,
  MerciSlide,
} from "./6-conclusion-perspectives";

export type SlideDef = {
  id: string;
  title: string;
  component: () => ReactNode;
};

export const slides: SlideDef[] = [
  { id: "cover", title: "Page de garde", component: CoverSlide },
  { id: "plan", title: "Plan de la présentation", component: PlanSlide },

  // Phase 01 — Compréhension Métier
  {
    id: "s1",
    title: "Phase 01 — Compréhension Métier",
    component: () => <SectionTransitionSlide number="01" title="Compréhension Métier" />,
  },
  { id: "billcom", title: "Présentation de BillCom Consulting", component: BillComSlide },
  { id: "contexte", title: "Contexte du Secteur Télécom", component: ContexteSlide },
  { id: "probleme", title: "Problématique & Enjeux", component: ProblematiqueSlide },
  { id: "objectifs", title: "Objectifs du Projet CCI", component: ObjectifsSlide },
  { id: "besoins", title: "Besoins Métier, KPIs & Parties Prenantes", component: BesoinsSlide },
  { id: "besoins-non-fonctionnels", title: "Besoins non fonctionnels", component: NonFunctionalBesoinsSlide },
  { id: "crispdm", title: "Méthodologie CRISP-DM appliquée à CCI", component: CrispDmSlide },

  // Phase 02 — Compréhension des Données
  {
    id: "s2",
    title: "Phase 02 — Compréhension des Données",
    component: () => <SectionTransitionSlide number="02" title="Compréhension des Données" />,
  },
  { id: "etat-art", title: "Positionnement CCI & État de l'Art", component: EtatArtSlide },
  { id: "data", title: "Sources de données & Structure CRM", component: DataSourcesSlide },

  // Phase 03 — Préparation des Données
  {
    id: "s3",
    title: "Phase 03 — Préparation des Données",
    component: () => <SectionTransitionSlide number="03" title="Préparation des Données" />,
  },
  { id: "pipeline", title: "Pipeline de Préparation des Données", component: PipelineSlide },
  { id: "feat-eng", title: "Ingénierie des Features — 44 Variables", component: FeatureEngineeringSlide },

  // Phase 04 — Modélisation
  {
    id: "s4",
    title: "Phase 04 — Modélisation",
    component: () => <SectionTransitionSlide number="04" title="Modélisation" />,
  },


  { id: "nbo-pipeline", title: "Pipeline du Moteur NBO", component: NboPipelineSlide },
  { id: "nbo-tree", title: "Simulateur Arbre NBO", component: NboTreeSlide },
  { id: "churn", title: "Prédiction du Churn", component: ChurnSlide },
  { id: "cti", title: "CTI — Conseiller Télécom Intelligent", component: CtiSlide },

  // Phase 05 — Évaluation
  {
    id: "s5",
    title: "Phase 05 — Évaluation",
    component: () => <SectionTransitionSlide number="05" title="Évaluation" />,
  },
  { id: "results", title: "Résultats NBO — Métriques", component: ResultsSlide },
  { id: "confusion", title: "Matrice de confusion & AUC-ROC", component: ConfusionMatrixSlide },
  { id: "feat-imp", title: "Importance des Features & Explicabilité", component: FeatureImportanceSlide },

  // Phase 06 — Déploiement
  {
    id: "s6",
    title: "Phase 06 — Déploiement",
    component: () => <SectionTransitionSlide number="06" title="Déploiement" />,
  },
  { id: "archi", title: "Architecture Technique 3-tiers", component: ArchitectureSlide },
  { id: "video-demo", title: "Démonstration Vidéo", component: VideoSlide },

  { id: "conclusion", title: "Synthèse & Conclusion", component: ConclusionSlide },
  { id: "perspectives", title: "Perspectives d'Amélioration", component: PerspectivesSlide },
  { id: "merci", title: "Merci pour votre attention", component: MerciSlide },
];
