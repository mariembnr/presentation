import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { ArrowUpRight, Database, FlaskConical, GitBranch, Rocket, Settings2, ShieldCheck, Target, UsersRound } from "lucide-react";

const COLORS = {
  blue: "#3b82f6",
  orange: "#f59e0b",
  violet: "#8b5cf6",
  green: "#10b981",
};

const cardStyle = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,250,252,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 24px 60px -26px ${accent}75, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(18px)",
});

const roadmap = [
  {
    horizon: "Court terme",
    period: "0-3 mois",
    icon: Database,
    color: COLORS.blue,
    headline: "Fiabiliser les données",
    actions: ["Alignement MongoDB et service ML", "Automatisation de la préparation", "Contrôle qualité des profils clients"],
    outcome: "Recommandations plus stables",
  },
  {
    horizon: "Moyen terme",
    period: "3-6 mois",
    icon: UsersRound,
    color: COLORS.orange,
    headline: "Valider avec les agents",
    actions: ["Phase pilote commerciale", "Collecte des retours terrain", "Ajustement des dashboards et du CTI"],
    outcome: "Adoption utilisateur mesurée",
  },
  {
    horizon: "Long terme",
    period: "6-12 mois",
    icon: Rocket,
    color: COLORS.violet,
    headline: "Industrialiser la plateforme",
    actions: ["Données réelles à grande échelle", "Réentraînement automatique", "Recommandations omnicanales"],
    outcome: "Passage vers la production",
  },
];

const enablers = [
  { icon: Settings2, label: "MLOps", text: "versioning, monitoring et réentraînement", color: COLORS.blue },
  { icon: ShieldCheck, label: "Conformité", text: "sécurité, rôles et traçabilité", color: COLORS.green },
  { icon: FlaskConical, label: "Explicabilité", text: "indicateurs compréhensibles par le métier", color: COLORS.orange },
  { icon: GitBranch, label: "Extension", text: "nouveaux canaux et cas d'usage", color: COLORS.violet },
];

export function PerspectivesSlide() {
  return (
    <TitleContentSlide
      kicker="Perspectives"
      title={
        <>
          De la preuve de concept à une <span className="text-gradient-orange">plateforme industrialisée</span>
        </>
      }
    >
      <div className="h-full flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-5 flex-1">
          {roadmap.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.horizon}
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + index * 0.14, type: "spring", stiffness: 110 }}
                className="rounded-[28px] p-6 relative overflow-hidden flex flex-col"
                style={{ ...cardStyle(phase.color), borderTop: `6px solid ${phase.color}` }}
              >
                <div className="absolute -right-9 -top-9 opacity-[0.06]" style={{ color: phase.color }}>
                  <Icon size={158} strokeWidth={1.8} />
                </div>

                <div className="relative flex items-center justify-between mb-6">
                  <div>
                    <div className="text-[12px] font-black uppercase tracking-[0.18em]" style={{ color: phase.color }}>{phase.horizon}</div>
                    <div className="text-[28px] font-black text-slate-850 leading-tight mt-1">{phase.period}</div>
                  </div>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${phase.color}15`, border: `2px solid ${phase.color}32` }}>
                    <Icon size={27} style={{ color: phase.color }} />
                  </div>
                </div>

                <div className="relative text-[23px] font-black text-slate-800 leading-tight mb-5">{phase.headline}</div>
                <div className="relative space-y-3 flex-1">
                  {phase.actions.map((action, actionIndex) => (
                    <motion.div
                      key={action}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.14 + actionIndex * 0.06 }}
                      className="flex items-start gap-3 text-[14px] leading-snug font-semibold text-slate-650"
                    >
                      <ArrowUpRight size={16} className="mt-0.5 shrink-0" style={{ color: phase.color }} />
                      <span>{action}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.75 + index * 0.12, duration: 0.65 }}
                  className="h-[3px] rounded-full my-5 origin-left"
                  style={{ background: `linear-gradient(90deg, ${phase.color}, transparent)` }}
                />

                <div className="relative rounded-2xl px-4 py-3 text-center text-[15px] font-black" style={{ background: `${phase.color}10`, color: phase.color, border: `1.5px solid ${phase.color}25` }}>
                  {phase.outcome}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-[28px] p-5"
          style={cardStyle(COLORS.green)}
        >
          <div className="grid grid-cols-[0.9fr_1.6fr] gap-6 items-center">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-[22px] flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.blue})` }}>
                <Target size={30} className="text-white" />
              </div>
              <div>
                <div className="text-[23px] font-black text-slate-850 leading-tight">Conditions de réussite</div>
                <div className="text-[13px] text-slate-500 font-semibold mt-1">Ce qui permettra le passage à l'échelle</div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {enablers.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85 + index * 0.07 }}
                    className="rounded-2xl p-4 min-h-[112px]"
                    style={{ background: `${item.color}10`, border: `1.5px solid ${item.color}24` }}
                  >
                    <Icon size={22} style={{ color: item.color }} />
                    <div className="text-[15px] font-black text-slate-800 mt-2">{item.label}</div>
                    <div className="text-[11px] leading-snug text-slate-600 mt-1">{item.text}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
