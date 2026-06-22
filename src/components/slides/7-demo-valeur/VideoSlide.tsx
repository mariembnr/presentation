import { motion } from "framer-motion";
import { SlideShell } from "../shared/SlideShell";
import { Play, Monitor, MessageSquare, BrainCircuit, Users } from "lucide-react";

const features = [
  { icon: Monitor,       label: "Dashboard agent & admin",     color: "#3b82f6" },
  { icon: BrainCircuit,  label: "Recommandations NBO en direct", color: "#f59e0b"  },
  { icon: MessageSquare, label: "Assistant CTI — RAG temps réel", color: "#8b5cf6" },
  { icon: Users,         label: "Parcours complet utilisateur",  color: "oklch(0.74 0.19 30)"  },
];

export function VideoSlide() {
  return (
    <SlideShell theme="light">
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-24">

        {/* Kicker */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="slide-kicker flex items-center gap-3"
          style={{ color: "var(--orange)" }}>
          <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, transparent, var(--orange))" }} />
          Démonstration
          <div className="w-8 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, var(--blue), transparent)" }} />
        </motion.div>

        {/* Title */}
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="slide-title text-center leading-tight max-w-[1400px]"
          style={{ color: "#0f172a" }}>
          Plateforme <span className="text-gradient-orange">CCI</span> en action
        </motion.h2>

        {/* Video frame */}
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 80 }}
          className="relative rounded-3xl overflow-hidden border shadow-2xl"
          style={{
            width: 1100, height: 540,
            background: "linear-gradient(145deg, #f8fafc, #e2e8f0)",
            borderColor: "#cbd5e1",
            boxShadow: "0 40px 120px -30px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255,255,255,0.5) inset",
          }}>

          {/* Futuristic scan lines */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
            style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.8) 0px, transparent 1px, transparent 3px)", backgroundSize: "100% 4px" }} />

          {/* Screen glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 40%, oklch(0.72 0.13 235 / 0.08), transparent 60%)" }} />

          {/* Browser chrome */}
          <div className="absolute top-0 left-0 right-0 h-10 flex items-center px-5 gap-3 border-b"
            style={{ background: "rgba(241, 245, 249, 0.95)", borderColor: "#e2e8f0", backdropFilter: "blur(12px)" }}>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 bg-white border rounded-lg px-4 h-6 flex items-center"
              style={{ borderColor: "#e2e8f0" }}>
              <span className="text-[11px] text-slate-500 font-mono">cci.billcom.tn · Plateforme CRM Intelligente</span>
            </div>
            <div className="flex gap-3">
              <motion.div className="w-2 h-2 rounded-full" style={{ background: "#f59e0b" }}
                animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
              <span className="text-[10px] text-slate-500 font-bold">LIVE</span>
            </div>
          </div>

          {/* Central play button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
            <motion.div
              animate={{ scale: [1, 1.06, 1], boxShadow: ["0 0 60px rgba(245, 158, 11, 0.4)", "0 0 100px oklch(0.78 0.16 55 / 0.7)", "0 0 60px rgba(245, 158, 11, 0.4)"] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-28 h-28 rounded-full flex items-center justify-center relative"
              style={{ background: "radial-gradient(circle at 35% 30%, #ffffff60, transparent 55%), linear-gradient(135deg, var(--orange), var(--blue))" }}>
              {/* Outer rings */}
              {[1.4, 1.75].map((scale, i) => (
                <motion.div key={i}
                  className="absolute rounded-full border"
                  style={{ width: `${scale * 100}%`, height: `${scale * 100}%`, borderColor: i === 0 ? "oklch(0.78 0.16 55 / 0.35)" : "oklch(0.72 0.13 235 / 0.2)" }}
                  animate={{ scale: [scale, scale * 1.06, scale], opacity: [0.6, 0.3, 0.6] }}
                  transition={{ duration: 2 + i * 0.8, repeat: Infinity, delay: i * 0.5 }} />
              ))}
              <Play size={40} fill="white" className="text-white ml-2" />
            </motion.div>

            <div className="text-slate-600 text-[20px] font-semibold tracking-wide">
              Vidéo de démonstration
            </div>
            <div className="text-slate-500 text-[15px]">Parcours complet · Agent & Administrateur</div>
          </div>

          {/* Bottom info bar */}
          <div className="absolute bottom-0 left-0 right-0 px-8 py-4 flex items-center justify-between"
            style={{ background: "linear-gradient(0deg, rgba(241, 245, 249, 0.95), transparent)" }}>
            <span className="text-slate-500 text-[12px] font-mono">CCI Platform v2.1 · 2025-2026</span>
            <div className="flex items-center gap-2">
              {["NBO", "Churn", "CTI"].map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-black"
                  style={{ background: "rgba(255,255,255,0.6)", border: "1px solid #e2e8f0", color: "#475569" }}>{tag}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature chips below video */}
        <div className="flex items-center gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl"
                style={{ background: `${f.color}10`, border: `1px solid ${f.color}30`, backdropFilter: "blur(12px)" }}>
                <Icon size={18} style={{ color: f.color }} />
                <span className="text-[16px] font-bold" style={{ color: "#334155" }}>{f.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
}
