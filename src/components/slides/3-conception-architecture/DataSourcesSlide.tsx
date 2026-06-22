import { useState } from "react";
import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { Users, BarChart3, Network, Database, Layers } from "lucide-react";

const card3d = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

export function DataSourcesSlide() {
  const sources = [
    { icon: Users, t: "CRM clients", d: "MongoDB · Collection Client", color: "#f59e0b" },
    { icon: BarChart3, t: "Usage réseau", d: "Statistiques d'appels & Data", color: "#3b82f6" },
    { icon: Network, t: "Facturation", d: "Recharges · ARPU · Dépenses", color: "oklch(0.74 0.19 30)" },
    { icon: Database, t: "Catalogue offres", d: "102 produits · JSON normalisé", color: "#8b5cf6" },
  ];

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <TitleContentSlide kicker="Sources de données" title={<>Écosystème <span className="text-gradient-orange">data unifié</span></>}>
      <div className="relative flex flex-col items-center mt-4 justify-between h-[720px] overflow-hidden">

        {/* SVG Flow pipelines connecting Cards to the Funnel */}
        <svg className="absolute inset-0 pointer-events-none" style={{ width: "100%", height: "100%", zIndex: 0, overflow: "visible" }} viewBox="0 0 1520 720">
          <g>
            {[
              { startX: 195, startY: 210, endX: 760, endY: 380, color: sources[0].color, idx: 0 },
              { startX: 570, startY: 210, endX: 760, endY: 380, color: sources[1].color, idx: 1 },
              { startX: 950, startY: 210, endX: 760, endY: 380, color: sources[2].color, idx: 2 },
              { startX: 1325, startY: 210, endX: 760, endY: 380, color: sources[3].color, idx: 3 },
            ].map((path, i) => {
              const isHovered = hoveredCard === path.idx;
              const isAnyHovered = hoveredCard !== null;

              const d = `M ${path.startX} ${path.startY} C ${path.startX} ${path.startY + 100}, ${path.endX} ${path.startY + 80}, ${path.endX} ${path.endY}`;

              return (
                <g key={i}>
                  {/* Pipeline tube */}
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={path.color}
                    strokeWidth={isHovered ? 4.0 : 1.5}
                    opacity={isHovered ? 0.95 : (isAnyHovered ? 0.15 : 0.4)}
                    strokeDasharray={isHovered ? "none" : "5 5"}
                    transition={{ duration: 0.25 }}
                  />

                  {/* Travelling pulses */}
                  <motion.circle
                    r={isHovered ? 5.5 : 4}
                    fill={path.color}
                    style={{
                      filter: `drop-shadow(0 0 8px ${path.color})`,
                      offsetPath: `path('${d}')`,
                      opacity: isHovered ? 1.0 : (isAnyHovered ? 0.05 : 0.7)
                    }}
                    animate={{ offsetDistance: ["0%", "100%"] }}
                    transition={{
                      duration: isHovered ? 1.5 : 3.0,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: "linear"
                    }}
                  />
                </g>
              );
            })}

            {/* Central Funnel down to DB */}
            <motion.path
              d="M 760 415 L 760 495"
              fill="none"
              stroke={hoveredCard !== null ? sources[hoveredCard].color : "var(--blue)"}
              strokeWidth="3"
              style={{
                filter: hoveredCard !== null ? `drop-shadow(0 0 10px ${sources[hoveredCard].color})` : "none"
              }}
              opacity="0.8"
            />

            {/* Pulsing database dot */}
            <motion.circle
              cx="760"
              cy="450"
              r="6"
              fill={hoveredCard !== null ? sources[hoveredCard].color : "var(--blue)"}
              style={{ filter: `drop-shadow(0 0 8px ${hoveredCard !== null ? sources[hoveredCard].color : 'var(--blue)'})` }}
              animate={{ cy: [415, 495], opacity: [0.1, 1.0, 0.1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </svg>

        <div className="grid grid-cols-4 gap-6 w-full relative z-10">
          {sources.map((s, i) => {
            const I = s.icon;
            const isHovered = hoveredCard === i;
            const isAnyHovered = hoveredCard !== null;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: -40, scale: 0.8 }}
                animate={{
                  opacity: isAnyHovered ? (isHovered ? 1.0 : 0.4) : 1.0,
                  scale: isHovered ? 1.04 : 1.0,
                  y: 0
                }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                transition={{
                  scale: { type: "spring", stiffness: 300, damping: 15 },
                  opacity: { duration: 0.25 }
                }}
                className="relative rounded-3xl p-8 text-center overflow-hidden cursor-pointer shadow-lg bg-white"
                style={{
                  ...card3d(s.color),
                  borderTop: `5px solid ${s.color}`,
                  borderWidth: isHovered ? "2px" : "1.5px",
                  borderColor: isHovered ? s.color : `${s.color}28`
                }}
              >
                <div className="absolute inset-0 rounded-3xl opacity-[0.05]"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${s.color}, transparent 60%)` }} />

                <motion.div animate={{ y: isHovered ? -8 : 0, scale: isHovered ? 1.12 : 1.0 }}>
                  <I size={54} style={{ color: s.color }} className="mx-auto" />
                </motion.div>

                <div className="text-[22px] font-black mt-4">{s.t}</div>
                <div className="text-[16px] text-slate-500 font-bold mt-2">{s.d}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Funnel animation icon indicator */}
        <div className="flex flex-col items-center gap-1 my-3 relative z-10">
          {[0, 1, 2].map(i => (
            <motion.div key={i}
              animate={{
                opacity: [0.3, 1, 0.3],
                scaleX: [1, 1.25, 1],
                backgroundColor: hoveredCard !== null ? [sources[hoveredCard].color, sources[hoveredCard].color, sources[hoveredCard].color] : ["#f97316", "#3b82f6", "#f97316"]
              }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              className="rounded-full"
              style={{ width: 14 - i * 4, height: 10, background: "linear-gradient(180deg, var(--orange), var(--blue))" }}
            />
          ))}
        </div>

        {/* 360 destination card */}
        <motion.div initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 95 }}
          whileHover={{ scale: 1.03 }}
          className="relative rounded-3xl p-10 text-center w-[720px] overflow-hidden cursor-pointer shadow-2xl bg-white z-10"
          style={{
            ...card3d("#3b82f6"),
            borderTop: "6px solid var(--blue)",
            boxShadow: hoveredCard !== null
              ? `0 35px 80px -15px ${sources[hoveredCard].color}50`
              : "0 30px 80px -20px oklch(0.72 0.13 235 / 0.45)"
          }}>
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ background: "radial-gradient(circle at 50% 100%, var(--blue), transparent 65%)" }} />
          <motion.div
            animate={{
              rotate: hoveredCard !== null ? 360 : 0,
              scale: hoveredCard !== null ? 1.08 : 1.0
            }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <Layers size={58} className="mx-auto" style={{ color: hoveredCard !== null ? sources[hoveredCard].color : "var(--blue)" }} />
          </motion.div>
          <div className="text-[32px] font-black mt-4">Profil client enrichi 360°</div>
          <div className="text-[20px] text-slate-500 font-bold mt-2">MongoDB · RFM · CLV · Churn · NBO</div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}