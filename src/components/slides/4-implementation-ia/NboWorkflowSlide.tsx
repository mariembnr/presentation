import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { User, UserCircle, Sparkles, Brain, Target, ListOrdered, Gift, Headphones } from "lucide-react";

const steps = [
  { icon: User, label: "Client", color: "#3b82f6" },
  { icon: UserCircle, label: "Profil 360°", color: "#8b5cf6" },
  { icon: Sparkles, label: "Feature Eng.", color: "oklch(0.74 0.19 30)" },
  { icon: Brain, label: "XGBoost", color: "#f59e0b" },
  { icon: Target, label: "Scoring", color: "oklch(0.74 0.19 30)" },
  { icon: ListOrdered, label: "Classement", color: "#8b5cf6" },
  { icon: Gift, label: "Next Best Offer", color: "#f59e0b" },
  { icon: Headphones, label: "Agent CCI", color: "#3b82f6" },
];

const CX = 480, CY = 340, R = 270;

export function NboWorkflowSlide() {
  return (
    <TitleContentSlide kicker="Recommandation" title={<>Workflow <span className="text-gradient-orange">Next Best Offer</span></>}>
      <div className="relative w-full h-[760px] flex items-center justify-center" style={{ overflow: "hidden" }}>

        {/* Orbit SVG */}
        <svg className="absolute" style={{ left: 0, top: 0, width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="norbit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.78 0.16 55 / 0.5)" />
              <stop offset="100%" stopColor="oklch(0.72 0.13 235 / 0.5)" />
            </linearGradient>
          </defs>
          {/* Main orbit ring */}
          <motion.circle cx={CX} cy={CY} r={R}
            fill="none" stroke="url(#norbit)" strokeWidth="2" strokeDasharray="8 12"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
          />
          {/* Inner ring */}
          <circle cx={CX} cy={CY} r={R - 60} fill="none" stroke="url(#norbit)" strokeWidth="1" strokeDasharray="3 14" opacity="0.25" />

          {/* Connecting lines between sequential steps */}
          {steps.map((s, i) => {
            const next = (i + 1) % steps.length;
            const a1 = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
            const a2 = (next / steps.length) * Math.PI * 2 - Math.PI / 2;
            const x1 = CX + Math.cos(a1) * (R - 12);
            const y1 = CY + Math.sin(a1) * (R - 12);
            const x2 = CX + Math.cos(a2) * (R - 12);
            const y2 = CY + Math.sin(a2) * (R - 12);
            return (
              <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={s.color} strokeWidth="2.5" opacity="0.45"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
              />
            );
          })}

          {/* Seamless rotation container holding multiple chasing pulses */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            style={{ originX: `${CX}px`, originY: `${CY}px` }}
          >
            {/* Pulse 1: Orange */}
            <circle cx={CX + R} cy={CY} r="7" fill="#f59e0b" style={{ filter: "drop-shadow(0 0 10px #f59e0b)" }} />
            {/* Pulse 2: Blue */}
            <circle cx={CX} cy={CY + R} r="7" fill="#3b82f6" style={{ filter: "drop-shadow(0 0 10px #3b82f6)" }} />
            {/* Pulse 3: Purple */}
            <circle cx={CX - R} cy={CY} r="7" fill="#8b5cf6" style={{ filter: "drop-shadow(0 0 10px #8b5cf6)" }} />
            {/* Pulse 4: Red-Pink */}
            <circle cx={CX} cy={CY - R} r="7" fill="oklch(0.74 0.19 30)" style={{ filter: "drop-shadow(0 0 10px oklch(0.74 0.19 30))" }} />
          </motion.g>
        </svg>

        {/* Center hub (with breathing glow) */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 45px rgba(245, 158, 11, 0.4), 0 10px 30px rgba(0,0,0,0.15)",
              "0 0 65px oklch(0.78 0.16 55 / 0.65), 0 15px 40px rgba(0,0,0,0.2)",
              "0 0 45px rgba(245, 158, 11, 0.4), 0 10px 30px rgba(0,0,0,0.15)"
            ]
          }}
          transition={{ 
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            initial: { delay: 0.4, type: "spring", stiffness: 120 }
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="absolute flex flex-col items-center justify-center text-white rounded-full cursor-pointer z-10"
          style={{
            width: 160,
            height: 160,
            left: CX - 80,
            top: CY - 80,
            background: "radial-gradient(circle at 35% 30%, #ffffff30, transparent 55%), linear-gradient(135deg, var(--orange), var(--blue))",
          }}
        >
          <div className="text-[28px] font-black tracking-tight">NBO</div>
          <div className="text-[12px] opacity-80 tracking-widest uppercase mt-1 font-bold">Engine</div>
        </motion.div>

        {/* Step nodes */}
        {steps.map((s, i) => {
          const angle = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
          const x = CX + Math.cos(angle) * R;
          const y = CY + Math.sin(angle) * R;
          const Icon = s.icon;
          return (
            <motion.div key={s.label}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.12, type: "spring", stiffness: 130 }}
              whileHover={{ scale: 1.08 }}
              className="absolute flex flex-col items-center cursor-pointer"
              style={{ left: x - 68, top: y - 68, width: 136 }}
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
                className="relative w-[120px] h-[120px] rounded-[28px] flex items-center justify-center shadow-lg bg-white border border-slate-100"
                style={{
                  border: `2px solid ${s.color}45`,
                }}
              >
                <div className="absolute inset-0 rounded-[28px] opacity-[0.08]"
                  style={{ background: `radial-gradient(circle at 35% 30%, ${s.color}, transparent 60%)` }} />
                <Icon size={48} style={{ color: s.color }} />
                {/* Number badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full text-white text-[14px] font-extrabold flex items-center justify-center shadow"
                  style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}bb)` }}>
                  {i + 1}
                </div>
              </motion.div>
              <div className="mt-2 text-[15px] font-black text-center leading-tight text-slate-700">{s.label}</div>
            </motion.div>
          );
        })}

        {/* Right side — tagline */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8 }}
          whileHover={{ scale: 1.04 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-4 w-[320px] cursor-pointer"
        >
          <div className="p-7 rounded-3xl text-center shadow-xl border border-white/20 bg-white"
            style={{
              background: "linear-gradient(135deg, var(--orange-soft), var(--blue-soft))",
              boxShadow: "0 20px 50px -15px oklch(0.78 0.16 55 / 0.35)",
            }}>
            <div className="text-[20px] font-black text-slate-800 italic leading-relaxed">
              « La bonne offre, à la bonne personne, au bon moment »
            </div>
          </div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
