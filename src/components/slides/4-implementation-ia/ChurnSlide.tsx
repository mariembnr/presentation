import { useState } from "react";
import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { TrendingDown, AlertTriangle, Calculator, Gauge, Shield } from "lucide-react";

const steps = [
  { icon: TrendingDown, title: "Consommation", desc: "Variation usage & recharges", color: "#3b82f6" },
  { icon: AlertTriangle, title: "Signaux faibles", desc: "Réclamations actives / inactivité", color: "#8b5cf6" },
  { icon: Calculator, title: "Inférence ML", desc: "Calcul XGBoost (44 features)", color: "oklch(0.74 0.19 30)" },
  { icon: Gauge, title: "Score Churn", desc: "Risque de départ 0→1", color: "#f59e0b" },
  { icon: Shield, title: "Rétention", desc: "Ciblage NBO prioritaire", color: "#10b981" },
];

interface Edge {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  leaves: number[];
}

interface Node {
  id: number;
  cx: number;
  cy: number;
  label: string;
  isLeaf: boolean;
  score?: number;
  leafIndex?: number;
}

export function ChurnSlide() {
  const [hoveredLeaf, setHoveredLeaf] = useState<number | null>(null);

  // Define Nodes (expanded coordinates)
  const nodes: Node[] = [
    { id: 0, cx: 400, cy: 50, label: "Usage < 15 Go", isLeaf: false },
    { id: 1, cx: 200, cy: 160, label: "Réclamation ?", isLeaf: false },
    { id: 2, cx: 600, cy: 160, label: "Ancienneté < 12m", isLeaf: false },
    {
      id: 3,
      cx: 100,
      cy: 300,
      label: "L1",
      isLeaf: true,
      score: -0.85,
      leafIndex: 0,
    },
    {
      id: 4,
      cx: 300,
      cy: 300,
      label: "L2",
      isLeaf: true,
      score: 0.65,
      leafIndex: 1,
    },
    {
      id: 5,
      cx: 500,
      cy: 300,
      label: "L3",
      isLeaf: true,
      score: 0.25,
      leafIndex: 2,
    },
    {
      id: 6,
      cx: 700,
      cy: 300,
      label: "L4",
      isLeaf: true,
      score: -0.45,
      leafIndex: 3,
    },
  ];

  // Define Edges (expanded coordinates)
  const edges: Edge[] = [
    { id: 1, x1: 400, y1: 50, x2: 200, y2: 160, label: "Oui", leaves: [0, 1] },
    { id: 2, x1: 400, y1: 50, x2: 600, y2: 160, label: "Non", leaves: [2, 3] },
    { id: 3, x1: 200, y1: 160, x2: 100, y2: 300, label: "Non", leaves: [0] },
    { id: 4, x1: 200, y1: 160, x2: 300, y2: 300, label: "Oui", leaves: [1] },
    { id: 5, x1: 600, y1: 160, x2: 500, y2: 300, label: "Oui", leaves: [2] },
    { id: 6, x1: 600, y1: 160, x2: 700, y2: 300, label: "Non", leaves: [3] },
  ];

  // Get active path points for traveling pulse (using expanded coordinates)
  const getActiveCoordinates = (): { cx: number[]; cy: number[] } | null => {
    if (hoveredLeaf === 0) return { cx: [400, 200, 100], cy: [50, 160, 300] };
    if (hoveredLeaf === 1) return { cx: [400, 200, 300], cy: [50, 160, 300] };
    if (hoveredLeaf === 2) return { cx: [400, 600, 500], cy: [50, 160, 300] };
    if (hoveredLeaf === 3) return { cx: [400, 600, 700], cy: [50, 160, 300] };
    return null;
  };

  const activeCoords = getActiveCoordinates();

  const getLeafDescription = () => {
    if (hoveredLeaf === null) return "Survolez une feuille de l'arbre pour voir la prédiction associée !";
    switch (hoveredLeaf) {
      case 0:
        return "Usage Faible < 15 Go, Sans Réclamation ➔ Churn Faible (Score: -0.85)";
      case 1:
        return "Usage Faible < 15 Go, Avec Réclamation active ➔ Churn Élevé (Score: +0.65)";
      case 2:
        return "Usage Élevé, Nouveau client (< 12 mois) ➔ Churn Modéré (Score: +0.25)";
      case 3:
        return "Usage Élevé, Client fidèle (>= 12 mois) ➔ Churn Très Faible (Score: -0.45)";
      default:
        return "";
    }
  };

  return (
    <TitleContentSlide kicker="Prédiction churn" title={<>Anticiper le <span className="text-gradient-orange">départ client</span></>}>
      <div className="mt-2 h-[760px] grid grid-cols-2 gap-10 overflow-hidden">
        {/* Left: Interactive Tree */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col justify-between p-8 rounded-3xl bg-white border border-slate-100 shadow-xl"
        >
          <div className="flex justify-between items-center">
            <span className="text-lg font-extrabold text-slate-800">Simulateur d'arbre de décision XGBoost</span>
            <span className="text-xs text-orange-500 bg-orange-50 px-3 py-1 rounded-full font-bold">
              Interactif
            </span>
          </div>
          <div className="flex items-center justify-center flex-1 my-4 relative">
            <svg width="800" height="400" className="overflow-visible">
              {/* Connections (Edges) */}
              {edges.map((edge) => {
                const isActive = hoveredLeaf !== null && edge.leaves.includes(hoveredLeaf);
                return (
                  <g key={edge.id}>
                    {/* Background line */}
                    <line
                      x1={edge.x1}
                      y1={edge.y1}
                      x2={edge.x2}
                      y2={edge.y2}
                      stroke="#e2e8f0"
                      strokeWidth="4"
                    />
                    {/* Highlighted line */}
                    <motion.line
                      x1={edge.x1}
                      y1={edge.y1}
                      x2={edge.x2}
                      y2={edge.y2}
                      stroke={isActive ? "#f59e0b" : "transparent"}
                      strokeWidth="6"
                      style={{
                        filter: "drop-shadow(0 0 8px #f59e0b)",
                      }}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Edge Label (oui/non) */}
                    {(() => {
                      const mx = (edge.x1 + edge.x2) / 2;
                      const my = (edge.y1 + edge.y2) / 2;
                      return (
                        <g transform={`translate(${mx}, ${my})`}>
                          <rect
                            x="-35"
                            y="-15"
                            width="70"
                            height="30"
                            rx="6"
                            fill="white"
                            stroke="#f1f5f9"
                            strokeWidth="2"
                            className="shadow-md"
                          />
                          <text
                            textAnchor="middle"
                            y="5"
                            fontSize="14"
                            fontWeight="black"
                            fill={isActive ? "#f59e0b" : "#64748b"}
                          >
                            {edge.label}
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}

              {/* Traveling active dot pulse along the active tree branch */}
              {activeCoords && (
                <motion.circle
                  r="10"
                  fill="#f59e0b"
                  style={{
                    filter: "drop-shadow(0 0 12px #f59e0b)",
                  }}
                  animate={{
                    cx: activeCoords.cx,
                    cy: activeCoords.cy,
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}

              {/* Nodes rendering */}
              {nodes.map((node) => {
                const isNodeActive =
                  hoveredLeaf !== null &&
                  (node.isLeaf
                    ? node.leafIndex === hoveredLeaf
                    : edges
                        .filter((e) => e.leaves.includes(hoveredLeaf))
                        .some(
                          (e) =>
                            (e.x2 === node.cx && e.y2 === node.cy) ||
                            (e.x1 === node.cx && e.y1 === node.cy),
                        ));

                if (node.isLeaf) {
                  const isLeafHovered = hoveredLeaf === node.leafIndex;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.cx}, ${node.cy})`}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredLeaf(node.leafIndex ?? null)}
                      onMouseLeave={() => setHoveredLeaf(null)}
                    >
                      <motion.circle
                        r="40"
                        fill={isLeafHovered ? "#f59e0b" : "#f8fafc"}
                        stroke={isLeafHovered ? "#f59e0b" : "#cbd5e1"}
                        strokeWidth="3"
                        whileHover={{ scale: 1.15 }}
                        style={{
                          boxShadow: isLeafHovered
                            ? "0 0 30px oklch(0.78 0.16 55 / 0.5)"
                            : "none",
                        }}
                      />
                      <text
                        textAnchor="middle"
                        y="6"
                        fontSize="16"
                        fontWeight="black"
                        fill={isLeafHovered ? "white" : "#475569"}
                      >
                        {node.score && node.score > 0 ? `+${node.score}` : node.score}
                      </text>
                      <text
                        textAnchor="middle"
                        y="-50"
                        fontSize="14"
                        fontWeight="bold"
                        fill="#94a3b8"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                } else {
                  const rw = 200;
                  const rh = 50;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.cx - rw / 2}, ${node.cy - rh / 2})`}
                    >
                      <rect
                        width={rw}
                        height={rh}
                        rx="12"
                        fill="white"
                        stroke={isNodeActive ? "#f59e0b" : "#e2e8f0"}
                        strokeWidth={isNodeActive ? "4" : "2"}
                        className="shadow-md"
                        style={{
                          filter: isNodeActive
                            ? "drop-shadow(0 0 10px oklch(0.78 0.16 55 / 0.3))"
                            : "none",
                        }}
                      />
                      <text
                        x={rw / 2}
                        y={rh / 2 + 6}
                        textAnchor="middle"
                        fontSize="16"
                        fontWeight="black"
                        fill={isNodeActive ? "#f59e0b" : "#334155"}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                }
              })}
            </svg>
          </div>
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center gap-3">
            <div
              className="w-2.5 h-2.5 rounded-full animate-ping shrink-0"
              style={{
                backgroundColor:
                  hoveredLeaf !== null
                    ? "#f59e0b"
                    : "#3b82f6",
              }}
            />
            <span className="text-[13px] font-semibold text-slate-600 leading-snug">
              {getLeafDescription()}
            </span>
          </div>
        </motion.div>

        {/* Right: Steps (big version) */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center justify-center gap-6 h-full"
        >
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.title}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.05, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.08, y: -8 }}
                className="flex items-center gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-xl w-full max-w-[500px]"
                style={{
                  borderLeft: `8px solid ${s.color}`,
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${s.color}10`,
                  }}
                >
                  <Icon size={40} style={{ color: s.color }} />
                </div>
                <div className="flex flex-col">
                  <div className="text-xl font-black text-slate-800 leading-tight">{s.title}</div>
                  <div className="text-sm font-semibold text-slate-500 leading-snug mt-1">{s.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
