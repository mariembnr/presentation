import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { AlertTriangle, Database, Zap, TrendingUp } from "lucide-react";

const ORANGE = "#f59e0b";
const RED = "oklch(0.74 0.19 30)";
const BLUE = "#3b82f6";

const card3d = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

const limits = [
  {
    icon: Database,
    title: "Corpus partiellement synthétique",
    impact: "Performances surestimées",
    detail: "Clients générés par scripts → distributions plus propres que la réalité. AUC Churn 0.987 attendu à 0.85-0.90 en production.",
    color: RED,
    mitigation: "Valider sur 6 mois de données réelles avant industrialisation",
  },
  {
    icon: Zap,
    title: "Écart profils enrichis vs. utilisés",
    impact: "Potentiel ML sous-exploité",
    detail: "44 variables calculées, mais seulement 15-20 transmises au service ML dans certains appels applicatifs.",
    color: ORANGE,
    mitigation: "Aligner payloads backend → service ML avec profils complets MongoDB",
  },
  {
    icon: TrendingUp,
    title: "Généralisation à prouver",
    impact: "Dérive de modèle attendue",
    detail: "Écart train/test < 2% sur synthétique. Attendu 8-10% en production avec comportements clients réels plus bruités.",
    color: BLUE,
    mitigation: "Monitoring drift en continu + réentraînement trimestriel",
  },
];

export function LimitesSlide() {
  return (
    <TitleContentSlide
      kicker="Évaluation critique"
      title={
        <>
          Limites reconnues —{" "}
          <span className="text-gradient-orange">Honnêteté scientifique</span>
        </>
      }
    >
      <div className="flex flex-col gap-5 h-full justify-center">
        {/* Warning banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl px-8 py-6 flex items-start gap-5"
          style={{
            background: "linear-gradient(135deg, oklch(0.14 0.03 250 / 0.92), oklch(0.10 0.02 255 / 0.88))",
            border: `2px solid ${RED}40`,
            boxShadow: `0 12px 40px -10px ${RED}30`,
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: `${RED}20`, border: `2px solid ${RED}40` }}
          >
            <AlertTriangle size={28} style={{ color: RED }} />
          </div>
          <div>
            <div className="text-[20px] font-black text-white mb-2">
              Prototype de recherche — validation terrain requise
            </div>
            <div className="text-[15px] text-slate-300 leading-relaxed">
              Ce projet démontre la <strong style={{ color: ORANGE }}>faisabilité technique</strong> d'un CRM intelligent basé sur CRISP-DM et XGBoost.
              Les résultats sont <strong style={{ color: RED }}>prometteurs mais non généralisables</strong> sans validation sur données réelles sur 6-12 mois.
            </div>
          </div>
        </motion.div>

        {/* 3 Limit cards */}
        <div className="grid grid-cols-3 gap-5">
          {limits.map((lim, i) => {
            const Icon = lim.icon;
            return (
              <motion.div
                key={lim.title}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.3 + i * 0.15,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="rounded-3xl p-6 flex flex-col relative overflow-hidden"
                style={{
                  ...card3d(lim.color),
                  borderTop: `4px solid ${lim.color}`,
                }}
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${lim.color}12, transparent 60%)`,
                  }}
                />

                {/* Icon + Title */}
                <div className="flex items-start gap-4 mb-4 relative">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${lim.color}18` }}
                  >
                    <Icon size={24} style={{ color: lim.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[16px] font-black text-slate-800 leading-tight mb-1">
                      {lim.title}
                    </div>
                    <div
                      className="text-[12px] font-bold px-2 py-0.5 rounded-md inline-block"
                      style={{ background: `${lim.color}15`, color: lim.color }}
                    >
                      {lim.impact}
                    </div>
                  </div>
                </div>

                {/* Detail */}
                <div className="text-[13px] text-slate-600 leading-relaxed mb-4 relative">
                  {lim.detail}
                </div>

                {/* Mitigation */}
                <div
                  className="rounded-xl px-4 py-3 mt-auto relative"
                  style={{
                    background: `${lim.color}08`,
                    border: `1px solid ${lim.color}20`,
                  }}
                >
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    ✓ Mitigation
                  </div>
                  <div className="text-[12px] text-slate-700 font-semibold leading-snug">
                    {lim.mitigation}
                  </div>
                </div>

                {/* Bottom accent */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                  style={{ background: `linear-gradient(90deg, ${lim.color}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Footer insight */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="text-center text-[14px] text-slate-500 italic"
        >
          <strong style={{ color: BLUE }}>Démarche scientifique assumée</strong> : reconnaître les limites renforce la crédibilité du projet
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
