import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { Cpu, Network, Layers, ArrowRight } from "lucide-react";

const card3d = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

export function IntegrationSlide() {
  const stack = [
    { icon: Cpu, t: "Modèles ML", d: "XGBoost · Scikit-learn · TF-IDF", color: "#f59e0b" },
    { icon: Network, t: "API FastAPI", d: "REST · /predict · /ai/chat", color: "#8b5cf6" },
    { icon: Layers, t: "Plateforme CCI", d: "React · Express · MongoDB", color: "#3b82f6" },
  ];
  return (
    <TitleContentSlide kicker="Intégration IA" title={<>L'IA <span className="text-gradient-blue">au cœur</span> du CRM</>}>
      <div className="flex items-center justify-around mt-16 gap-10">
        {stack.map((s, i) => {
          const I = s.icon;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.18, type: "spring", stiffness: 90 }}
              whileHover={{ y: -8, scale: 1.03, borderColor: s.color }}
              className="relative rounded-3xl p-12 w-[380px] text-center overflow-hidden cursor-pointer shadow-xl"
              style={{ ...card3d(s.color), borderTop: `5px solid ${s.color}` }}
            >
              <div className="absolute inset-0 opacity-[0.04]"
                style={{ background: `radial-gradient(circle at 50% 0%, ${s.color}, transparent 55%)` }} />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.5 }}>
                <I size={76} style={{ color: s.color }} className="mx-auto" />
              </motion.div>
              <div className="text-[26px] font-bold mt-7">{s.t}</div>
              <div className="text-[20px] text-[color:var(--ink-soft)] mt-3">{s.d}</div>

              {i < stack.length - 1 && (
                <motion.div
                  className="absolute -right-10 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.18 }}
                >
                  <ArrowRight size={32} style={{ color: s.color }} />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </TitleContentSlide>
  );
}