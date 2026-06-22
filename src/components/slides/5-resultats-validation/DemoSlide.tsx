import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { BarChart3, Users, Sparkles } from "lucide-react";

const card3d = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

export function DemoSlide() {
  const screens = [
    { t: "Dashboard agent", d: "KPI · Churn · Revenu", col: "#3b82f6", icon: BarChart3, type: "dash" },
    { t: "Profil client 360°", d: "Usage · RFM · CLV · Segment", col: "#f59e0b", icon: Users, type: "profile" },
    { t: "Recommandations NBO", d: "Score · Accept / Reject", col: "#8b5cf6", icon: Sparkles, type: "nbo" },
  ];
  return (
    <TitleContentSlide kicker="Démonstration" title={<>Plateforme <span className="text-gradient-orange">CCI</span> en action</>}>
      <div className="grid grid-cols-3 gap-8 mt-8 h-[700px]">
        {screens.map((s, i) => {
          const I = s.icon;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: i * 0.16, type: "spring", stiffness: 90 }}
              whileHover={{ y: -10, scale: 1.03, borderColor: s.col }}
              className="relative rounded-3xl overflow-hidden flex flex-col cursor-pointer shadow-2xl bg-white"
              style={{ ...card3d(s.col) }}
            >
              {/* Screen preview area (Rich layout instead of fake lines) */}
              <div className="flex-1 relative overflow-hidden p-6 flex flex-col bg-slate-950 text-white font-mono text-[11px]"
                style={{ borderBottom: `1px solid ${s.col}20` }}>

                {/* Window header */}
                <div className="flex items-center gap-1.5 pb-4 border-b border-white/10 mb-4 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-[10px] text-white/40 ml-2 font-sans">localhost:3000/{s.type}</span>
                </div>

                {/* Dashboard Screen */}
                {s.type === "dash" && (
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2 bg-white/5 rounded border border-white/10">
                        <div className="text-white/40 text-[9px]">Revenu Actif</div>
                        <div className="text-[15px] font-bold text-gradient-orange">24.5k DT</div>
                      </div>
                      <div className="p-2 bg-white/5 rounded border border-white/10">
                        <div className="text-white/40 text-[9px]">Taux Churn</div>
                        <div className="text-[15px] font-bold text-red-400">4.1%</div>
                      </div>
                    </div>
                    {/* Tiny bar graph */}
                    <div className="flex items-end justify-between h-20 px-2 mt-4 bg-white/5 rounded p-2">
                      {[30, 45, 60, 40, 75, 90, 85].map((h, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.6 + idx * 0.05 }}
                          className="w-3.5 rounded-t bg-gradient-to-t from-blue-500 to-indigo-400"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Profile Screen */}
                {s.type === "profile" && (
                  <div className="flex-1 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500 flex items-center justify-center text-[16px] font-bold text-orange-400">
                        MB
                      </div>
                      <div>
                        <div className="text-white font-bold">M. Ben Rached</div>
                        <div className="text-[9px] text-white/40">VIP · Segment Gold</div>
                      </div>
                    </div>
                    <div className="w-full h-px bg-white/10 my-1" />
                    <div className="space-y-1.5">
                      <div className="flex justify-between"><span className="text-white/40">ARPU:</span> <span className="text-white font-bold">42.80 DT</span></div>
                      <div className="flex justify-between"><span className="text-white/40">CLV:</span> <span className="text-white font-bold">1,250 DT</span></div>
                      <div className="flex justify-between"><span className="text-white/40">Score Churn:</span> <span className="text-green-400 font-bold">0.12 (Faible)</span></div>
                    </div>
                  </div>
                )}

                {/* Recommendations Screen */}
                {s.type === "nbo" && (
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="p-3 bg-white/5 border border-white/10 rounded flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white text-[12px]">Offre Fibre 50M</span>
                        <span className="px-1.5 py-0.5 rounded text-[8px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">Score: 84%</span>
                      </div>
                      <div className="text-white/50 text-[9px] mt-1 leading-snug">Delta Prix : +10DT · Usage Data à saturation</div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2 mt-4 shrink-0">
                      <div className="flex-1 text-center py-2 rounded bg-emerald-600 text-white font-bold text-[10px] shadow border border-emerald-500/30">
                        ACCEPTER
                      </div>
                      <div className="flex-1 text-center py-2 rounded bg-white/5 text-white/50 text-[10px] border border-white/10">
                        REFUSER
                      </div>
                    </div>
                  </div>
                )}

                {/* Icon Hover float overlay */}
                <motion.div
                  animate={{ y: [0, -6, 0], scale: [1, 1.05, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.6 }}
                  className="absolute bottom-4 right-4 w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl opacity-80"
                  style={{ background: `linear-gradient(135deg, ${s.col}33, ${s.col}11)`, border: `1px solid ${s.col}30` }}>
                  <I size={24} style={{ color: s.col }} />
                </motion.div>
              </div>

              <div className="p-7">
                <div className="text-[24px] font-bold text-slate-800">{s.t}</div>
                <div className="text-[17px] text-slate-500 font-bold mt-1">{s.d}</div>
              </div>
              <div className="h-[5px]" style={{ background: `linear-gradient(90deg, ${s.col}, transparent)` }} />
            </motion.div>
          );
        })}
      </div>
    </TitleContentSlide>
  );
}