import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  BarChart3,
  BrainCircuit,
  CheckCircle,
  AlertTriangle,
  Bot,
  Users,
  TrendingUp,
  Crown,
  PieChart,
  User,
  Shield,
} from "lucide-react";

const agentNeeds = [
  { icon: BarChart3, label: "KPI Temps Réel", desc: "Clients suivis, revenus, churn", color: "var(--blue)", x: -95, y: 60 },
  { icon: BrainCircuit, label: "Recommandations NBO", desc: "Offres XGBoost personnalisées", color: "var(--orange)", x: -115, y: 170 },
  { icon: AlertTriangle, label: "Alertes Churn", desc: "Clients à risque prioritaires", color: "var(--red)", x: -95, y: 280 },
  { icon: Bot, label: "Assistant CTI", desc: "Réponses CRM < 200ms", color: "var(--violet)", x: -30, y: 390 },
  { icon: CheckCircle, label: "Actions Rapides", desc: "Accept./rejet instantanés", color: "var(--green)", x: 150, y: 458 },
];

const adminNeeds = [
  { icon: Users, label: "Gestion Agents", desc: "Agents actifs & droits", color: "var(--orange)", x: 238, y: 60 },
  { icon: Crown, label: "Top Performers", desc: "Classement par revenu", color: "var(--blue)", x: 352, y: 170 },
  { icon: TrendingUp, label: "KPI Globaux", desc: "Clients, revenus, conversion", color: "var(--green)", x: 372, y: 280 },
  { icon: PieChart, label: "Segments Clients", desc: "VIP, Growth, Standard, At-Risk", color: "var(--violet)", x: 282, y: 390 },
  { icon: BarChart3, label: "Analyse Offres", desc: "Offres les plus acceptées", color: "var(--orange)", x: 80, y: 458 },
];

function OrbitNeed({
  item,
  delay,
}: {
  item: (typeof agentNeeds)[0];
  delay: number;
}) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08, y: -3 }}
      className="absolute z-20 flex h-[80px] flex-col items-center gap-1 rounded-2xl px-5 py-4"
      style={{
        left: item.x,
        top: item.y,
        width: 280,
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(248,246,240,0.95))",
        border: `2px solid ${item.color}30`,
        boxShadow: `0 20px 44px -26px ${item.color}40, 0 1px 0 rgba(255,255,255,0.85) inset`,
        backdropFilter: "blur(18px)",
      }}
    >
      <div className="flex items-center gap-4 w-full">
        <div
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
          style={{ background: `${item.color}20` }}
        >
          <Icon size={24} style={{ color: item.color }} />
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <div
            className="text-[17px] font-black leading-tight"
            style={{ color: item.color }}
          >
            {item.label}
          </div>
          <div className="text-[12px] font-medium text-slate-500 leading-snug">
            {item.desc}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PersonaNode({
  label,
  sublabel,
  icon: Icon,
  color,
  side,
}: {
  label: string;
  sublabel: string;
  icon: React.FC<{ size: number; style: object }>;
  color: string;
  side: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.35, type: "spring", stiffness: 90, damping: 16 }}
      className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: side === "left" ? 0 : 1,
        }}
        className="grid h-[118px] w-[118px] place-items-center rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 30%, #ffffff42, transparent 58%), linear-gradient(135deg, ${color}, ${color}c8)`,
          boxShadow: `0 0 70px ${color}40, 0 28px 70px -28px ${color}`,
        }}
      >
        <Icon size={58} style={{ color: "white" }} />
      </motion.div>
      <div className="mt-5 text-center">
        <div className="text-[24px] font-black leading-none text-slate-800">
          {label}
        </div>
        <div className="mt-2 text-[14px] font-bold text-slate-500">
          {sublabel}
        </div>
      </div>
    </motion.div>
  );
}

function OrbitCluster({
  side,
  needs,
}: {
  side: "left" | "right";
  needs: typeof agentNeeds;
}) {
  const isLeft = side === "left";
  const color = isLeft ? "var(--blue)" : "var(--orange)";

  return (
    <div className="relative h-[580px] w-[620px]">
      <div
        className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${color}12, transparent 68%)`,
          filter: "blur(4px)",
        }}
      />
      <svg
        className="absolute inset-0 pointer-events-none"
        viewBox="0 0 620 580"
        aria-hidden="true"
      >
        <path
          d={
            isLeft
              ? "M 330 78 C 92 110 54 455 356 504"
              : "M 290 78 C 528 110 566 455 264 504"
          }
          fill="none"
          stroke={isLeft ? "rgba(93,169,255,0.36)" : "rgba(255,182,110,0.38)"}
          strokeWidth="3"
          strokeDasharray="11 12"
        />
        <path
          d={isLeft ? "M 510 290 L 620 290" : "M 110 290 L 0 290"}
          fill="none"
          stroke={isLeft ? "rgba(93,169,255,0.48)" : "rgba(255,182,110,0.52)"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 10"
        />
        {[0, 1, 2].map((dot) => (
          <motion.circle
            key={dot}
            r="5"
            fill={isLeft ? "var(--blue)" : "var(--orange)"}
            animate={{
              cx: isLeft ? [510, 620] : [110, 0],
              cy: [290, 290],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: dot * 0.7,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      <PersonaNode
        label={isLeft ? "Agent Commercial" : "Chef d'Agence"}
        sublabel={isLeft ? "Conseiller terrain" : "Administrateur"}
        icon={(isLeft ? User : Shield) as any}
        color={color}
        side={side}
      />

      {needs.map((item, index) => (
        <OrbitNeed key={item.label} item={item} delay={0.55 + index * 0.1} />
      ))}
    </div>
  );
}

export function BesoinsSlide() {
  return (
    <TitleContentSlide
      kicker="Cadrage fonctionnel"
      title={
        <>
          Besoins <span className="text-gradient-blue">Agent</span> &{" "}
          <span className="text-gradient-orange">Administrateur</span>
        </>
      }
    >
      <div className="relative mt-0 h-[690px] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute left-[9%] top-[8%] h-[450px] w-[540px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(93,169,255,0.16), transparent 70%)",
              filter: "blur(58px)",
            }}
          />
          <div
            className="absolute right-[8%] bottom-[-2%] h-[470px] w-[560px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,182,110,0.16), transparent 70%)",
              filter: "blur(60px)",
            }}
          />
        </div>

        <div className="relative z-10 grid h-full grid-cols-[620px_260px_620px] items-center justify-center gap-0">
          <OrbitCluster side="left" needs={agentNeeds} />

          <div className="relative z-30 flex flex-col items-center justify-center">
            <div
              className="absolute h-[360px] w-[360px] rounded-full"
              style={{
                border: "1.5px solid rgba(148,163,184,0.24)",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.55), transparent 68%)",
              }}
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{
                scale: 1,
                boxShadow: [
                  "0 0 60px rgba(255,182,110,0.5), 0 0 110px rgba(93,169,255,0.35)",
                  "0 0 85px rgba(255,182,110,0.8), 0 0 150px rgba(93,169,255,0.55)",
                  "0 0 60px rgba(255,182,110,0.5), 0 0 110px rgba(93,169,255,0.35)",
                ],
              }}
              transition={{
                scale: { delay: 0.2, type: "spring", stiffness: 90 },
                boxShadow: { duration: 3.5, repeat: Infinity },
              }}
              className="relative z-10 flex h-[182px] w-[182px] flex-col items-center justify-center rounded-full text-white"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.32), transparent 55%), linear-gradient(135deg, var(--orange), var(--blue))",
              }}
            >
              <div className="text-[48px] font-black leading-none">CCI</div>
              <div className="text-[12px] font-bold uppercase tracking-[0.25em] opacity-85">
                Platform
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05 }}
              className="relative z-10 mt-4 rounded-full px-5 py-2 text-center text-[12px] font-black uppercase tracking-[0.07em] text-slate-700"
              style={{
                background:
                  "linear-gradient(90deg, rgba(93,169,255,0.18), rgba(255,182,110,0.20))",
                border: "1.5px solid rgba(255,255,255,0.78)",
                boxShadow: "0 16px 45px -28px rgba(15,23,42,0.5)",
              }}
            >
              Besoins associés
            </motion.div>
          </div>

          <OrbitCluster side="right" needs={adminNeeds} />
        </div>
      </div>
    </TitleContentSlide>
  );
}
