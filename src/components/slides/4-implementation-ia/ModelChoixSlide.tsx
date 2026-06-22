import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { TrendingUp, Shield, Database, BarChart2, Zap } from "lucide-react";

/* ─── Design tokens ──────────────────────────────────────────────────────── */
const ORANGE = "#f59e0b";
const BLUE = "#3b82f6";
const RED = "oklch(0.74 0.19 30)";
const PURPLE = "#8b5cf6";

/* ─── Model comparison data ──────────────────────────────────────────────── */
const MODELS = [
  {
    name: "Régression Logistique",
    auc: 0.714,
    std: "0.008",
    retained: false,
    color: BLUE,
    rank: 4,
  },
  {
    name: "Random Forest",
    auc: 0.798,
    std: "0.011",
    retained: false,
    color: PURPLE,
    rank: 3,
  },
  {
    name: "Gradient Boosting",
    auc: 0.821,
    std: "0.009",
    retained: false,
    color: RED,
    rank: 2,
  },
  {
    name: "XGBoost",
    auc: 0.838,
    std: "0.007",
    retained: true,
    color: ORANGE,
    rank: 1,
  },
];

/* ─── XGBoost advantages ─────────────────────────────────────────────────── */
const ADVANTAGES = [
  {
    Icon: TrendingUp,
    label: "Performance sur données tabulaires hétérogènes",
    desc: "Surpasse tous les modèles sur le dataset CCI",
  },
  {
    Icon: Shield,
    label: "Régularisation L1/L2 native",
    desc: "Réduit le surapprentissage sans config additionnelle",
  },
  {
    Icon: Database,
    label: "Gestion NaN native",
    desc: "Aucun prétraitement de valeurs manquantes requis",
  },
  {
    Icon: BarChart2,
    label: "Feature importance — explicabilité",
    desc: "Justification transparente des recommandations CCI",
  },
  {
    Icon: Zap,
    label: "Inférence < 200 ms",
    desc: "Compatible avec les contraintes temps-réel CTI",
  },
];

/* ─── Race bar component ─────────────────────────────────────────────────── */
function RaceBar({
  model,
  index,
}: {
  model: (typeof MODELS)[0];
  index: number;
}) {
  const trackPct = model.auc * 100; // e.g. 83.8%

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 + index * 0.12, type: "spring", stiffness: 80 }}
      className="flex flex-col gap-1.5"
    >
      {/* Model name row */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black shrink-0"
            style={
              model.retained
                ? {
                    background: model.color,
                    color: "white",
                    boxShadow: `0 4px 12px ${model.color}60`,
                  }
                : { background: "rgba(0,0,0,0.06)", color: "#94a3b8" }
            }
          >
            {model.rank}
          </div>
          <span
            className={
              model.retained
                ? "font-black text-[17px] text-slate-800"
                : "font-semibold text-[14px] text-slate-400"
            }
          >
            {model.name}
          </span>
          {!model.retained && (
            <span className="text-[11px] text-slate-300 font-bold">
              ❌ Non retenu
            </span>
          )}
        </div>

        {/* AUC value */}
        <motion.div
          className="flex items-baseline gap-1 shrink-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 + index * 0.12 }}
        >
          <span
            className={`font-black leading-none ${model.retained ? "text-[22px]" : "text-[16px]"}`}
            style={{ color: model.retained ? model.color : "#94a3b8" }}
          >
            {model.auc.toFixed(3)}
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            ±{model.std}
          </span>
        </motion.div>
      </div>

      {/* Track */}
      <div
        className="relative h-[50px] rounded-full overflow-hidden"
        style={{
          background: model.retained
            ? "rgba(255,255,255,0.6)"
            : "rgba(0,0,0,0.04)",
          border: model.retained
            ? `1.5px solid ${ORANGE}30`
            : "1.5px solid rgba(0,0,0,0.06)",
        }}
      >
        {/* Track fill */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full flex items-center"
          style={{
            background: model.retained
              ? `linear-gradient(90deg, ${ORANGE}, oklch(0.82 0.18 65), ${BLUE})`
              : `${model.color}45`,
            boxShadow: model.retained
              ? `0 0 24px ${ORANGE}50, inset 0 1px 0 rgba(255,255,255,0.3)`
              : "none",
          }}
          initial={{ width: 0 }}
          animate={{ width: `${trackPct}%` }}
          transition={{
            delay: 0.4 + index * 0.14,
            duration: 1.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {/* Shimmer on XGBoost */}
          {model.retained && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
              }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "linear",
                delay: 2.2,
              }}
            />
          )}

          {/* Sparkle dots on XGBoost */}
          {model.retained &&
            [0, 1, 2].map((_, si) => (
              <motion.div
                key={si}
                className="absolute w-1.5 h-1.5 rounded-full bg-white"
                style={{ right: `${4 + si * 6}%`, top: `${22 + si * 18}%` }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1.8, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: si * 0.45 + 2.4,
                }}
              />
            ))}
        </motion.div>

        {/* Trophy badge for XGBoost — overlaid at right */}
        {model.retained && (
          <motion.div
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-[12px] font-black"
            style={{
              background: `linear-gradient(135deg, ${ORANGE}, oklch(0.82 0.18 65))`,
              boxShadow: `0 4px 14px ${ORANGE}60`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.2, type: "spring", stiffness: 200 }}
          >
            🏆 RETENU
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Component ──────────────────────────────────────────────────────────── */
export function ModelChoixSlide() {
  return (
    <TitleContentSlide
      kicker="Modélisation"
      title={
        <>
          Pourquoi <span className="text-gradient-orange">XGBoost</span> ?
        </>
      }
    >
      <div className="h-full flex flex-col gap-8">
        {/* ── Main 2-col grid ── */}
        <div className="grid grid-cols-[1.8fr_1.2fr] gap-12 flex-1 min-h-0">
          {/* ── LEFT: Race tracks ── */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="text-[14px] font-extrabold text-slate-500 uppercase tracking-[0.18em]"
            >
              Comparaison des modèles (5-fold CV)
            </motion.div>

            <div className="flex flex-col gap-6 flex-1">
              {MODELS.map((m, i) => (
                <RaceBar key={m.name} model={m} index={i} />
              ))}
            </div>

            {/* AUC scale reference */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-0 relative h-5 mt-2"
            >
              {[0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 1.0].map((tick) => (
                <div
                  key={tick}
                  className="absolute flex flex-col items-center"
                  style={{ left: `${tick * 100}%` }}
                >
                  <div className="w-px h-3 bg-slate-300" />
                  <span className="text-[11px] text-slate-400 font-mono font-bold mt-0.5">
                    {tick.toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="absolute left-[50%] right-0 h-px bg-slate-200 top-0" />
              <span className="absolute left-0 text-[11px] text-slate-500 font-bold top-4">
                AUC-ROC →
              </span>
            </motion.div>
          </div>

          {/* ── RIGHT: XGBoost advantages ── */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-[14px] font-extrabold text-slate-500 uppercase tracking-[0.18em]"
            >
              Avantages XGBoost
            </motion.div>

            <div className="flex flex-col gap-3 flex-1">
              {ADVANTAGES.map((adv, i) => {
                const Icon = adv.Icon;
                return (
                  <motion.div
                    key={adv.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.85 + i * 0.12,
                      type: "spring",
                      stiffness: 140,
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl relative overflow-hidden"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
                      border: `1.5px solid ${ORANGE}25`,
                      boxShadow: `0 4px 16px ${ORANGE}10`,
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${ORANGE}15` }}
                    >
                      <Icon size={20} style={{ color: ORANGE }} />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-black text-slate-800 leading-tight">
                        {adv.label}
                      </div>
                      <div className="text-[12px] text-slate-600 mt-0.5 leading-snug">
                        {adv.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Bottom callout ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="shrink-0 rounded-2xl px-8 py-4 flex items-center gap-5 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.17 0.04 250), oklch(0.13 0.03 245))",
            boxShadow: `0 16px 50px -12px ${ORANGE}35`,
          }}
        >
          {/* Animated pulse dot */}
          <motion.div
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ background: ORANGE, boxShadow: `0 0 14px ${ORANGE}` }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />

          <p className="text-white font-bold text-[16px] tracking-tight flex-1">
            XGBoost retenu avec <span style={{ color: ORANGE, fontWeight: 900 }}>AUC-ROC 0.838</span> — meilleure performance sur données CCI
          </p>

          <motion.div
            className="shrink-0 px-4 py-1.5 rounded-full text-[12px] font-black whitespace-nowrap"
            style={{
              background: `${ORANGE}1a`,
              color: ORANGE,
              border: `1px solid ${ORANGE}32`,
            }}
            animate={{
              boxShadow: [`0 0 0 0 ${ORANGE}40`, `0 0 0 8px ${ORANGE}00`],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✅ MODÈLE RETENU
          </motion.div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
