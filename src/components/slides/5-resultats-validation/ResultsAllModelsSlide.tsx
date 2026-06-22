import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Zap,
  TrendingDown,
  BarChart3,
  MessageSquare,
  AlertTriangle,
  Star,
} from "lucide-react";

/* ─── Design tokens ─────────────────────────────────────────────── */

const card3d = (accent: string) => ({
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

const ORANGE = "#f59e0b";
const BLUE = "#3b82f6";
const RED_ORANGE = "oklch(0.74 0.19 30)";
const PURPLE = "#8b5cf6";

/* ─── CountUp ────────────────────────────────────────────────────── */

function CountUp({
  end,
  decimals = 1,
  prefix = "",
  suffix = "",
}: {
  end: number;
  decimals?: number;
  prefix?: string;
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
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ─── MetricRow ──────────────────────────────────────────────────── */

function MetricRow({
  label,
  value,
  decimals,
  prefix,
  suffix,
  color,
  delay,
}: {
  label: string;
  value: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="flex items-center justify-between"
    >
      <span className="text-[16px]" style={{ color: "var(--ink-soft)" }}>
        {label}
      </span>
      <span className="text-[22px] font-black tabular-nums" style={{ color }}>
        <CountUp
          end={value}
          decimals={decimals}
          prefix={prefix}
          suffix={suffix}
        />
      </span>
    </motion.div>
  );
}

/* ─── Model cards data ───────────────────────────────────────────── */

const models = [
  {
    id: "nbo",
    icon: Zap,
    title: "NBO XGBoost",
    subtitle: "Next Best Offer — Modèle principal",
    color: ORANGE,
    dataset: "12 281 train · 3 075 test",
    star: true,
    metrics: [
      { label: "Accuracy", value: 80.6, decimals: 1, suffix: "%" },
      { label: "Précision", value: 61.5, decimals: 1, suffix: "%" },
      { label: "Rappel", value: 82.2, decimals: 1, suffix: "%" },
      { label: "F1-Score", value: 70.4, decimals: 1, suffix: "%" },
      { label: "AUC-ROC", value: 0.838, decimals: 3 },
    ],
  },
  {
    id: "churn",
    icon: TrendingDown,
    title: "Churn XGBoost",
    subtitle: "Prédiction du départ client",
    color: BLUE,
    dataset: "4 800 train · 1 200 test",
    star: false,
    metrics: [
      { label: "Accuracy", value: 94.3, decimals: 1, suffix: "%" },
      { label: "F1-Score", value: 89.0, decimals: 1, suffix: "%" },
      { label: "AUC-ROC", value: 0.987, decimals: 3 },
    ],
  },
  {
    id: "scoring",
    icon: BarChart3,
    title: "Scoring Client",
    subtitle: "Régression — score continu 0–10",
    color: RED_ORANGE,
    dataset: "4 800 train · 1 200 test",
    star: false,
    metrics: [
      { label: "R²", value: 0.993, decimals: 3 },
      { label: "RMSE", value: 0.447, decimals: 3 },
      { label: "MAE", value: 0.061, decimals: 3 },
    ],
  },
  {
    id: "cti",
    icon: MessageSquare,
    title: "CTI Assistant",
    subtitle: "LLM + RAG — assistance agent",
    color: PURPLE,
    dataset: "246 / 246 tests passés",
    star: false,
    metrics: [
      { label: "Tests réussis", value: 100, decimals: 0, suffix: "%" },
      { label: "Précision@3 catalogue", value: 100, decimals: 0, suffix: "%" },
      { label: "Hors-contexte admin", value: 3, decimals: 0, suffix: "%" },
      { label: "Hors-contexte agent", value: 10, decimals: 0, suffix: "%" },
    ],
  },
] as const;

/* ─── Slide ──────────────────────────────────────────────────────── */

export function ResultsAllModelsSlide() {
  return (
    <TitleContentSlide
      kicker="Évaluation globale"
      title={
        <>
          Synthèse des résultats —{" "}
          <span className="text-gradient-orange">4 briques analytiques</span>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        {/* ── 2×2 grid of model cards ── */}
        <div className="grid grid-cols-2 gap-5 h-[440px]">
          {models.map((model, i) => {
            const Icon = model.icon;
            return (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 55, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: i * 0.13,
                  type: "spring",
                  stiffness: 90,
                  damping: 16,
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative rounded-3xl p-7 flex flex-col overflow-hidden cursor-default"
                style={{
                  ...card3d(model.color),
                  borderTop: `4px solid ${model.color}`,
                }}
              >
                {/* Background radial */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-3xl"
                  style={{
                    background: `radial-gradient(circle at 90% 5%, ${model.color}10, transparent 50%)`,
                  }}
                />

                {/* Header */}
                <div className="flex items-start justify-between relative mb-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-[46px] h-[46px] rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${model.color}18` }}
                    >
                      <Icon size={24} style={{ color: model.color }} />
                    </div>
                    <div>
                      <div
                        className="text-[20px] font-black leading-tight flex items-center gap-2"
                        style={{ color: "var(--ink)" }}
                      >
                        {model.title}
                        {model.star && (
                          <Star
                            size={16}
                            fill="currentColor"
                            style={{ color: model.color }}
                          />
                        )}
                      </div>
                      <div
                        className="text-[13px] mt-0.5"
                        style={{ color: "var(--ink-soft)" }}
                      >
                        {model.subtitle}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dataset badge */}
                <div
                  className="inline-flex self-start rounded-lg px-3 py-1 text-[12px] font-bold mb-4"
                  style={{
                    background: `${model.color}12`,
                    color: model.color,
                    border: `1px solid ${model.color}25`,
                  }}
                >
                  {model.dataset}
                </div>

                {/* Metrics */}
                <div className="flex flex-col gap-2 flex-1 justify-center">
                  {model.metrics.map((m, mi) => (
                    <MetricRow
                      key={m.label}
                      label={m.label}
                      value={m.value}
                      decimals={m.decimals}
                      suffix={"suffix" in m ? m.suffix : undefined}
                      color={model.color}
                      delay={i * 0.13 + mi * 0.07 + 0.3}
                    />
                  ))}
                </div>

                {/* Bottom progress shimmer */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-[3px] rounded-b-3xl"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: i * 0.13 + 0.6, duration: 1.0 }}
                  style={{
                    background: `linear-gradient(90deg, ${model.color}, ${model.color}55, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* ── Warning callout ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="relative rounded-3xl px-8 py-6 flex items-start gap-6 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.14 0.03 250 / 0.92), oklch(0.10 0.02 255 / 0.88))",
            border: "1.5px solid oklch(0.74 0.19 30 / 0.40)",
            boxShadow:
              "0 12px 40px -10px oklch(0.74 0.19 30 / 0.25), 0 0 0 1px oklch(0.74 0.19 30 / 0.08) inset",
          }}
        >
          {/* Glow behind warning */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 10% 50%, oklch(0.74 0.19 30 / 0.08), transparent 50%)",
            }}
          />

          {/* Icon */}
          <div
            className="relative flex-shrink-0 w-[52px] h-[52px] rounded-xl flex items-center justify-center"
            style={{
              background: "oklch(0.74 0.19 30 / 0.15)",
              border: "1px solid oklch(0.74 0.19 30 / 0.25)",
            }}
          >
            <AlertTriangle size={26} style={{ color: "oklch(0.74 0.19 30)" }} />
          </div>

          {/* Text */}
          <div className="relative flex-1">
            <div
              className="text-[16px] font-black mb-2 leading-snug"
              style={{ color: "oklch(0.95 0.04 55)" }}
            >
              Corpus partiellement synthétique — résultats à valider sur données
              réelles
            </div>
            <div
              className="text-[14px] leading-relaxed"
              style={{ color: "oklch(0.72 0.03 250)" }}
            >
              <span style={{ color: "oklch(0.74 0.19 30)" }}>
                AUC Churn 0.987 très élevé
              </span>{" "}
              : labels construits par règles déterministes → artefact attendu, à
              valider sur données réelles. NBO AUC{" "}
              <span style={{ color: "#f59e0b" }}>0.838</span> :
              cohérent avec la littérature (0.80–0.90 attendu). Écart train/test
              &lt; 2% sur synthétique — attendu 8–10% sur données réelles.
            </div>
          </div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
