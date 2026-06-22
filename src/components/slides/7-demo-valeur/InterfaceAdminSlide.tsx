import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Users,
  UserCheck,
  ThumbsUp,
  TrendingUp,
  Crown,
  PieChart,
} from "lucide-react";

/* ─── Design tokens ────────────────────────────────────────────────── */
const ORANGE = "#f59e0b";
const BLUE = "#3b82f6";
const RED = "oklch(0.74 0.19 30)";
const PURPLE = "#8b5cf6";
const GREEN = "#10b981";

const card3d = (accent: string) => ({
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

/* ─── Static data ───────────────────────────────────────────────────── */
const globalKPIs = [
  {
    label: "Total Clients",
    value: "1 247",
    icon: Users,
    color: BLUE,
    sub: "+12 ce mois",
  },
  {
    label: "Agents Actifs",
    value: "8 / 12",
    icon: UserCheck,
    color: GREEN,
    sub: "67% connectés",
  },
  {
    label: "Recos Acceptées",
    value: "342",
    icon: ThumbsUp,
    color: ORANGE,
    sub: "Taux : 41.2%",
  },
  {
    label: "Revenu Total",
    value: "148.2k DT",
    icon: TrendingUp,
    color: PURPLE,
    sub: "+8.3% vs mois préc.",
  },
];

const topAgents = [
  {
    name: "Sami Chaabane",
    revenue: "24.5k DT",
    rate: "68%",
    clients: 52,
    status: "online",
  },
  {
    name: "Leila Hajji",
    revenue: "19.3k DT",
    rate: "61%",
    clients: 44,
    status: "online",
  },
  {
    name: "Karim Mansouri",
    revenue: "16.8k DT",
    rate: "55%",
    clients: 38,
    status: "offline",
  },
  {
    name: "Nadia Ferchichi",
    revenue: "14.2k DT",
    rate: "49%",
    clients: 31,
    status: "online",
  },
];

const segments = [
  { label: "VIP", pct: 18, color: PURPLE },
  { label: "Growth", pct: 31, color: BLUE },
  { label: "Standard", pct: 38, color: ORANGE },
  { label: "At-Risk", pct: 13, color: RED },
];

/* ─── Donut chart helpers ───────────────────────────────────────────── */
const DONUT_R = 50;
const DONUT_CX = 68;
const DONUT_CY = 68;
const DONUT_STROKE_W = 20;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_R; // ≈ 314.16

// Precompute dash positions so the map inside JSX stays pure
let _cum = 0;
const segmentData = segments.map((seg) => {
  const dashLen = (seg.pct / 100) * DONUT_CIRCUMFERENCE;
  const dashOffset = -_cum;
  _cum += dashLen;
  return { ...seg, dashLen, dashOffset };
});

/* ─── Component ─────────────────────────────────────────────────────── */
export function InterfaceAdminSlide() {
  return (
    <TitleContentSlide
      kicker="Démonstration"
      title="Interface Admin — Pilotage & Analyse de portefeuille"
      layoutVariant="dashboard"
    >
      <div className="flex flex-col gap-5 h-full min-h-0 overflow-hidden">
        {/* ── Row 1 · Global KPI cards ─────────────────────────────── */}
        <div className="grid grid-cols-4 gap-4 shrink-0">
          {globalKPIs.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + i * 0.1,
                  type: "spring",
                  stiffness: 130,
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl p-5 relative overflow-hidden cursor-default"
                style={card3d(kpi.color)}
              >
                {/* Subtle bg blob */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${kpi.color}18, transparent 70%)`,
                    transform: "translate(30%, -30%)",
                  }}
                />

                <div className="flex items-center justify-between mb-3 relative">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${kpi.color}16` }}
                  >
                    <Icon size={20} style={{ color: kpi.color }} />
                  </div>
                  <span
                    className="text-[9px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${kpi.color}16`, color: kpi.color }}
                  >
                    {kpi.sub}
                  </span>
                </div>

                <motion.div
                  className="text-[28px] font-black leading-none relative"
                  style={{ color: kpi.color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  {kpi.value}
                </motion.div>
                <div className="text-[11px] font-bold text-slate-500 mt-1 relative">
                  {kpi.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Row 2 · Top Agents + Segment donut ───────────────────── */}
        <div className="grid grid-cols-[1.25fr_0.85fr] gap-5 flex-1 min-h-0">
          {/* ── Left · Top Agents table ─────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="rounded-3xl overflow-hidden flex flex-col"
            style={card3d(BLUE)}
          >
            {/* Panel header */}
            <div
              className="px-6 py-4 flex items-center gap-3 border-b shrink-0"
              style={{ borderColor: `${BLUE}18` }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${ORANGE}18` }}
              >
                <Crown size={16} style={{ color: ORANGE }} />
              </div>
              <div className="text-[15px] font-black text-slate-800">
                Top Agents
              </div>
              <span className="ml-auto text-[10px] text-slate-400 font-bold">
                Classement · revenu mensuel
              </span>
            </div>

            {/* Table header row */}
            <div
              className="grid px-6 py-2 text-[9px] font-black text-slate-400 uppercase tracking-wider shrink-0"
              style={{
                gridTemplateColumns: "2fr 1fr 1fr 1fr 0.5fr",
                background: "rgba(0,0,0,0.018)",
              }}
            >
              <span>Agent</span>
              <span className="text-right">Revenu</span>
              <span className="text-right">Conv.</span>
              <span className="text-right">Clients</span>
              <span className="text-right">État</span>
            </div>

            {/* Table rows */}
            <div className="flex-1 flex flex-col">
              {topAgents.map((agent, i) => (
                <motion.div
                  key={agent.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.65 + i * 0.1,
                    type: "spring",
                    stiffness: 140,
                  }}
                  className="grid px-6 items-center flex-1 border-b last:border-0"
                  style={{
                    gridTemplateColumns: "2fr 1fr 1fr 1fr 0.5fr",
                    borderColor: `${BLUE}10`,
                    background:
                      i % 2 === 0 ? "transparent" : "rgba(0,0,0,0.012)",
                  }}
                >
                  {/* Agent name + rank */}
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white shrink-0"
                      style={{
                        background:
                          i === 0
                            ? `linear-gradient(135deg, ${ORANGE}, oklch(0.85 0.18 55))`
                            : i === 1
                              ? `linear-gradient(135deg, ${BLUE}, oklch(0.80 0.14 235))`
                              : "#94a3b8",
                        boxShadow:
                          i < 2
                            ? `0 4px 10px ${i === 0 ? ORANGE : BLUE}55`
                            : "none",
                      }}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <div className="text-[12px] font-bold text-slate-800">
                        {agent.name}
                      </div>
                      <div className="text-[9px] text-slate-400">
                        {agent.clients} clients suivis
                      </div>
                    </div>
                  </div>

                  {/* Revenue */}
                  <div
                    className="text-right text-[13px] font-black"
                    style={{ color: ORANGE }}
                  >
                    {agent.revenue}
                  </div>

                  {/* Conversion rate */}
                  <div className="text-right">
                    <span
                      className="text-[11px] font-black px-1.5 py-0.5 rounded-md"
                      style={{ color: BLUE, background: `${BLUE}12` }}
                    >
                      {agent.rate}
                    </span>
                  </div>

                  {/* Clients count */}
                  <div className="text-right text-[12px] font-bold text-slate-600">
                    {agent.clients}
                  </div>

                  {/* Online status */}
                  <div className="flex justify-end">
                    <motion.div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        background:
                          agent.status === "online" ? GREEN : "#94a3b8",
                        boxShadow:
                          agent.status === "online"
                            ? `0 0 7px ${GREEN}`
                            : "none",
                      }}
                      animate={
                        agent.status === "online"
                          ? {
                              boxShadow: [
                                `0 0 4px ${GREEN}`,
                                `0 0 10px ${GREEN}`,
                                `0 0 4px ${GREEN}`,
                              ],
                            }
                          : {}
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Legend footer */}
            <div
              className="px-6 py-2.5 flex items-center gap-4 text-[9px] text-slate-400 font-bold shrink-0 border-t"
              style={{ borderColor: `${BLUE}12` }}
            >
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: GREEN }}
                />
                En ligne
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-300" />
                Hors ligne
              </div>
              <div className="ml-auto text-slate-300">8 / 12 agents actifs</div>
            </div>
          </motion.div>

          {/* ── Right · Segment donut ────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65 }}
            className="rounded-3xl overflow-hidden flex flex-col"
            style={card3d(PURPLE)}
          >
            {/* Panel header */}
            <div
              className="px-6 py-4 flex items-center gap-3 border-b shrink-0"
              style={{ borderColor: `${PURPLE}18` }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `${PURPLE}18` }}
              >
                <PieChart size={16} style={{ color: PURPLE }} />
              </div>
              <div className="text-[15px] font-black text-slate-800">
                Répartition Segments
              </div>
            </div>

            {/* Donut + legend */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 pb-4 gap-5">
              {/* SVG Donut */}
              <div className="relative">
                <svg
                  width={DONUT_CX * 2}
                  height={DONUT_CY * 2}
                  viewBox={`0 0 ${DONUT_CX * 2} ${DONUT_CY * 2}`}
                  style={{ overflow: "visible" }}
                >
                  {/* Background track */}
                  <circle
                    cx={DONUT_CX}
                    cy={DONUT_CY}
                    r={DONUT_R}
                    fill="none"
                    stroke="rgba(0,0,0,0.05)"
                    strokeWidth={DONUT_STROKE_W}
                  />

                  {/* Colored segments */}
                  {segmentData.map((seg, i) => (
                    <motion.circle
                      key={seg.label}
                      cx={DONUT_CX}
                      cy={DONUT_CY}
                      r={DONUT_R}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={DONUT_STROKE_W}
                      strokeLinecap="butt"
                      initial={{
                        strokeDasharray: `0 ${DONUT_CIRCUMFERENCE}`,
                        opacity: 0,
                      }}
                      animate={{
                        strokeDasharray: `${seg.dashLen - 3} ${DONUT_CIRCUMFERENCE}`,
                        opacity: 1,
                      }}
                      strokeDashoffset={seg.dashOffset}
                      transition={{
                        delay: 0.8 + i * 0.18,
                        duration: 0.65,
                        ease: "easeOut",
                      }}
                      style={{
                        transform: "rotate(-90deg)",
                        transformOrigin: `${DONUT_CX}px ${DONUT_CY}px`,
                      }}
                    />
                  ))}

                  {/* Center label */}
                  <text
                    x={DONUT_CX}
                    y={DONUT_CY - 7}
                    textAnchor="middle"
                    style={{
                      fontSize: 18,
                      fontWeight: 900,
                      fill: "#1e293b",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    1 247
                  </text>
                  <text
                    x={DONUT_CX}
                    y={DONUT_CY + 9}
                    textAnchor="middle"
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      fill: "#94a3b8",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    clients
                  </text>
                </svg>
              </div>

              {/* Legend grid */}
              <div className="w-full grid grid-cols-2 gap-2">
                {segmentData.map((seg, i) => (
                  <motion.div
                    key={seg.label}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 + i * 0.12 }}
                    className="flex items-center gap-2 p-2.5 rounded-xl"
                    style={{
                      background: `${seg.color}0e`,
                      border: `1px solid ${seg.color}28`,
                    }}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        background: seg.color,
                        boxShadow: `0 0 6px ${seg.color}80`,
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-black text-slate-700">
                        {seg.label}
                      </div>
                    </div>
                    <div
                      className="text-[15px] font-black"
                      style={{ color: seg.color }}
                    >
                      {seg.pct}%
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Top offres hint */}
              <div
                className="w-full rounded-xl px-3 py-2 border text-center"
                style={{
                  borderColor: `${ORANGE}25`,
                  background: `${ORANGE}08`,
                }}
              >
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-wide mb-0.5">
                  Offres les plus acceptées
                </div>
                <div
                  className="flex justify-center gap-3 text-[10px] font-bold"
                  style={{ color: ORANGE }}
                >
                  <span>5G Premium · 34%</span>
                  <span className="text-slate-300">·</span>
                  <span>Pack Data · 28%</span>
                  <span className="text-slate-300">·</span>
                  <span>Fibre+ · 19%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </TitleContentSlide>
  );
}
