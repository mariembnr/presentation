import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";

/* ─── Design tokens ─────────────────────────────────────────────────────── */
const ORANGE = "#f59e0b";
const BLUE = "#3b82f6";
const RED = "oklch(0.74 0.19 30)";
const PURPLE = "#8b5cf6";

/* ─── SVG layout constants ───────────────────────────────────────────────── */
const VW = 1640; // viewBox width
const VH = 660; // viewBox height
const GX = 120; // group left edge (increased from 20 to give space for labels)
const GW = 228; // group width
const GCX = GX + GW; // group connection x (right edge)
const HX = 920; // hidden layer center x (adjusted for new GX)
const HR = 21; // hidden neuron radius
const OX = 1530; // output node center x (adjusted)
const OY = 330; // output node center y
const OR = 56; // output node radius

/* ─── Feature families ───────────────────────────────────────────────────── */
const GROUPS = [
  {
    id: 0,
    label: "CLIENT",
    sublabel: "5 variables",
    count: 5,
    color: BLUE,
    gy: 74,
    gh: 112,
    feats: ["âge", "genre", "ancienneté", "segment"],
    hConn: [0, 1, 2],
  },
  {
    id: 1,
    label: "COMPORTEMENTAL",
    sublabel: "12 variables",
    count: 12,
    color: ORANGE,
    gy: 210,
    gh: 112,
    feats: ["dataUsageAvg", "callMinutes", "overagePattern"],
    hConn: [1, 2, 3, 4],
  },
  {
    id: 2,
    label: "FINANCIER",
    sublabel: "15 variables",
    count: 15,
    color: RED,
    gy: 346,
    gh: 112,
    feats: ["ARPU", "priceDelta", "avgMonthlySpend"],
    hConn: [2, 3, 4, 5],
  },
  {
    id: 3,
    label: "CHURN",
    sublabel: "12 variables",
    count: 12,
    color: PURPLE,
    gy: 482,
    gh: 112,
    feats: ["churnScore", "riskLevel", "daysSinceContact"],
    hConn: [4, 5, 6],
  },
];

/* ─── Hidden neuron Y positions (7 neurons, centered in VH) ─────────────── */
const HYS = [68, 155, 242, 329, 416, 503, 590];

/* ─── Bezier path helper ─────────────────────────────────────────────────── */
const bz = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
};

/* ─── Connection data ────────────────────────────────────────────────────── */
const IH_CONNS = GROUPS.flatMap((g) =>
  g.hConn.map((hi, idx) => ({
    d: bz(GCX, g.gy + g.gh / 2, HX - HR, HYS[hi]),
    color: g.color,
    id: `fe-ih-${g.id}-${hi}`,
    delay: 0.28 + g.id * 0.12 + idx * 0.04,
  })),
);

const HO_CONNS = HYS.map((hy, i) => ({
  d: bz(HX + HR, hy, OX - OR - 4, OY),
  id: `fe-ho-${i}`,
  delay: 1.05 + i * 0.07,
}));

/* ─── Packet paths (one per group, one hidden→output) ───────────────────── */
const PKTS = GROUPS.map((g) => {
  const hy = HYS[g.hConn[0]];
  const gcy = g.gy + g.gh / 2;
  return {
    id: `fe-pkt-${g.id}`,
    d: bz(GCX, gcy, HX - HR, hy),
    color: g.color,
    delay: g.id * 1.1,
    dur: 2.8 + g.id * 0.25,
  };
});

const HO_PKT = { id: "fe-pkt-out", d: bz(HX + HR, OY, OX - OR - 4, OY) };

/* ─── Component ──────────────────────────────────────────────────────────── */
export function FeatureEngineeringSlide() {
  return (
    <TitleContentSlide
      kicker="Feature Engineering"
      title={
        <>
          Variables →{" "}
          <span className="text-gradient-orange">intelligence</span> NBO
        </>
      }
    >
      <div className="h-[700px] relative">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${VW} ${VH}`}
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="fe-hg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={ORANGE} />
              <stop offset="100%" stopColor={BLUE} />
            </linearGradient>
            <linearGradient id="fe-og" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={ORANGE} />
              <stop offset="50%" stopColor={BLUE} />
              <stop offset="100%" stopColor={PURPLE} />
            </linearGradient>
            <linearGradient id="fe-road" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={BLUE} stopOpacity={0.4} />
              <stop offset="100%" stopColor={ORANGE} stopOpacity={0.7} />
            </linearGradient>

            {/* Glow filters */}
            <filter id="fe-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="fe-glow2" x="-70%" y="-70%" width="240%" height="240%">
              <feGaussianBlur stdDeviation="9" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Invisible packet path references */}
            {PKTS.map((p) => (
              <path key={p.id} id={p.id} d={p.d} fill="none" />
            ))}
            <path id={HO_PKT.id} d={HO_PKT.d} fill="none" />
          </defs>

          {/* ── Column background hints ── */}
          <rect
            x={GX}
            y={30}
            width={GW}
            height={VH - 60}
            rx={20}
            fill={BLUE}
            fillOpacity={0.025}
            stroke={BLUE}
            strokeOpacity={0.07}
            strokeWidth={1}
          />
          <rect
            x={HX - 38}
            y={30}
            width={76}
            height={VH - 60}
            rx={20}
            fill={ORANGE}
            fillOpacity={0.04}
            stroke={ORANGE}
            strokeOpacity={0.09}
            strokeWidth={1}
          />

          {/* ── Input → Hidden connections ── */}
          {IH_CONNS.map((c) => (
            <motion.path
              key={c.id}
              d={c.d}
              stroke={c.color}
              strokeWidth={1.4}
              fill="none"
              strokeOpacity={0.22}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: c.delay, duration: 0.75, ease: "easeOut" }}
            />
          ))}

          {/* ── Hidden → Output connections ── */}
          {HO_CONNS.map((c) => (
            <motion.path
              key={c.id}
              d={c.d}
              stroke="url(#fe-hg)"
              strokeWidth={1.6}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.28 }}
              transition={{ delay: c.delay, duration: 0.6, ease: "easeOut" }}
            />
          ))}

          {/* ── Input feature groups ── */}
          {GROUPS.map((g, gi) => {
            const cy = g.gy + g.gh / 2;
            const neuronCount = Math.min(g.count, 5);
            const step = (GW - 28) / (neuronCount - 1 || 1);

            return (
              <motion.g
                key={g.id}
                initial={{ opacity: 0, x: -22 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.06 + gi * 0.1,
                  type: "spring",
                  stiffness: 88,
                }}
              >
                {/* Group background box */}
                <rect
                  x={GX}
                  y={g.gy}
                  width={GW}
                  height={g.gh}
                  rx={13}
                  fill={g.color}
                  fillOpacity={0.065}
                  stroke={g.color}
                  strokeWidth={1.5}
                  strokeOpacity={0.38}
                />

                {/* Group label */}
                <text
                  x={GX + 11}
                  y={g.gy + 21}
                  fontSize={11}
                  fontWeight={800}
                  fill={g.color}
                  letterSpacing={1.8}
                >
                  {g.label}
                </text>

                {/* Count badge */}
                <rect
                  x={GX + GW - 50}
                  y={g.gy + 7}
                  width={42}
                  height={19}
                  rx={9.5}
                  fill={g.color}
                  fillOpacity={0.18}
                />
                <text
                  x={GX + GW - 29}
                  y={g.gy + 20}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={800}
                  fill={g.color}
                >
                  ×{g.count}
                </text>

                {/* Neuron circles */}
                {Array.from({ length: neuronCount }).map((_, ni) => {
                  const nx = GX + 14 + ni * (neuronCount > 1 ? step : 0);
                  const ny = g.gy + 72;
                  return (
                    <motion.circle
                      key={ni}
                      cx={nx}
                      cy={ny}
                      r={11}
                      fill={g.color}
                      fillOpacity={0.72}
                      stroke="white"
                      strokeWidth={1.5}
                      filter="url(#fe-glow)"
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                      }}
                      animate={{ scale: [1, 1.09, 1] }}
                      transition={{
                        duration: 2.2 + ni * 0.28,
                        repeat: Infinity,
                        delay: ni * 0.22 + gi * 0.15,
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
                {g.count > 5 && (
                  <text
                    x={GX + GW - 14}
                    y={g.gy + 78}
                    fontSize={16}
                    fill={g.color}
                    fontWeight={700}
                    opacity={0.5}
                  >
                    ···
                  </text>
                )}

                {/* Connection point */}
                <circle
                  cx={GCX}
                  cy={cy}
                  r={5}
                  fill={g.color}
                  filter="url(#fe-glow)"
                />

                {/* Feature annotations (LEFT side of group - OUTSIDE box) */}
                {g.feats.slice(0, 3).map((feat, fi) => (
                  <motion.text
                    key={fi}
                    x={GX - 15}
                    y={g.gy + 30 + fi * 26}
                    textAnchor="end"
                    fontSize={14}
                    fill={g.color}
                    fontWeight={800}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.85 + gi * 0.11 + fi * 0.07 }}
                    style={{ textShadow: `0 0 8px ${g.color}40` }}
                  >
                    {feat}
                  </motion.text>
                ))}
              </motion.g>
            );
          })}

          {/* ── Hidden neurons (7) ── */}
          {HYS.map((hy, hi) => (
            <motion.g
              key={hi}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.62 + hi * 0.09 }}
            >
              {/* Outer pulse ring */}
              <motion.circle
                cx={HX}
                cy={hy}
                r={HR}
                fill="none"
                stroke="url(#fe-hg)"
                strokeWidth={1.5}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={{ scale: [1, 1.78, 1], opacity: [0.45, 0, 0.45] }}
                transition={{
                  duration: 3.0 + hi * 0.18,
                  repeat: Infinity,
                  delay: hi * 0.34,
                  ease: "easeInOut",
                }}
              />
              {/* Neuron body */}
              <motion.circle
                cx={HX}
                cy={hy}
                r={HR}
                fill="url(#fe-hg)"
                filter="url(#fe-glow)"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={{ scale: [1, 1.07, 1] }}
                transition={{
                  duration: 2.6 + hi * 0.2,
                  repeat: Infinity,
                  delay: hi * 0.28,
                  ease: "easeInOut",
                }}
              />
              {/* Inner highlight */}
              <circle
                cx={HX - 7}
                cy={hy - 7}
                r={7}
                fill="white"
                fillOpacity={0.22}
              />
            </motion.g>
          ))}

          {/* ── Output node (NBO Score) ── */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.25, duration: 0.7 }}
          >
            {/* Outer rotating dashed ring */}
            <circle
              cx={OX}
              cy={OY}
              r={OR + 22}
              fill="none"
              stroke="url(#fe-hg)"
              strokeWidth={2}
              strokeDasharray="11 7"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${OX} ${OY}`}
                to={`360 ${OX} ${OY}`}
                dur="10s"
                repeatCount="indefinite"
              />
            </circle>
            {/* Counter-rotating ring */}
            <circle
              cx={OX}
              cy={OY}
              r={OR + 9}
              fill="none"
              stroke={PURPLE}
              strokeWidth={1.5}
              strokeDasharray="5 10"
              strokeOpacity={0.4}
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`360 ${OX} ${OY}`}
                to={`0 ${OX} ${OY}`}
                dur="16s"
                repeatCount="indefinite"
              />
            </circle>
            {/* Glow aura */}
            <circle
              cx={OX}
              cy={OY}
              r={OR + 4}
              fill="url(#fe-og)"
              fillOpacity={0.15}
              filter="url(#fe-glow2)"
            />
            {/* Main circle */}
            <circle
              cx={OX}
              cy={OY}
              r={OR}
              fill="url(#fe-og)"
              filter="url(#fe-glow)"
            >
              <animate
                attributeName="r"
                values={`${OR};${OR + 4};${OR}`}
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
            {/* Inner highlight */}
            <circle
              cx={OX - 17}
              cy={OY - 17}
              r={16}
              fill="white"
              fillOpacity={0.14}
            />
            {/* Text labels */}
            <text
              x={OX}
              y={OY - 9}
              textAnchor="middle"
              fontSize={18}
              fontWeight={800}
              fill="white"
            >
              NBO
            </text>
            <text
              x={OX}
              y={OY + 13}
              textAnchor="middle"
              fontSize={14}
              fontWeight={700}
              fill="white"
              fillOpacity={0.82}
            >
              Score
            </text>
            {/* Probability display */}
            <text
              x={OX}
              y={OY + OR + 26}
              textAnchor="middle"
              fontSize={15}
              fontWeight={700}
              fill={ORANGE}
            >
              P(accept) = 0.84
            </text>
          </motion.g>

          {/* ── Column labels (bottom) ── */}
          <text
            x={GX + GW / 2}
            y={VH - 6}
            textAnchor="middle"
            fontSize={12}
            fill="#94a3b8"
            fontWeight={700}
            letterSpacing={2.5}
          >
            INPUT
          </text>
          <text
            x={HX}
            y={VH - 6}
            textAnchor="middle"
            fontSize={12}
            fill="#94a3b8"
            fontWeight={700}
            letterSpacing={2.5}
          >
            HIDDEN LAYER
          </text>
          <text
            x={OX}
            y={VH - 6}
            textAnchor="middle"
            fontSize={12}
            fill="#94a3b8"
            fontWeight={700}
            letterSpacing={2.5}
          >
            OUTPUT
          </text>

          {/* ── Central badge (above hidden layer) ── */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <rect
              x={HX - 120}
              y={20}
              width={240}
              height={32}
              rx={16}
              fill={ORANGE}
              fillOpacity={0.12}
              stroke={ORANGE}
              strokeOpacity={0.35}
              strokeWidth={1.5}
            />
            <text
              x={HX}
              y={42}
              textAnchor="middle"
              fontSize={14}
              fontWeight={800}
              fill={ORANGE}
              letterSpacing={1.2}
            >
              XGBoost Engine
            </text>
          </motion.g>

          {/* ── Traveling data packets ── */}
          {PKTS.map((p) => (
            <circle
              key={`dot-${p.id}`}
              r={5}
              fill={p.color}
              filter="url(#fe-glow)"
            >
              <animateMotion
                dur={`${p.dur}s`}
                repeatCount="indefinite"
                begin={`${p.delay}s`}
              >
                <mpath href={`#${p.id}`} />
              </animateMotion>
            </circle>
          ))}
          {/* Hidden → output packet */}
          <circle r={6} fill={ORANGE} filter="url(#fe-glow2)">
            <animateMotion dur="2.1s" repeatCount="indefinite" begin="0.9s">
              <mpath href={`#${HO_PKT.id}`} />
            </animateMotion>
          </circle>
          {/* Secondary ho packet */}
          <circle r={4} fill={BLUE} filter="url(#fe-glow)">
            <animateMotion dur="2.1s" repeatCount="indefinite" begin="1.9s">
              <mpath href={`#${HO_PKT.id}`} />
            </animateMotion>
          </circle>
        </svg>
      </div>
    </TitleContentSlide>
  );
}
