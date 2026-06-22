import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { DollarSign, TrendingDown, Wifi, CreditCard, Activity } from "lucide-react";
import { StaggerGroup, fadeUp } from "../primitives/AnimatedReveal";

const FEATURES = [
  { name: "priceDelta", importance: 100, desc: "Écart prix offre vs historique", icon: DollarSign, color: "var(--orange)" },
  { name: "churnScore", importance: 85, desc: "Score risque de départ", icon: TrendingDown, color: "var(--warning)" },
  { name: "dataGapGb", importance: 72, desc: "Écart consommation data", icon: Wifi, color: "var(--blue)" },
  { name: "avgMonthlySpend", importance: 58, desc: "Dépense mensuelle moyenne", icon: CreditCard, color: "var(--success)" },
  { name: "usageStability", importance: 44, desc: "Stabilité comportementale", icon: Activity, color: "var(--violet)" },
];

export function FeatureImportanceSlide() {
  return (
    <TitleContentSlide
      kicker="Explicabilité"
      title={
        <>
          Top 5 variables — <span className="text-gradient-orange">Clés du modèle NBO</span>
        </>
      }
      layoutVariant="default"
    >
      <StaggerGroup className="h-full flex flex-col justify-center gap-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div key={f.name} variants={fadeUp} className="card-premium p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-[18px] font-black text-white shrink-0" style={{ background: f.color }}>
                {i + 1}
              </div>
              <Icon size={24} style={{ color: f.color }} className="shrink-0" />
              <div className="w-[140px] shrink-0">
                <div className="text-[18px] font-bold font-mono" style={{ color: "var(--ink)" }}>{f.name}</div>
                <div className="text-[14px]" style={{ color: "var(--ink-soft)" }}>{f.desc}</div>
              </div>
              <div className="flex-1 h-6 rounded-full bg-black/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: f.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${f.importance}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                />
              </div>
              <div className="text-[24px] font-black tabular-nums w-[60px] text-right" style={{ color: f.color }}>
                {f.importance}%
              </div>
            </motion.div>
          );
        })}
      </StaggerGroup>
    </TitleContentSlide>
  );
}
