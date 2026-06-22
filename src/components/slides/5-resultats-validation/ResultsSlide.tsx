import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { CheckCircle, TrendingUp, Shield, Zap } from "lucide-react";

function CountUp({ end, decimals = 1, prefix = "", suffix = "" }: { end: number; decimals?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / 1500, 1);
      setCount(progress * end);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end]);
  return <span>{prefix}{count.toFixed(decimals)}{suffix}</span>;
}

export function ResultsSlide() {
  const metrics = [
    { v: 80.6, decimals: 1, l: "Accuracy NBO", sub: "XGBoost · 12 281 train", c: "#f59e0b", suffix: "%", icon: CheckCircle },
    { v: 0.838, decimals: 3, l: "AUC-ROC NBO", sub: "Seuil calibré 0.41", c: "#3b82f6", icon: TrendingUp },
    { v: 94.3, decimals: 1, l: "Accuracy Churn", sub: "AUC 0.987 (artefacts)", c: "oklch(0.74 0.19 30)", suffix: "%", icon: Shield },
    { v: 200, decimals: 0, l: "Latence API", sub: "FastAPI · temps réel", c: "#8b5cf6", prefix: "<", suffix: "ms", icon: Zap },
  ];

  return (
    <TitleContentSlide kicker="Résultats" title={<>Des <span className="text-gradient-orange">résultats mesurables</span></>}>
      <div className="grid grid-cols-4 gap-10 mt-10 h-[520px] items-center justify-center">
        {metrics.map((r, i) => {
          const IconComponent = r.icon;
          const progressValue = r.suffix === "%" ? r.v : (r.v <= 1 ? r.v * 100 : 100);

          return (
            <motion.div key={i}
              initial={{ opacity: 0, y: 70, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.14, type: "spring", stiffness: 95 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative flex flex-col items-center gap-6 overflow-hidden cursor-pointer"
            >
              {/* Big Circle Icon */}
              <motion.div
                animate={{
                  boxShadow: `0 0 60px -15px ${r.c}60, 0 0 0 1px ${r.c}20 inset`
                }}
                className="w-44 h-44 rounded-full flex items-center justify-center bg-white border-2"
                style={{ borderColor: r.c }}
              >
                <IconComponent size={80} style={{ color: r.c }} />
              </motion.div>

              {/* Metrics below the circle */}
              <div className="flex flex-col items-center">
                <div className="text-[54px] font-black leading-none" style={{ color: r.c }}>
                  <CountUp end={r.v} decimals={r.decimals} prefix={r.prefix} suffix={r.suffix} />
                </div>
                <div className="text-[22px] font-black text-slate-800 mt-3">{r.l}</div>
                <div className="text-[15px] text-slate-500 font-bold mt-2 text-center">{r.sub}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        className="mt-8 rounded-3xl p-7 text-center shadow-lg bg-white"
        style={{ border: "1px solid oklch(0.78 0.16 55 / 0.2)" }}>
        <div className="text-[24px] font-black text-slate-800">
          F1-Score NBO : <span className="text-gradient-orange">70.4%</span> · Rappel : <span className="text-gradient-blue">82.2%</span> · R² scoring : <span className="text-gradient-orange">0.993</span>
        </div>
      </motion.div>
    </TitleContentSlide>
  );
}
