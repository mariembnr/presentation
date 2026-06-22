import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Briefcase,
  BarChart3,
  Wrench,
  BrainCircuit,
  CheckSquare,
  Rocket
} from "lucide-react";

const phases = [
  { n: 1, name: "Compréhension\nMétier", color: "#E94B4B", icon: Briefcase },
  { n: 2, name: "Compréhension\ndes Données", color: "#F08A2C", icon: BarChart3 },
  { n: 3, name: "Préparation\ndes Données", color: "#D4B800", icon: Wrench },
  { n: 4, name: "Modélisation", color: "#6FBE5A", icon: BrainCircuit },
  { n: 5, name: "Évaluation", color: "#3FB6C7", icon: CheckSquare },
  { n: 6, name: "Déploiement", color: "#9C6BD6", icon: Rocket },
];

const CX = 600;
const CY = 400;
const R = 310;

function FlowDot({
  path,
  delay = 0,
  duration = 3,
  color = "#F08A2C",
}: {
  path: string;
  delay?: number;
  duration?: number;
  color?: string;
}) {
  return (
    <motion.circle r={6} fill={color} stroke="#ffffff" strokeWidth="2" filter="url(#dotGlow)">
      <animateMotion dur={`${duration}s`} repeatCount="indefinite" begin={`${delay}s`}>
        <mpath href={path} />
      </animateMotion>
    </motion.circle>
  );
}

export function CrispDmSlide() {
  const SVG_W = 1200;
  const SVG_H = 900;

  const arcFwd = R + 40;
  const arcRev = R + 20;

  return (
    <TitleContentSlide
      kicker="Méthodologie"
      title={<>CRISP-<span className="text-gradient-orange">DM</span></>}
    >
      <div className="relative w-full h-full min-h-0 grid grid-cols-[1fr_430px] gap-8 items-start">

        {/* ───────── SVG DIAGRAM ───────── */}
        <div
          className="relative -mt-8"
          style={{
            width: SVG_W,
            height: SVG_H,
            transform: "scale(0.88)",
            transformOrigin: "top center",
          }}
        >

          <svg
            className="absolute inset-0"
            width={SVG_W}
            height={SVG_H}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          >

            <defs>
              <linearGradient id="cGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>

              <filter id="dotGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <marker
                id="arrFwd"
                viewBox="0 0 12 12"
                refX="10"
                refY="6"
                markerWidth="10"
                markerHeight="10"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1 1 L 11 6 L 1 11 z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="0.5" />
              </marker>

              <marker
                id="arrRev"
                viewBox="0 0 12 12"
                refX="10"
                refY="6"
                markerWidth="9"
                markerHeight="9"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 1 1 L 11 6 L 1 11 z" fill="#3b82f6" stroke="#3b82f6" strokeWidth="0.5" />
              </marker>
            </defs>

            {/* ───── CIRCLE BACKGROUND ───── */}
            <circle
              cx={CX}
              cy={CY}
              r={R + 70}
              fill="none"
              stroke="url(#cGrad)"
              strokeWidth="1.5"
              strokeDasharray="6 9"
              opacity="0.3"
            />

            {/* ───── FORWARD ARCS ───── */}
            {phases.map((_, i) => {
              const a1 = (i / 6) * Math.PI * 2 - Math.PI / 2;
              const a2 = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 2;

              const x1 = CX + Math.cos(a1 + 0.26) * arcFwd;
              const y1 = CY + Math.sin(a1 + 0.26) * arcFwd;
              const x2 = CX + Math.cos(a2 - 0.26) * arcFwd;
              const y2 = CY + Math.sin(a2 - 0.26) * arcFwd;

              return (
                <motion.path
                  key={`fwd-${i}`}
                  id={`arc-fwd-${i}`}
                  d={`M ${x1} ${y1} A ${arcFwd} ${arcFwd} 0 0 1 ${x2} ${y2}`}
                  stroke="url(#cGrad)"
                  strokeWidth="3"
                  fill="none"
                  markerEnd="url(#arrFwd)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                />
              );
            })}

            {/* ───── REVERSE ARCS ───── */}
            {[{ from: 1, to: 0 }, { from: 3, to: 2 }].map((pair, i) => {
              const a1 = (pair.from / 6) * Math.PI * 2 - Math.PI / 2;
              const a2 = (pair.to / 6) * Math.PI * 2 - Math.PI / 2;

              const x1 = CX + Math.cos(a1 - 0.2) * arcRev;
              const y1 = CY + Math.sin(a1 - 0.2) * arcRev;
              const x2 = CX + Math.cos(a2 + 0.2) * arcRev;
              const y2 = CY + Math.sin(a2 + 0.2) * arcRev;

              return (
                <motion.path
                  key={`rev-${i}`}
                  id={`arc-rev-${i}`}
                  d={`M ${x1} ${y1} A ${arcRev} ${arcRev} 0 0 0 ${x2} ${y2}`}
                  stroke="url(#cGrad)"
                  strokeWidth="2.5"
                  fill="none"
                  markerEnd="url(#arrRev)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.4 + i * 0.2, duration: 0.6 }}
                />
              );
            })}

            {/* ───── FLOW DOTS (FORWARD) ───── */}
            {phases.map((phase, i) => (
              <FlowDot
                key={`dot-fwd-${i}`}
                path={`#arc-fwd-${i}`}
                delay={i * 0.4}
                duration={3.5}
                color={phase.color}
              />
            ))}

            {/* ───── FLOW DOTS (REVERSE) ───── */}
            {[0, 1].map((_, i) => (
              <FlowDot
                key={`dot-rev-${i}`}
                path={`#arc-rev-${i}`}
                delay={i * 0.6}
                duration={4}
                color={i === 0 ? "#9C6BD6" : "#3FB6C7"}
              />
            ))}

          </svg>

          {/* ───── CENTER HUB ───── */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, delay: 0.2 }}
            className="absolute rounded-full flex flex-col items-center justify-center text-white"
            style={{
              width: 260,
              height: 260,
              left: CX - 130,
              top: CY - 130,
              background:
                "radial-gradient(circle at 35% 30%, #ffffff22, transparent 60%), linear-gradient(135deg, var(--orange), var(--blue))",
              boxShadow: "0 30px 90px -20px oklch(0.7 0.15 50 / 0.5)",
            }}
          >
            <div className="text-[40px] font-extrabold">Data</div>
            <div className="text-[12px] opacity-80 tracking-[0.2em] uppercase">
              Noyau
            </div>
          </motion.div>

          {/* ───── PHASE NODES ───── */}
          {phases.map((p, i) => {
            const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const x = CX + Math.cos(angle) * R;
            const y = CY + Math.sin(angle) * R;
            const Icon = p.icon;

            return (
              <motion.div
                key={p.n}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.12 }}
                className="absolute flex flex-col items-center"
                style={{ left: x - 90, top: y - 90, width: 180 }}
              >
                <div
                  className="w-[155px] h-[155px] flex items-center justify-center text-white relative"
                  style={{
                    background: `linear-gradient(145deg, ${p.color}ee, ${p.color}99)`,
                    clipPath:
                      "polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)",
                    boxShadow: `0 16px 40px -10px ${p.color}99`,
                  }}
                >
                  <Icon size={42} />

                  <div
                    className="absolute -top-2 -right-1 w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold"
                    style={{ color: p.color }}
                  >
                    {p.n}
                  </div>
                </div>

                <div
                  className="mt-2 text-center font-bold whitespace-pre-line text-[18px]"
                  style={{ color: p.color }}
                >
                  {p.name}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ───── RIGHT PANEL ───── */}
        <div className="flex flex-col gap-4">
          {[
            "Cadrage metier : KPI CRM telecom",
            "Profilage : qualite des donnees",
            "Nettoyage : RFM, CLV, agregats",
            "Modelisation : XGBoost, churn, NBO",
            "Evaluation : metriques et coherence metier",
            "Deploiement : FastAPI et plateforme CCI",
          ].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 + i * 0.1 }}
              className="flex items-center gap-4 rounded-2xl px-5 py-4"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,246,240,0.86))",
                border: `1px solid ${phases[i].color}35`,
                boxShadow: `0 12px 30px -16px ${phases[i].color}80`,
              }}
            >
              <div
                className="w-10 h-10 rounded-full text-white flex items-center justify-center font-black"
                style={{ background: phases[i].color }}
              >
                {i + 1}
              </div>
              <div className="text-[18px] font-semibold">{item}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </TitleContentSlide>
  );
}
