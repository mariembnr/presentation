import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Database,
  Wrench,
  Layers,
  Cpu,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type Step = {
  t: string;
  d: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  color: string;
};

const cardBase = (accent: string, active: boolean): React.CSSProperties => ({
  background:
    "linear-gradient(145deg, rgba(255,255,255,0.97), rgba(248,246,240,0.92))",
  border: `1.5px solid ${active ? `${accent}55` : `${accent}30`}`,
  boxShadow: active
    ? `0 24px 60px -18px ${accent}45, 0 0 0 1px ${accent}16 inset`
    : `0 14px 36px -18px rgba(15,23,42,0.14), 0 0 0 1px rgba(255,255,255,0.7) inset`,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  transition: "all 300ms ease",
});

export function PipelineSlide() {
  const steps: Step[] = useMemo(
    () => [
      {
        t: "Collecte",
        d: "CRM · Réseau · Fact.",
        icon: Database,
        color: "#3b82f6",
      },
      {
        t: "Nettoyage",
        d: "Manquants · Outliers",
        icon: Wrench,
        color: "#f59e0b",
      },
      {
        t: "Transformation",
        d: "RFM · CLV · Agrég.",
        icon: Layers,
        color: "#8b5cf6",
      },
      {
        t: "Encodage",
        d: "One-Hot · Ordinal",
        icon: Cpu,
        color: "oklch(0.74 0.19 30)",
      },
      {
        t: "Normalisation",
        d: "StandardScaler",
        icon: Sparkles,
        color: "#3b82f6",
      },
      {
        t: "Train / Test",
        d: "12 281 / 3 075",
        icon: TrendingUp,
        color: "#f59e0b",
      },
    ],
    []
  );

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 1800);

    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <TitleContentSlide
      kicker="Pipeline data"
      title={
        <>
          Données brutes →{" "}
          <span className="text-gradient-orange">IA prête</span>
        </>
      }
    >
      <div className="relative mt-16 h-[700px] overflow-hidden px-4">
        {/* soft background */}
        <div className="pointer-events-none absolute -left-16 top-20 h-72 w-72 rounded-full bg-orange-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-6 h-80 w-80 rounded-full bg-sky-200/25 blur-3xl" />

        {/* ================= CARDS GRID ================= */}
        <div className="relative z-10 grid h-full grid-cols-6 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const isTop = i % 2 === 0;
            const isActive = i === activeStep;

            return (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: isTop ? -24 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.08,
                  type: "spring",
                  stiffness: 120,
                  damping: 16,
                }}
                className="relative flex h-full flex-col items-center"
              >
                {/* TOP CARD */}
                {isTop && (
                  <>
                    <motion.button
                      type="button"
                      onClick={() => setActiveStep(i)}
                      whileHover={{ y: -4, scale: 1.02 }}
                      animate={{
                        y: isActive ? -8 : 0,
                        scale: isActive ? 1.03 : 1,
                      }}
                      transition={{ duration: 0.35 }}
                      className="relative mt-8 w-full max-w-[240px] rounded-[22px] p-5 text-center"
                      style={cardBase(s.color, isActive)}
                    >
                      {/* colored top accent ALWAYS visible */}
                      <div
                        className="absolute inset-x-0 top-0 h-[3px] rounded-t-[22px]"
                        style={{ background: s.color }}
                      />

                      {/* badge always colored */}
                      <motion.div
                        className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full text-sm font-black text-white"
                        animate={{
                          scale: isActive ? [1, 1.1, 1] : 1,
                        }}
                        transition={{
                          duration: 1,
                          repeat: isActive ? Infinity : 0,
                          ease: "easeInOut",
                        }}
                        style={{
                          background: s.color,
                          boxShadow: isActive
                            ? `0 8px 20px ${s.color}55, 0 0 0 3px white`
                            : `0 6px 14px ${s.color}30, 0 0 0 3px white`,
                        }}
                      >
                        {i + 1}
                      </motion.div>

                      {/* icon */}
                      <motion.div
                        animate={{
                          rotate: isActive ? 360 : 0,
                          scale: isActive ? [1, 1.06, 1] : 1,
                        }}
                        transition={{
                          rotate: { duration: 1.4, ease: "easeInOut" },
                          scale: {
                            duration: 1,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          },
                        }}
                        className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{
                          background: `${s.color}16`,
                          border: `1px solid ${s.color}30`,
                        }}
                      >
                        <Icon size={26} style={{ color: s.color }} />
                      </motion.div>

                      <div className="text-[17px] font-black text-slate-800">
                        {s.t}
                      </div>
                      <div className="mt-2 text-[13px] font-bold leading-tight text-slate-500">
                        {s.d}
                      </div>
                    </motion.button>

                    {/* vertical connector */}
                    <div
                      className="absolute left-1/2 top-[204px] w-[3px] -translate-x-1/2 rounded-full"
                      style={{
                        height: 88,
                        background: isActive
                          ? `linear-gradient(180deg, ${s.color}, ${s.color}60)`
                          : `linear-gradient(180deg, ${s.color}70, ${s.color}25)`,
                      }}
                    />
                  </>
                )}

                {/* BOTTOM CARD */}
                {!isTop && (
                  <>
                    {/* vertical connector */}
                    <div
                      className="absolute left-1/2 top-[300px] w-[3px] -translate-x-1/2 rounded-full"
                      style={{
                        height: 88,
                        background: isActive
                          ? `linear-gradient(180deg, ${s.color}60, ${s.color})`
                          : `linear-gradient(180deg, ${s.color}25, ${s.color}70)`,
                      }}
                    />

                    <motion.button
                      type="button"
                      onClick={() => setActiveStep(i)}
                      whileHover={{ y: -4, scale: 1.02 }}
                      animate={{
                        y: isActive ? -8 : 0,
                        scale: isActive ? 1.03 : 1,
                      }}
                      transition={{ duration: 0.35 }}
                      className="relative mt-[388px] w-full max-w-[240px] rounded-[22px] p-5 text-center"
                      style={cardBase(s.color, isActive)}
                    >
                      {/* colored bottom accent ALWAYS visible */}
                      <div
                        className="absolute inset-x-0 bottom-0 h-[3px] rounded-b-[22px]"
                        style={{ background: s.color }}
                      />

                      {/* badge always colored */}
                      <motion.div
                        className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full text-sm font-black text-white"
                        animate={{
                          scale: isActive ? [1, 1.1, 1] : 1,
                        }}
                        transition={{
                          duration: 1,
                          repeat: isActive ? Infinity : 0,
                          ease: "easeInOut",
                        }}
                        style={{
                          background: s.color,
                          boxShadow: isActive
                            ? `0 8px 20px ${s.color}55, 0 0 0 3px white`
                            : `0 6px 14px ${s.color}30, 0 0 0 3px white`,
                        }}
                      >
                        {i + 1}
                      </motion.div>

                      {/* icon */}
                      <motion.div
                        animate={{
                          rotate: isActive ? 360 : 0,
                          scale: isActive ? [1, 1.06, 1] : 1,
                        }}
                        transition={{
                          rotate: { duration: 1.4, ease: "easeInOut" },
                          scale: {
                            duration: 1,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          },
                        }}
                        className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{
                          background: `${s.color}16`,
                          border: `1px solid ${s.color}30`,
                        }}
                      >
                        <Icon size={26} style={{ color: s.color }} />
                      </motion.div>

                      <div className="text-[17px] font-black text-slate-800">
                        {s.t}
                      </div>
                      <div className="mt-2 text-[13px] font-bold leading-tight text-slate-500">
                        {s.d}
                      </div>
                    </motion.button>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ================= TIMELINE ================= */}
        {/* neutral line + colored nodes + full colored moving dot */}
        <div className="pointer-events-none absolute inset-x-0 top-[292px] z-30">
          <div className="relative mx-auto h-[6px] w-[96%] rounded-full bg-slate-200/90 shadow-inner">
            {/* nodes: always colored */}
            <div className="absolute inset-0 flex items-center justify-between">
              {steps.map((s, i) => {
                const isActive = i === activeStep;

                return (
                  <div
                    key={`node-${s.t}`}
                    className="relative flex w-0 items-center justify-center"
                  >
                    <motion.div
                      className="relative z-20 h-7 w-7 rounded-full"
                      animate={{
                        scale: isActive ? [1, 1.15, 1] : 1,
                      }}
                      transition={{
                        duration: 0.9,
                        repeat: isActive ? Infinity : 0,
                        ease: "easeInOut",
                      }}
                      style={{
                        background: s.color,
                        boxShadow: isActive
                          ? `0 0 0 5px white, 0 0 0 8px ${s.color}22, 0 0 24px ${s.color}`
                          : `0 0 0 5px white, 0 4px 14px ${s.color}22`,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* moving full-colored dot - stops exactly on each vertical line/node */}
            <motion.div
              className="absolute top-1/2 z-40 h-5 w-5 -translate-y-1/2 rounded-full"
              animate={{
                left: `calc(${(activeStep / (steps.length - 1)) * 100}% - 10px)`,
                scale: [1, 1.18, 1],
              }}
              transition={{
                left: { duration: 0.7, ease: "easeInOut" },
                scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{
                background: steps[activeStep].color,
                boxShadow: `0 0 0 3px white, 0 0 18px ${steps[activeStep].color}, 0 0 34px ${steps[activeStep].color}55`,
              }}
            />
          </div>
        </div>
      </div>
    </TitleContentSlide>
  );
}