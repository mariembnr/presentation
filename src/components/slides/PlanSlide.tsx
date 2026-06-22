import { motion } from "framer-motion";
import { TitleContentSlide } from "./shared/TitleContentSlide";
import {
  Briefcase,
  Search,
  Wrench,
  BrainCircuit,
  BarChart3,
  Rocket,
} from "lucide-react";

const CHAPTERS = [
  {
    num: "01",
    icon: Briefcase,
    title: "Compréhension Métier",
    subtitle: "BillCom · Secteur télécom · Problématique · Objectifs · KPIs",
    color: "var(--orange)",
  },
  {
    num: "02",
    icon: Search,
    title: "Compréhension des Données",
    subtitle: "Sources CRM · Catalogue · EDA · Qualité des données",
    color: "var(--blue)",
  },
  {
    num: "03",
    icon: Wrench,
    title: "Préparation des Données",
    subtitle: "Pipeline · Nettoyage · Ingénierie des features · 44 variables",
    color: "var(--orange)",
  },
  {
    num: "04",
    icon: BrainCircuit,
    title: "Modélisation",
    subtitle: "XGBoost NBO · Churn · Scoring client · CTI",
    color: "var(--blue)",
  },
  {
    num: "05",
    icon: BarChart3,
    title: "Évaluation",
    subtitle: "Métriques · Résultats · Analyse critique · Limites",
    color: "var(--orange)",
  },
  {
    num: "06",
    icon: Rocket,
    title: "Déploiement",
    subtitle: "Architecture · Interfaces · Démo · Perspectives",
    color: "var(--blue)",
  },
];

export function PlanSlide() {
  return (
    <TitleContentSlide
      kicker="SOMMAIRE"
      title=""
    >
      <div className="h-full flex items-center justify-center">
        <div className="grid grid-cols-2 gap-x-10 gap-y-5">
        {CHAPTERS.map((ch, i) => {
          const Icon = ch.icon;
          return (
            <motion.div
              key={ch.num}
              initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className="card-premium p-6 flex items-center gap-6 relative overflow-hidden"
              style={{ borderLeft: `6px solid ${ch.color}` }}
            >
              <div
                className="text-[64px] font-extrabold leading-none tabular-nums"
                style={{ color: ch.color, opacity: 0.85 }}
              >
                {ch.num}
              </div>
              <div className="flex-1">
                <div className="text-[30px] font-bold text-[color:var(--ink)]">{ch.title}</div>
                <div className="text-[20px] text-[color:var(--ink-soft)] mt-1">{ch.subtitle}</div>
              </div>
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: `${ch.color}18` }}
              >
                <Icon size={34} style={{ color: ch.color }} />
              </div>
            </motion.div>
          );
        })}
        </div>
      </div>
    </TitleContentSlide>
  );
}
