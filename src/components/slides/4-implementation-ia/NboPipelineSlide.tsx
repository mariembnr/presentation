import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Database,
  Search,
  Sliders,
  Package,
  Brain,
  Activity,
  Gift,
  ChevronRight,
} from "lucide-react";

const pipelineSteps = [
  {
    icon: Database,
    label: "Chargement profil client",
    desc: "Requête MongoDB → données client enrichies (historique, usage, offres)",
    color: "#3b82f6",
  },
  {
    icon: Search,
    label: "Extraction & validation des variables",
    desc: "Vérification intégrité des 44 features requises par le modèle",
    color: "#8b5cf6",
  },
  {
    icon: Sliders,
    label: "Prétraitement",
    desc: "Normalisation StandardScaler + encodage one-hot catégoriel",
    color: "#f97316",
  },
  {
    icon: Package,
    label: "Construction session NBO",
    desc: "Paires (client, offre) → priceDelta · dataGapGb · potentialRevenue",
    color: "#f59e0b",
  },
  {
    icon: Brain,
    label: "Passage XGBoost",
    desc: "300 arbres de décision en séquence (gradient boosting)",
    color: "#8b5cf6",
  },
  {
    icon: Activity,
    label: "Calcul probabilité",
    desc: "Fonction sigmoïde appliquée — seuil de décision = 0.41",
    color: "#3b82f6",
  },
  {
    icon: Gift,
    label: "Génération recommandation",
    desc: "Règles métier + justification textuelle pour l'agent CCI",
    color: "#f59e0b",
  },
];

export function NboPipelineSlide() {
  return (
    <TitleContentSlide
      kicker="Moteur NBO"
      title={
        <>
          Pipeline NBO —{" "}
          <span className="text-gradient-blue">7 étapes</span> vers la recommandation
        </>
      }
    >
      <div className="h-[700px] flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[95%] flex items-center justify-between gap-3">
          <div className="absolute inset-x-20 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-[#3b82f6] via-[#f59e0b] to-[#10b981] rounded-full opacity-20"></div>

          {pipelineSteps.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === pipelineSteps.length - 1;
            return (
              <div key={step.label} className="flex items-center gap-3 z-10">
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 100 }}
                  whileHover={{ y: -15, scale: 1.08 }}
                  className="relative flex flex-col items-center cursor-pointer"
                >
                  <motion.div
                    animate={{
                      boxShadow: [
                        `0 12px 30px -12px ${step.color}60`,
                        `0 18px 40px -14px ${step.color}80`,
                        `0 12px 30px -12px ${step.color}60`,
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-20 h-20 rounded-3xl flex items-center justify-center bg-white border-2"
                    style={{
                      borderColor: `${step.color}40`,
                    }}
                  >
                    <Icon size={48} style={{ color: step.color }} />
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.12 + 0.2 }}
                    className="absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-lg"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}, ${step.color}aa)`,
                      boxShadow: `0 6px 20px -8px ${step.color}70`,
                    }}
                  >
                    {i + 1}
                  </motion.div>

                  <div className="mt-4 text-center max-w-[160px]">
                    <div
                      className="font-black text-slate-800 text-lg leading-snug"
                      style={{ color: step.color }}
                    >
                      {step.label}
                    </div>
                    <div className="text-slate-500 text-xs font-medium mt-1 leading-tight">
                      {step.desc}
                    </div>
                  </div>
                </motion.div>

                {!isLast && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12 + 0.4 }}
                    className="flex items-center"
                  >
                    <ChevronRight size={40} style={{ color: "#64748b" }} />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </TitleContentSlide>
  );
}
