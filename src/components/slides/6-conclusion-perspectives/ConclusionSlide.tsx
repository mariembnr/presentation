import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { Sparkles, Database, Users, BarChart3, MessageSquare, ArrowRight, Shield, Cog, TrendingUp, CheckCircle2, AlertTriangle, Bot, Target, Zap, ShieldCheck } from "lucide-react";
import { StaggerGroup, fadeUp } from "../primitives/AnimatedReveal";

export function ConclusionSlide() {
  return (
    <TitleContentSlide
      kicker="Synthèse & conclusion"
      title={
        <>
          CCI transforme les données en <span className="text-gradient-orange">actions commerciales</span>
        </>
      }
      layoutVariant="default"
    >
      <div className="h-full grid grid-cols-[0.9fr_1.1fr] gap-10 items-center">
        {/* Left Column: Objectif atteint card */}
        <StaggerGroup className="flex flex-col justify-center gap-5">
          <motion.div variants={fadeUp} className="card-premium p-8 relative overflow-hidden min-h-[360px]">
            <div className="absolute -right-16 -top-16 opacity-[0.07]" style={{ color: "var(--orange)" }}>
              <CheckCircle2 size={220} strokeWidth={1.4} />
            </div>
            <div className="relative flex flex-col gap-5">
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 3, 0, -3, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 rounded-[28px] flex items-center justify-center text-white shadow-xl"
                style={{
                  width: 80,
                  height: 80,
                  background: "linear-gradient(135deg, var(--orange), var(--blue))",
                  boxShadow: "0 22px 55px -22px var(--orange)",
                }}
              >
                <CheckCircle2 size={40} />
              </motion.div>
              <div>
                <div className="text-[40px] font-black text-slate-800 leading-tight mb-3">Objectif atteint</div>
                <p className="text-[18px] leading-relaxed text-slate-600 font-medium">
                  La plateforme CCI relie CRM, prédiction, recommandation NBO et assistant CTI pour aider les agents et les administrateurs à passer plus vite de l'information à la décision.
                </p>
              </div>
              <div className="h-1.5 w-48 rounded-full" style={{ background: "linear-gradient(90deg, var(--orange), var(--blue))" }} />
            </div>
          </motion.div>
          
          {/* Réalisations */}
          <StaggerGroup className="grid grid-cols-2 gap-3">
            {[
              { icon: Zap, label: "Plateforme CRM intelligente", color: "var(--orange)" },
              { icon: Target, label: "Agents & Admins équipés", color: "var(--blue)" },
              { icon: Bot, label: "XGBoost validé techniquement", color: "var(--violet)" },
              { icon: ShieldCheck, label: "Architecture 3-tiers sécurisée", color: "var(--success)" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="card-premium p-4 flex items-center gap-3"
                style={{ 
                  borderLeft: `4px solid ${item.color}`,
                  background: `linear-gradient(135deg, white, ${item.color}10)`
                }}
                whileHover={{ scale: 1.05 }}
              >
                <item.icon size={24} style={{ color: item.color }} className="shrink-0" />
                <span className="text-[14px] font-bold" style={{ color: "var(--ink)" }}>
                  {item.label}
                </span>
              </motion.div>
            ))}
          </StaggerGroup>
        </StaggerGroup>

        {/* Right Column: Animated visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.6 }}
          className="relative h-[520px] flex items-center justify-center"
        >
          {/* Background animated waves */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 760 520">
            {[0, 1, 2, 3].map((wave) => (
              <motion.circle
                key={wave}
                cx="380"
                cy="260"
                r="100"
                fill="none"
                stroke="var(--orange)"
                strokeWidth="2.5"
                strokeDasharray="8 14"
                style={{ filter: "drop-shadow(0 0 10px var(--orange))" }}
                animate={{ r: [100, 260], opacity: [0.55, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, delay: wave * 0.72, ease: "easeOut" }}
              />
            ))}
          </svg>

          {/* Rotating orbit rings */}
          {[480, 380, 280].map((size, index) => (
            <motion.div
              key={size}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: size,
                height: size,
                border: `${index === 0 ? 2 : 1.5}px solid ${index % 2 ? "var(--blue)30" : "var(--orange)30"}`,
              }}
              animate={{ rotate: index % 2 ? 360 : -360 }}
              transition={{ duration: 22 + index * 6, repeat: Infinity, ease: "linear" }}
            >
              {[0, 1, 2].map((dot) => {
                const angle = (dot / 3) * Math.PI * 2 + index * 0.5;
                const radius = size / 2;
                const color = index % 2 ? "var(--blue)" : "var(--orange)";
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

          {/* Center CCI Core */}
          <motion.div
            initial={{ scale: 0, rotate: -35 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.35 }}
            className="relative z-10 w-[190px] h-[190px] rounded-[42%] flex flex-col items-center justify-center text-white"
            style={{
              background: "radial-gradient(circle at 30% 25%, #ffffff80, transparent 55%), linear-gradient(135deg, var(--orange), var(--blue))",
              boxShadow: "0 0 90px oklch(0.78 0.16 55 / 0.58), 0 32px 90px -24px oklch(0.72 0.13 235 / 0.52)",
            }}
          >
            <Bot size={72} className="animate-pulse" style={{ animationDuration: "3s" }} />
            <div className="text-[34px] font-black mt-1">CCI</div>
            <div className="text-[11px] opacity-85 tracking-[0.22em] uppercase mt-1">CRM intelligent</div>
          </motion.div>

          {/* Orbit modules */}
          {[
            { icon: ShieldCheck, label: "Sécurité", color: "var(--success)", x: 50, y: 5, delay: 0 },
            { icon: Database, label: "Données", color: "var(--blue)", x: 80, y: 25, delay: 0.1 },
            { icon: Sparkles, label: "NBO", color: "var(--orange)", x: 90, y: 60, delay: 0.2 },
            { icon: TrendingUp, label: "Churn", color: "var(--violet)", x: 70, y: 90, delay: 0.3 },
            { icon: MessageSquare, label: "CTI", color: "var(--blue)", x: 30, y: 90, delay: 0.4 },
            { icon: BarChart3, label: "Reporting", color: "var(--warning)", x: 10, y: 60, delay: 0.5 },
            { icon: Users, label: "Agents", color: "var(--success)", x: 20, y: 25, delay: 0.6 },
          ].map((item) => {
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
                  className="w-[70px] h-[70px] rounded-[22px] flex items-center justify-center bg-white/90 backdrop-blur-xl"
                  style={{ border: `2px solid ${item.color}35`, boxShadow: `0 22px 55px -26px ${item.color}` }}
                >
                  <Icon size={32} style={{ color: item.color }} />
                </div>
                <div className="text-[14px] font-black text-slate-800 leading-none">{item.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
