import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  BarChart3,
  Lightbulb,
  TrendingDown,
  PieChart,
  MessageSquareCode,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────────────── */
const axes = [
  { label: "CRM analytique", icon: BarChart3, existing: 0.32, cci: 0.88 },
  { label: "Next Best Offer", icon: Lightbulb, existing: 0.28, cci: 0.92 },
  { label: "Prédiction Churn", icon: TrendingDown, existing: 0.38, cci: 0.85 },
  { label: "RFM / CLV", icon: PieChart, existing: 0.35, cci: 0.87 },
  {
    label: "Assistant IA (RAG)",
    icon: MessageSquareCode,
    existing: 0.22,
    cci: 0.9,
  },
];

const N = axes.length;
const CX = 280,
  CY = 290,
  R = 220;

function pt(idx: number, val: number) {
  const a = (idx * 2 * Math.PI) / N - Math.PI / 2;
  return { x: CX + Math.cos(a) * R * val, y: CY + Math.sin(a) * R * val };
}

function poly(values: number[]) {
  return values
    .map((v, i) => {
      const p = pt(i, v);
      return `${p.x},${p.y}`;
    })
    .join(" ");
}

const existingPoly = poly(axes.map((a) => a.existing));
const cciPoly = poly(axes.map((a) => a.cci));
const gridLevels = [0.25, 0.5, 0.75, 1.0];

export function EtatArtSlide() {
  return (
    <TitleContentSlide
      kicker="État de l'art"
      title={
        <>
          Positionnement de <span className="text-gradient-orange">CCI</span>{" "}
          face à l'existant
        </>
      }
    >
      <div className="grid grid-cols-[1fr_370px] gap-8 h-[720px] mt-2 items-center">
        {/* ── Radar SVG ─────────────────────────────────────────── */}
        <div className="flex items-center justify-center">
          <svg
            width="560"
            height="580"
            viewBox="0 0 560 580"
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="cciGrad" x1="0" y1="0" x2="1" y2="1">
                <stop
                  offset="0%"
                  stopColor="#f59e0b"
                  stopOpacity="0.75"
                />
                <stop
                  offset="100%"
                  stopColor="#3b82f6"
                  stopOpacity="0.75"
                />
              </linearGradient>
              <filter id="cciGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="dotGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid levels */}
            {gridLevels.map((v, gi) => (
              <polygon
                key={gi}
                points={poly(Array(N).fill(v))}
                fill="none"
                stroke="oklch(0.82 0.03 250)"
                strokeWidth={gi === 3 ? 1.5 : 1}
                strokeDasharray={gi === 3 ? "none" : "4 6"}
                opacity={0.35 + gi * 0.1}
              />
            ))}

            {/* Axis lines */}
            {axes.map((_, i) => {
              const end = pt(i, 1);
              return (
                <line
                  key={i}
                  x1={CX}
                  y1={CY}
                  x2={end.x}
                  y2={end.y}
                  stroke="oklch(0.82 0.03 250)"
                  strokeWidth="1.2"
                  opacity="0.4"
                />
              );
            })}

            {/* Level labels (0.25, 0.50, 0.75) */}
            {[0.25, 0.5, 0.75].map((v) => (
              <text
                key={v}
                x={CX + 5}
                y={CY - R * v - 4}
                fontSize="10"
                fill="oklch(0.70 0.04 250)"
                fontWeight="600"
                opacity="0.6"
              >
                {Math.round(v * 100)}%
              </text>
            ))}

            {/* Solutions existantes polygon */}
            <motion.polygon
              points={existingPoly}
              fill="rgba(148,163,184,0.10)"
              stroke="rgba(148,163,184,0.65)"
              strokeWidth="1.8"
              strokeDasharray="5 5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            />

            {/* CCI polygon — revealed AFTER with scale from center */}
            <motion.polygon
              points={cciPoly}
              fill="url(#cciGrad)"
              stroke="#f59e0b"
              strokeWidth="2.5"
              filter="url(#cciGlow)"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.9,
                duration: 1.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: `${CX}px ${CY}px` }}
            />

            {/* CCI vertex dots */}
            {axes.map((a, i) => {
              const p = pt(i, a.cci);
              return (
                <motion.circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r="7"
                  fill="#f59e0b"
                  filter="url(#dotGlow)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 1.2 + i * 0.08,
                    type: "spring",
                    stiffness: 200,
                  }}
                  style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                />
              );
            })}

            {/* Existing vertex dots */}
            {axes.map((a, i) => {
              const p = pt(i, a.existing);
              return (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r="4"
                  fill="none"
                  stroke="rgba(148,163,184,0.8)"
                  strokeWidth="2"
                />
              );
            })}

            {/* Axis labels with icons */}
            {axes.map((a, i) => {
              const p = pt(i, 1.28);
              const isRight = p.x > CX + 20;
              const isLeft = p.x < CX - 20;
              const anchor = isRight ? "start" : isLeft ? "end" : "middle";
              return (
                <text
                  key={i}
                  x={p.x}
                  y={p.y}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill="oklch(0.25 0.03 250)"
                >
                  {a.label}
                </text>
              );
            })}

            {/* Center dot */}
            <circle cx={CX} cy={CY} r="5" fill="var(--orange)" />
          </svg>
        </div>

        {/* ── Right panel ────────────────────────────────────────── */}
        <div className="flex flex-col gap-4 justify-center">
          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-3 p-5 rounded-2xl bg-white border border-slate-100 shadow-md"
          >
            <div className="text-[12px] font-black tracking-widest text-slate-400 uppercase mb-1">
              Légende
            </div>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-3 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #f59e0b, #3b82f6)",
                  opacity: 0.8,
                }}
              />
              <span className="text-[15px] font-black text-slate-800">
                CCI — Notre plateforme
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-0 border-2 border-dashed border-slate-400 rounded" />
              <span className="text-[15px] font-semibold text-slate-500">
                Solutions existantes
              </span>
            </div>
          </motion.div>

          {/* Comparison bars */}
          <div className="flex flex-col gap-2.5">
            {axes.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                  className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={14} style={{ color: "#f59e0b" }} />
                    <span className="text-[13px] font-black text-slate-700">
                      {a.label}
                    </span>
                  </div>
                  {/* Existing bar */}
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] text-slate-400 w-[56px] text-right font-bold">
                      Existant
                    </span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-slate-300"
                        initial={{ width: 0 }}
                        animate={{ width: `${a.existing * 100}%` }}
                        transition={{ delay: 0.7 + i * 0.1, duration: 0.6 }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 w-8">
                      {Math.round(a.existing * 100)}%
                    </span>
                  </div>
                  {/* CCI bar */}
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-bold w-[56px] text-right"
                      style={{ color: "#f59e0b" }}
                    >
                      CCI
                    </span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #f59e0b, #3b82f6)",
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${a.cci * 100}%` }}
                        transition={{ delay: 0.9 + i * 0.1, duration: 0.8 }}
                      />
                    </div>
                    <span
                      className="text-[10px] font-black w-8"
                      style={{ color: "#f59e0b" }}
                    >
                      {Math.round(a.cci * 100)}%
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Callout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="p-4 rounded-2xl text-center font-black text-white text-[14px] leading-snug"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.15 0.02 245), oklch(0.22 0.03 245))",
            }}
          >
            CCI intègre toutes les briques dans une seule plateforme{" "}
            <span style={{ color: "#f59e0b" }}>CRM + ML + CTI</span>
          </motion.div>
        </div>
      </div>
    </TitleContentSlide>
  );
}
