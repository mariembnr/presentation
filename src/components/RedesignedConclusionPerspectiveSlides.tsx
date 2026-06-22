import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  FlaskConical,
  GitBranch,
  MessageSquareText,
  Rocket,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { TitleContentSlide } from "./slides/shared/TitleContentSlide";
import { StaggerGroup, fadeUp } from "./slides/primitives/AnimatedReveal";

const COLORS = {
  blue: "#3b82f6",
  orange: "#f59e0b",
  violet: "#8b5cf6",
  green: "#10b981",
  amber: "oklch(0.78 0.16 75)",
};

const glassCard = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.96), rgba(248,250,252,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 26px 70px -34px ${accent}85, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(18px)",
});

const orbitItems = [
  { icon: ShieldCheck, label: "Securite", color: COLORS.green, x: 50, y: 6, delay: 0 },
  { icon: Database, label: "Donnees", color: COLORS.blue, x: 78, y: 22, delay: 0.1 },
  { icon: Sparkles, label: "NBO", color: COLORS.orange, x: 86, y: 56, delay: 0.2 },
  { icon: TrendingUp, label: "Churn", color: COLORS.violet, x: 66, y: 82, delay: 0.3 },
  { icon: MessageSquareText, label: "CTI", color: COLORS.blue, x: 30, y: 82, delay: 0.4 },
  { icon: BarChart3, label: "Reporting", color: COLORS.amber, x: 12, y: 56, delay: 0.5 },
  { icon: UsersRound, label: "Agents", color: COLORS.green, x: 20, y: 22, delay: 0.6 },
];

const roadmap = [
  {
    horizon: "Court terme",
    period: "0-3 mois",
    icon: Database,
    color: COLORS.blue,
    title: "Fiabiliser les donnees",
    actions: ["Aligner MongoDB et service ML", "Automatiser la preparation", "Controler la qualite des profils"],
    outcome: "Recommandations plus stables",
  },
  {
    horizon: "Moyen terme",
    period: "3-6 mois",
    icon: UsersRound,
    color: COLORS.orange,
    title: "Valider avec les agents",
    actions: ["Lancer un pilote commercial", "Collecter les retours terrain", "Ajuster dashboards et CTI"],
    outcome: "Adoption utilisateur mesuree",
  },
  {
    horizon: "Long terme",
    period: "6-12 mois",
    icon: Rocket,
    color: COLORS.violet,
    title: "Industrialiser la plateforme",
    actions: ["Exploiter des donnees reelles", "Automatiser le reentrainement", "Etendre aux canaux omnicanaux"],
    outcome: "Passage vers la production",
  },
];

const enablers = [
  { icon: Settings2, label: "MLOps", text: "versioning, monitoring et reentrainement", color: COLORS.blue },
  { icon: ShieldCheck, label: "Conformite", text: "roles, securite et tracabilite", color: COLORS.green },
  { icon: FlaskConical, label: "Explicabilite", text: "indicateurs compris par le metier", color: COLORS.orange },
  { icon: GitBranch, label: "Extension", text: "nouveaux canaux et cas d'usage", color: COLORS.violet },
];

export function RedesignedConclusionSlide() {
  return (
    <TitleContentSlide
      kicker="Synthese & conclusion"
      title={
        <>
          CCI transforme les donnees en <span className="text-gradient-orange">actions commerciales</span>
        </>
      }
    >
      <div className="h-full grid grid-cols-[0.82fr_1.18fr] gap-10 items-center">
        <StaggerGroup className="flex flex-col justify-center gap-5">
          <motion.div variants={fadeUp} className="card-premium p-8 relative overflow-hidden min-h-[310px]">
            <div className="absolute -right-16 -top-16 opacity-[0.07]" style={{ color: COLORS.orange }}>
              <CheckCircle2 size={220} strokeWidth={1.4} />
            </div>
            <div className="relative flex flex-col gap-5">
              <div
                className="w-18 h-18 rounded-[24px] flex items-center justify-center text-white shadow-xl"
                style={{
                  width: 72,
                  height: 72,
                  background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.blue})`,
                  boxShadow: `0 22px 55px -22px ${COLORS.orange}`,
                }}
              >
                <CheckCircle2 size={36} />
              </div>
              <div>
                <div className="text-[34px] font-black text-slate-850 leading-tight mb-4">Objectif atteint</div>
                <p className="text-[19px] leading-relaxed text-slate-650 font-medium">
                  La plateforme CCI relie CRM, prediction, recommandation NBO et assistant CTI pour aider les agents et les administrateurs a passer plus vite de l'information a la decision.
                </p>
              </div>
              <div className="h-[5px] w-40 rounded-full" style={{ background: `linear-gradient(90deg, ${COLORS.orange}, ${COLORS.blue})` }} />
            </div>
          </motion.div>
        </StaggerGroup>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.6 }}
          className="relative h-[610px] flex items-center justify-center"
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 760 610">
            {[0, 1, 2, 3].map((wave) => (
              <motion.circle
                key={wave}
                cx="380"
                cy="305"
                r="118"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="8 14"
                style={{ filter: "drop-shadow(0 0 10px rgba(245, 158, 11, 0.4))" }}
                animate={{ r: [118, 285], opacity: [0.55, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, delay: wave * 0.72, ease: "easeOut" }}
              />
            ))}
          </svg>

          {[500, 390, 280].map((size, index) => (
            <motion.div
              key={size}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: size,
                height: size,
                border: `${index === 0 ? 2 : 1.5}px solid ${index % 2 ? "rgba(59, 130, 246, 0.25)" : "oklch(0.78 0.16 55 / 0.24)"}`,
              }}
              animate={{ rotate: index % 2 ? 360 : -360 }}
              transition={{ duration: 22 + index * 6, repeat: Infinity, ease: "linear" }}
            >
              {[0, 1, 2].map((dot) => {
                const angle = (dot / 3) * Math.PI * 2 + index * 0.5;
                const radius = size / 2;
                const color = index % 2 ? COLORS.blue : COLORS.orange;
                return (
                  <div
                    key={dot}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      background: color,
                      boxShadow: `0 0 14px ${color}`,
                      left: `calc(50% + ${Math.cos(angle) * radius}px - 6px)`,
                      top: `calc(50% + ${Math.sin(angle) * radius}px - 6px)`,
                    }}
                  />
                );
              })}
            </motion.div>
          ))}

          <motion.div
            initial={{ scale: 0, rotate: -35 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.35 }}
            className="relative z-10 w-[210px] h-[210px] rounded-[42%] flex flex-col items-center justify-center text-white"
            style={{
              background: "radial-gradient(circle at 30% 25%, #ffffff80, transparent 55%), linear-gradient(135deg, var(--orange), var(--blue))",
              boxShadow: "0 0 90px oklch(0.78 0.16 55 / 0.58), 0 32px 90px -24px oklch(0.72 0.13 235 / 0.52)",
            }}
          >
            <Bot size={76} className="animate-pulse" style={{ animationDuration: "3s" }} />
            <div className="text-[36px] font-black mt-1">CCI</div>
            <div className="text-[11px] opacity-85 tracking-[0.22em] uppercase mt-1">CRM intelligent</div>
          </motion.div>

          {orbitItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ opacity: { delay: 0.52 + item.delay }, scale: { delay: 0.52 + item.delay }, y: { duration: 3.2, repeat: Infinity, delay: item.delay } }}
                className="absolute z-20 flex flex-col items-center gap-2 text-center"
                style={{ left: `${item.x}%`, top: `${item.y}%`, transform: "translate(-50%, -50%)" }}
              >
                <div
                  className="w-[78px] h-[78px] rounded-[24px] flex items-center justify-center bg-white/85 backdrop-blur-xl"
                  style={{ border: `2px solid ${item.color}35`, boxShadow: `0 22px 55px -26px ${item.color}` }}
                >
                  <Icon size={34} style={{ color: item.color }} />
                </div>
                <div className="text-[15px] font-black text-slate-800 leading-none">{item.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}

export function RedesignedPerspectivesSlide() {
  return (
    <TitleContentSlide
      kicker="Perspectives"
      title={
        <>
          La trajectoire vers une <span className="text-gradient-orange">plateforme industrialisee</span>
        </>
      }
    >
      <div className="h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.6 }}
          className="relative h-[650px] w-full max-w-[1320px] flex items-center justify-center"
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1320 650">
            <defs>
              <linearGradient id="perspective-path" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={COLORS.blue} />
                <stop offset="52%" stopColor={COLORS.orange} />
                <stop offset="100%" stopColor={COLORS.violet} />
              </linearGradient>
            </defs>
            <motion.path
              d="M 160 455 C 310 190, 545 170, 660 320 C 790 485, 1010 340, 1160 145"
              fill="none"
              stroke="url(#perspective-path)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="16 20"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.76 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              style={{ filter: "drop-shadow(0 0 18px oklch(0.72 0.13 235 / 0.35))" }}
            />
            {[0, 1, 2, 3].map((wave) => (
              <motion.circle
                key={wave}
                cx="660"
                cy="325"
                r="112"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeDasharray="7 15"
                animate={{ r: [112, 310], opacity: [0.42, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, delay: wave * 0.75, ease: "easeOut" }}
              />
            ))}
          </svg>

          {[560, 430, 300].map((size, index) => (
            <motion.div
              key={size}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: size,
                height: size,
                border: `${index === 0 ? 2 : 1.5}px solid ${index % 2 ? "oklch(0.78 0.16 55 / 0.24)" : "oklch(0.72 0.13 235 / 0.22)"}`,
              }}
              animate={{ rotate: index % 2 ? -360 : 360 }}
              transition={{ duration: 24 + index * 6, repeat: Infinity, ease: "linear" }}
            />
          ))}

          <motion.div
            initial={{ scale: 0, rotate: -28 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.35 }}
            className="relative z-10 w-[235px] h-[235px] rounded-[42%] flex flex-col items-center justify-center text-white"
            style={{
              background: "radial-gradient(circle at 30% 25%, #ffffff80, transparent 55%), linear-gradient(135deg, var(--blue), var(--orange))",
              boxShadow: "0 0 95px oklch(0.72 0.13 235 / 0.55), 0 34px 95px -24px oklch(0.78 0.16 55 / 0.52)",
            }}
          >
            <Rocket size={84} className="animate-pulse" style={{ animationDuration: "3s" }} />
            <div className="text-[34px] font-black mt-2">Scale-up</div>
            <div className="text-[11px] opacity-85 tracking-[0.22em] uppercase mt-1">CCI production</div>
          </motion.div>

          {roadmap.map((phase, index) => {
            const Icon = phase.icon;
            const positions = [
              { x: 15, y: 67 },
              { x: 50, y: 13 },
              { x: 85, y: 67 },
            ];
            const pos = positions[index];
            return (
              <motion.div
                key={phase.horizon}
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ opacity: { delay: 0.52 + index * 0.12 }, scale: { delay: 0.52 + index * 0.12 }, y: { duration: 3.3, repeat: Infinity, delay: index * 0.24 } }}
                className="absolute z-20 w-[270px] text-center"
                style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
              >
                <div className="mx-auto w-[96px] h-[96px] rounded-[30px] flex items-center justify-center bg-white/85 backdrop-blur-xl" style={{ border: `2px solid ${phase.color}35`, boxShadow: `0 24px 60px -28px ${phase.color}` }}>
                  <Icon size={42} style={{ color: phase.color }} />
                </div>
                <div className="mt-3 text-[12px] font-black uppercase tracking-[0.14em]" style={{ color: phase.color }}>{phase.period}</div>
                <div className="text-[22px] font-black text-slate-850 leading-tight mt-1">{phase.title}</div>
                <div className="text-[13px] leading-snug text-slate-600 font-semibold mt-2">{phase.outcome}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
