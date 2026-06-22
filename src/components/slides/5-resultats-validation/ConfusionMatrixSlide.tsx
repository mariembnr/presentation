import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { CheckCircle2, XCircle, AlertCircle, Target } from "lucide-react";

/* ─── Design tokens ─────────────────────────────────────────────── */

const card3d = (accent: string) => ({
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

const C = {
  blue: "#3b82f6",
  orange: "#f59e0b",
  redOrange: "oklch(0.74 0.19 30)",
  purple: "#8b5cf6",
  green: "oklch(0.58 0.18 145)",
  red: "oklch(0.62 0.20 22)",
} as const;

/* ─── CountUp ────────────────────────────────────────────────────── */

function CountUp({
  end,
  decimals = 0,
  suffix = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTs: number | null = null;
    const step = (ts: number) => {
      if (!startTs) startTs = ts;
      const p = Math.min((ts - startTs) / 1500, 1);
      setCount(p * end);
      if (p < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end]);
  return (
    <span>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ─── MatrixCell ─────────────────────────────────────────────────── */

function MatrixCell({
  code,
  title,
  value,
  desc,
  color,
  delay,
  children,
}: {
  code: string;
  title: string;
  value: number;
  desc: string;
  color: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 95 }}
      whileHover={{ scale: 1.025, y: -6 }}
      className="relative rounded-3xl p-9 flex flex-col justify-between overflow-hidden cursor-default"
      style={{ ...card3d(color), border: `2px solid ${color}30` }}
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl"
        style={{
          background: `radial-gradient(circle at 15% 15%, ${color}12, transparent 55%)`,
        }}
      />

      {/* Top: number + icon */}
      <div className="flex items-start justify-between relative">
        <div>
          <div
            className="text-[15px] font-black uppercase tracking-[0.28em] mb-3"
            style={{ color }}
          >
            {code}
          </div>
          <div
            className="text-[70px] font-black leading-none"
            style={{ color }}
          >
            <CountUp end={value} />
          </div>
        </div>
        <div
          className="rounded-2xl p-4 mt-2 flex-shrink-0"
          style={{ background: `${color}15` }}
        >
          {children}
        </div>
      </div>

      {/* Bottom: label + desc */}
      <div className="relative mt-4">
        <div className="text-[22px] font-bold" style={{ color: "var(--ink)" }}>
          {title}
        </div>
        <div
          className="text-[16px] mt-2 leading-snug"
          style={{ color: "var(--ink-soft)" }}
        >
          {desc}
        </div>
      </div>

      {/* Bottom accent bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[5px] rounded-b-3xl"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: delay + 0.4, duration: 0.8 }}
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </motion.div>
  );
}

/* ─── Slide ──────────────────────────────────────────────────────── */

export function ConfusionMatrixSlide() {
  return (
    <TitleContentSlide
      kicker="Évaluation"
      title={
        <>
          Matrice de confusion —{" "}
          <span className="text-gradient-orange">Interprétation métier</span>
        </>
      }
    >
      <div className="flex gap-12 h-[620px] items-center">
        {/* ══ Colonne gauche : grande matrice 2×2 ══ */}
        <div className="flex-[2] grid grid-cols-[160px_1fr_1fr] grid-rows-[60px_1fr_1fr] gap-4">
          {/* ── Row 0 : en-têtes colonnes ── */}
          <div />
          {(["Réel : Négatif", "Réel : Positif"] as const).map((h) => (
            <div
              key={h}
              className="flex items-center justify-center rounded-xl text-[22px] font-bold"
              style={{
                background: "oklch(0.93 0.04 250 / 0.45)",
                color: "var(--ink-soft)",
              }}
            >
              {h}
            </div>
          ))}

          {/* ── Row 1 : Prédit Négatif ── */}
          <div
            className="flex items-center justify-center rounded-xl text-[18px] font-bold text-center px-3"
            style={{
              background: "oklch(0.93 0.04 250 / 0.45)",
              color: "var(--ink-soft)",
            }}
          >
            Prédit&nbsp;:
            <br />
            Négatif
          </div>

          {/* VN — Vrais Négatifs */}
          <MatrixCell
            code="VN"
            title="Vrais Négatifs"
            value={1771}
            desc="Rejet correct — client bien non recommandé"
            color={C.blue}
            delay={0}
          >
            <CheckCircle2 size={36} style={{ color: C.blue }} />
          </MatrixCell>

          {/* FN — Faux Négatifs */}
          <MatrixCell
            code="FN"
            title="Faux Négatifs"
            value={153}
            desc="Opportunité commerciale manquée"
            color={C.red}
            delay={0.12}
          >
            <AlertCircle size={36} style={{ color: C.red }} />
          </MatrixCell>

          {/* ── Row 2 : Prédit Positif ── */}
          <div
            className="flex items-center justify-center rounded-xl text-[18px] font-bold text-center px-3"
            style={{
              background: "oklch(0.93 0.04 250 / 0.45)",
              color: "var(--ink-soft)",
            }}
          >
            Prédit&nbsp;:
            <br />
            Positif
          </div>

          {/* FP — Faux Positifs */}
          <MatrixCell
            code="FP"
            title="Faux Positifs"
            value={443}
            desc="Offre proposée mais non pertinente"
            color={C.redOrange}
            delay={0.24}
          >
            <XCircle size={36} style={{ color: C.redOrange }} />
          </MatrixCell>

          {/* VP — Vrais Positifs */}
          <MatrixCell
            code="VP"
            title="Vrais Positifs"
            value={708}
            desc="Recommandation correctement proposée"
            color={C.green}
            delay={0.36}
          >
            <Target size={36} style={{ color: C.green }} />
          </MatrixCell>
        </div>

        {/* ══ Colonne droite : cercles side by side, plus petits ══ */}
        <div className="flex-1 flex items-center justify-center gap-6">
          {[
            { value: 61.5, color: C.redOrange, label: "Précision", formula: "VP / (VP + FP)" },
            { value: 82.2, color: C.blue, label: "Rappel", formula: "VP / (VP + FN)" },
            { value: 70.4, color: C.purple, label: "F1-Score", formula: "2 · Précision · Rappel / (P + R)" },
          ].map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.25 + idx * 0.15, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.08 }}
              className="flex flex-col items-center gap-2"
            >
              {/* Petit cercle */}
              <div
                className="w-28 h-28 rounded-full flex items-center justify-center shadow-xl"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${metric.color}30, ${metric.color}10)`,
                  border: `3px solid ${metric.color}`,
                }}
              >
                <div className="text-center">
                  <div
                    className="text-[30px] font-black leading-none"
                    style={{ color: metric.color }}
                  >
                    <CountUp end={metric.value} decimals={1} suffix="%" />
                  </div>
                </div>
              </div>
              {/* Label et formulaire */}
              <div className="text-center">
                <div className="text-[16px] font-black" style={{ color: "var(--ink)" }}>
                  {metric.label}
                </div>
                <div className="text-[11px] font-mono mt-1" style={{ color: "var(--ink-soft)" }}>
                  {metric.formula}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </TitleContentSlide>
  );
}
