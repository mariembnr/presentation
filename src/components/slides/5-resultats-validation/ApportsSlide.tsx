import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { Sparkles, GitBranch, Brain, Shield, Zap, Award } from "lucide-react";

const ORANGE = "#f59e0b";
const BLUE = "#3b82f6";
const PURPLE = "#8b5cf6";
const GREEN = "#10b981";

const card3d = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

const innovations = [
  {
    icon: GitBranch,
    title: "Intégration complète CRISP-DM",
    desc: "Pipeline end-to-end : Business → Data → Preparation → Modeling → Evaluation → Deployment",
    diff: "vs. solutions existantes : silos ML séparés du métier",
    color: BLUE,
  },
  {
    icon: Brain,
    title: "CTI — Assistant IA spécialisé télécom",
    desc: "RAG contextualisé + contrôle par rôle + réponses < 200ms sans hallucination",
    diff: "vs. ChatGPT générique : zéro risque de fuite, domaine métier maîtrisé",
    color: PURPLE,
  },
  {
    icon: Shield,
    title: "Explicabilité native XGBoost",
    desc: "Feature importance affichée à l'agent : priceDelta, churnScore, dataGapGb",
    diff: "vs. boîtes noires propriétaires : confiance agent + conformité RGPD",
    color: ORANGE,
  },
  {
    icon: Zap,
    title: "Architecture 3-tiers modulaire",
    desc: "React + Express + FastAPI → découplage frontend/backend/ML",
    diff: "vs. monolithes : évolutivité, testabilité, déploiement indépendant",
    color: GREEN,
  },
];

const metrics = [
  { label: "Rappel NBO", value: "82.2%", sub: "Peu d'opportunités manquées", color: GREEN },
  { label: "AUC-ROC", value: "0.838", sub: "Au-dessus médiane secteur (0.80)", color: ORANGE },
  { label: "Latence API", value: "<200ms", sub: "Temps réel garanti", color: BLUE },
  { label: "Tests CTI", value: "246/246", sub: "Production-ready", color: PURPLE },
];

export function ApportsSlide() {
  return (
    <TitleContentSlide
      kicker="Innovation & Apports"
      title={
        <>
          Contributions uniques —{" "}
          <span className="text-gradient-orange">Valeur différenciante</span>
        </>
      }
    >
      <div className="flex flex-col gap-6 h-full">
        {/* 4 Innovation cards */}
        <div className="grid grid-cols-2 gap-5 flex-1">
          {innovations.map((innov, i) => {
            const Icon = innov.icon;
            return (
              <motion.div
                key={innov.title}
                initial={{ opacity: 0, y: 40, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  delay: 0.25 + i * 0.12,
                  type: "spring",
                  stiffness: 110,
                }}
                whileHover={{ y: -8, scale: 1.02, rotate: 0.5 }}
                className="rounded-3xl p-6 flex flex-col relative overflow-hidden cursor-default"
                style={{
                  ...card3d(innov.color),
                  borderLeft: `5px solid ${innov.color}`,
                }}
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${innov.color}15, transparent 70%)`,
                    transform: "translate(40%, -40%)",
                  }}
                />

                {/* Icon + Title */}
                <div className="flex items-start gap-4 mb-4 relative">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${innov.color}18`,
                      border: `2px solid ${innov.color}30`,
                    }}
                  >
                    <Icon size={26} style={{ color: innov.color }} strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[17px] font-black text-slate-800 leading-tight mb-2">
                      {innov.title}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="text-[13px] text-slate-700 leading-relaxed mb-3 relative">
                  {innov.desc}
                </div>

                {/* Differentiator */}
                <div
                  className="rounded-xl px-4 py-3 mt-auto relative"
                  style={{
                    background: `${innov.color}10`,
                    border: `1.5px solid ${innov.color}25`,
                  }}
                >
                  <div className="text-[10px] font-black uppercase tracking-wider mb-1" style={{ color: innov.color }}>
                    ⚡ Différenciation
                  </div>
                  <div className="text-[12px] text-slate-700 font-bold leading-snug">
                    {innov.diff}
                  </div>
                </div>

                {/* Shimmer effect */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.9 }}
                  style={{ background: `linear-gradient(90deg, ${innov.color}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Metrics footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="grid grid-cols-4 gap-4"
        >
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className="rounded-2xl p-4 text-center relative overflow-hidden"
              style={card3d(m.color)}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${m.color}12, transparent 60%)`,
                }}
              />
              <div className="text-[24px] font-black leading-none relative" style={{ color: m.color }}>
                {m.value}
              </div>
              <div className="text-[12px] font-bold text-slate-700 mt-1 relative">
                {m.label}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5 relative">
                {m.sub}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Award callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, type: "spring", stiffness: 120 }}
          className="flex items-center justify-center gap-3 py-3"
        >
          <Award size={20} style={{ color: ORANGE }} />
          <span className="text-[15px] font-black text-slate-700">
            Projet{" "}
            <span style={{ color: ORANGE }}>publication-ready</span> : méthodologie CRISP-DM rigoureuse + résultats reproductibles
          </span>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
