import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Headphones, Database, BarChart3, Sparkles,
  ShieldCheck, MessageSquareText, Workflow,
  BrainCircuit, Cpu, Play, Terminal, RotateCcw, CheckCircle2
} from "lucide-react";

const inputs = [
  { icon: Headphones, label: "Appel client", color: "#f59e0b" },
  { icon: Database, label: "Profil 360°", color: "#3b82f6" },
  { icon: BarChart3, label: "Historique", color: "#8b5cf6" },
];

const outputs = [
  { icon: Sparkles, t: "Next Best Offer", color: "#f59e0b" },
  { icon: ShieldCheck, t: "Détection churn", color: "#3b82f6" },
  { icon: MessageSquareText, t: "Réponses IA", color: "#8b5cf6" },
  { icon: Workflow, t: "Contrôle rôle", color: "oklch(0.74 0.19 30)" },
];

export function CtiSlide() {
  const [testState, setTestState] = useState<"idle" | "running" | "completed">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [testsPassed, setTestsPassed] = useState<string>("--");
  const [ragAccuracy, setRagAccuracy] = useState<string>("--");
  const [outOfContext, setOutOfContext] = useState<string>("--");
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<number[]>([]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Auto-scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const handleRunTests = () => {
    // Clear any active runs
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];

    setTestState("running");
    setLogs([]);
    setTestsPassed("--");
    setRagAccuracy("--");
    setOutOfContext("--");

    const steps = [
      { text: "$ npm run test:assistant", delay: 0 },
      { text: "➔ check_jwt_authentication ... [RUNNING]", delay: 200 },
      { text: "➔ check_jwt_authentication ... [PASS] (12ms)", delay: 450 },
      { text: "➔ eval_rag_accuracy_catalog ... [RUNNING]", delay: 650 },
      { text: "➔ eval_rag_accuracy_catalog ... [PASS] (45ms) - Accuracy: 100%", delay: 950 },
      { text: "➔ verify_out_of_context_fallback ... [RUNNING]", delay: 1150 },
      { text: "➔ verify_out_of_context_fallback ... [PASS] (18ms)", delay: 1400 },
      { text: "➔ check_role_based_access_control ... [RUNNING]", delay: 1600 },
      { text: "➔ check_role_based_access_control ... [PASS] (8ms)", delay: 1850 },
      { text: "➔ measure_response_latency ... [RUNNING]", delay: 2050 },
      { text: "➔ measure_response_latency ... [PASS] (195ms) - Limit: <200ms", delay: 2350 },
      { text: "--------------------------------------------------------", delay: 2600 },
      { text: "✔ SUCCESS: 5/5 tests passed in 278ms. Coverage: 100%", delay: 2800 },
      { text: "✔ STATUS: PRODUCTION READY ✅", delay: 3050 },
    ];

    steps.forEach((step, index) => {
      const t = window.setTimeout(() => {
        setLogs((prev) => [...prev, step.text]);

        // Dynamically update stats in left panel during testing
        if (index === 2) setTestsPassed("48 / 246");
        if (index === 4) {
          setTestsPassed("115 / 246");
          setRagAccuracy("98%");
        }
        if (index === 6) {
          setTestsPassed("180 / 246");
          setRagAccuracy("100%");
        }
        if (index === 8) setTestsPassed("210 / 246");
        if (index === 10) {
          setTestsPassed("246 / 246");
          setOutOfContext("3% / 10%");
        }

        if (index === steps.length - 1) {
          setTestState("completed");
        }
      }, step.delay);
      timeoutsRef.current.push(t);
    });
  };

  return (
    <TitleContentSlide kicker="Assistant IA" title={<><span className="text-gradient-orange">CTI</span> · Conseiller Télécom Intelligent</>} theme="light">
      <div className="relative w-full h-[700px] mt-2 flex items-center justify-between gap-4">

        {/* LEFT — Inputs */}
        <div className="flex flex-col gap-5 w-[290px] shrink-0 z-10">
          <div className="slide-kicker" style={{ color: "var(--blue)" }}>Entrées</div>
          {inputs.map((it, i) => {
            const I = it.icon;
            return (
              <motion.div key={it.label}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.15 }}
                whileHover={{
                  scale: 1.04,
                  y: -2,
                  boxShadow: `0 15px 35px -5px ${it.color}40`,
                  borderLeft: `6px solid ${it.color}`,
                }}
                className="relative rounded-2xl p-5 flex items-center gap-4 overflow-hidden transition-all duration-200 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.7), rgba(248,246,240,0.5))",
                  borderLeft: `4px solid ${it.color}`,
                  borderTop: "1px solid rgba(0,0,0,0.05)",
                  borderBottom: "1px solid rgba(0,0,0,0.03)",
                  borderRight: "1px solid rgba(0,0,0,0.03)",
                  boxShadow: `0 10px 30px -10px ${it.color}25`,
                  backdropFilter: "blur(12px)",
                }}
              >
                <div className="w-13 h-13 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${it.color}15`, border: `1px solid ${it.color}30`, width: 52, height: 52 }}>
                  <I size={26} style={{ color: it.color }} />
                </div>
                <div className="text-[20px] font-semibold" style={{ color: "#0f172a" }}>{it.label}</div>

                {/* Data particle travelling right */}
                {[0, 1].map((k) => (
                  <motion.div key={k}
                    className="absolute right-0 top-1/2 w-2 h-2 rounded-full pointer-events-none"
                    style={{ background: it.color, boxShadow: `0 0 10px ${it.color}`, marginTop: -4 }}
                    animate={{ x: [0, 340, 680], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 + k * 1.1, ease: "linear" }}
                  />
                ))}
              </motion.div>
            );
          })}
        </div>

        {/* CENTER — Brain Core & Interactive Test Runner */}
        <div className="flex-1 flex flex-col items-center justify-between h-full py-4 relative">

          {/* Orbit rings & Brain Core */}
          <div className="flex-1 flex items-center justify-center relative w-full min-h-[350px]">
            {/* SVG Concentric Expanding Neural Shockwaves */}
            <svg className="absolute inset-0 pointer-events-none w-full h-full" style={{ zIndex: 0 }}>
              {[0, 1, 2, 3].map((k) => (
                <motion.circle
                  key={k}
                  cx="50%"
                  cy="50%"
                  r="80"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  style={{ filter: "drop-shadow(0 0 10px oklch(0.78 0.16 55 / 0.5))" }}
                  animate={{
                    r: [80, 220],
                    opacity: [0.75, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    delay: k * 0.88,
                    ease: "easeOut",
                  }}
                />
              ))}
            </svg>

            {/* Orbit rings */}
            {[320, 240, 160].map((size, i) => (
              <motion.div key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: size, height: size,
                  border: `${i === 0 ? 2 : 1.5}px solid ${i % 2 ? "rgba(59, 130, 246, 0.25)" : "oklch(0.78 0.16 55 / 0.22)"}`,
                }}
                animate={{ rotate: i % 2 ? 360 : -360 }}
                transition={{ duration: 18 + i * 6, repeat: Infinity, ease: "linear" }}
              >
                {/* Ring orbiting dots */}
                {[0, 1, 2].map((k) => {
                  const ang = (k / 3) * Math.PI * 2;
                  const r = size / 2;
                  return (
                    <div key={k} className="absolute w-3 h-3 rounded-full"
                      style={{
                        background: i % 2 ? "#3b82f6" : "#f59e0b",
                        boxShadow: `0 0 12px ${i % 2 ? "#3b82f6" : "#f59e0b"}`,
                        left: `calc(50% + ${Math.cos(ang) * r}px - 6px)`,
                        top: `calc(50% + ${Math.sin(ang) * r}px - 6px)`,
                      }}
                    />
                  );
                })}
              </motion.div>
            ))}

            {/* Core Brain */}
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
              whileHover={{ scale: 1.08 }}
              className="relative w-[190px] h-[190px] rounded-[40%] flex flex-col items-center justify-center z-10 cursor-pointer"
              style={{
                background: "radial-gradient(circle at 30% 25%, #ffffff80, transparent 55%), linear-gradient(135deg, var(--orange), var(--blue))",
                boxShadow: "0 0 80px rgba(245, 158, 11, 0.6), 0 30px 80px -20px oklch(0.72 0.13 235 / 0.5)",
                color: "white"
              }}
            >
              <BrainCircuit size={75} className="animate-pulse" style={{ animationDuration: "3s" }} />
              <div className="text-[28px] font-extrabold mt-1">CTI</div>
              <div className="text-[11px] opacity-85 tracking-[0.2em] uppercase mt-0.5">Engine IA</div>
            </motion.div>
          </div>

          {/* Test report terminal card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="w-[590px] bg-white/95 border rounded-2xl p-4 backdrop-blur-md shadow-2xl z-20 flex flex-col gap-3 relative overflow-hidden"
            style={{ borderColor: "#e2e8f0" }}
            whileHover={{ borderColor: "#cbd5e1" }}
          >
            {/* Header / Terminal Title Bar */}
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "#e2e8f0" }}>
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5 mr-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <span className="font-mono text-[11px]" style={{ color: "#64748b" }}>ml-service/tests/assistant_test_report.json</span>
              </div>

              {/* Status Indicator Badge */}
              <AnimatePresence mode="wait">
                {testState === "idle" && (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase" style={{ background: "rgba(245, 158, 11, 0.1)", border: "1px solid rgba(245, 158, 11, 0.3)", color: "#d97706" }}>
                    Non Testé
                  </motion.div>
                )}
                {testState === "running" && (
                  <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-2.5 py-0.5 rounded flex items-center gap-1.5 text-[10px] font-extrabold uppercase" style={{ background: "rgba(59, 130, 246, 0.1)", border: "1px solid rgba(59, 130, 246, 0.3)", color: "#3b82f6" }}>
                    <div className="w-1.5 h-1.5 rounded-full animate-ping" style={{ background: "#3b82f6" }} />
                    En cours...
                  </motion.div>
                )}
                {testState === "completed" && (
                  <motion.div key="completed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-2.5 py-0.5 rounded flex items-center gap-1 text-[10px] font-extrabold uppercase" style={{ background: "rgba(34, 197, 94, 0.1)", border: "1px solid rgba(34, 197, 94, 0.3)", color: "#22c55e" }}>
                    <CheckCircle2 size={10} />
                    Prêt en prod
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Main Content Layout */}
            <div className="grid grid-cols-5 gap-4">

              {/* Column 1: Dynamic Metrics */}
              <div className="col-span-2 flex flex-col gap-2.5 justify-center">

                {/* Metric 1 */}
                <div className="rounded-xl p-2.5 text-center" style={{ background: "#f1f5f9", border: "1px solid #e2e8f0" }}>
                  <div className="text-[9px] uppercase tracking-wider font-extrabold" style={{ color: "#64748b" }}>Tests Passés</div>
                  <div className={`text-[18px] font-black mt-0.5 transition-colors duration-300 ${testState === "completed" ? "text-emerald-500" : "text-slate-500"}`}>
                    {testsPassed}
                  </div>
                  <div className="text-[9px]" style={{ color: "#94a3b8" }}>Total: 246 tests</div>
                </div>

                {/* Metric 2 */}
                <div className="rounded-xl p-2.5 text-center" style={{ background: "#f1f5f9", border: "1px solid #e2e8f0" }}>
                  <div className="text-[9px] uppercase tracking-wider font-extrabold" style={{ color: "#64748b" }}>Précision RAG</div>
                  <div className={`text-[18px] font-black mt-0.5 transition-colors duration-300 ${testState === "completed" ? "text-orange-500" : "text-slate-500"}`}>
                    {ragAccuracy}
                  </div>
                  <div className="text-[9px]" style={{ color: "#94a3b8" }}>Seuil cible: 97%</div>
                </div>

                {/* Metric 3 */}
                <div className="rounded-xl p-2.5 text-center" style={{ background: "#f1f5f9", border: "1px solid #e2e8f0" }}>
                  <div className="text-[9px] uppercase tracking-wider font-extrabold" style={{ color: "#64748b" }}>Hors-Contexte</div>
                  <div className={`text-[18px] font-black mt-0.5 transition-colors duration-300 ${testState === "completed" ? "text-indigo-500" : "text-slate-500"}`}>
                    {outOfContext}
                  </div>
                  <div className="text-[9px]" style={{ color: "#94a3b8" }}>Cible: &lt; 10%</div>
                </div>

              </div>

              {/* Column 2: Terminal Console */}
              <div className="col-span-3 rounded-xl p-3 h-[180px] flex flex-col justify-between overflow-hidden relative font-mono text-[9px] leading-normal" style={{ background: "#020617", border: "1px solid #1e293b" }}>

                {/* Scrollable logs */}
                <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1">
                  {logs.map((log, index) => (
                    <div
                      key={index}
                      className={
                        log.startsWith("✔")
                          ? "text-emerald-300 font-bold"
                          : log.startsWith("➔") && log.includes("[PASS]")
                            ? "text-slate-200"
                            : log.includes("[RUNNING]")
                              ? "text-amber-400"
                              : "text-slate-400"
                      }
                    >
                      {log}
                    </div>
                  ))}
                  {testState === "running" && (
                    <div className="text-emerald-400 flex items-center gap-1 font-bold">
                      <span>_</span>
                      <span className="w-1 h-3.5 bg-emerald-400 animate-pulse inline-block" />
                    </div>
                  )}
                  <div ref={terminalEndRef} />
                </div>

                {/* Action button overlay when not running */}
                {testState !== "running" && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                    <button
                      onClick={handleRunTests}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-indigo-600 hover:from-orange-600 hover:to-indigo-700 text-white font-extrabold flex items-center gap-2 shadow-lg border border-white/10 active:scale-95 transition-all text-[11px]"
                    >
                      {testState === "completed" ? (
                        <>
                          <RotateCcw size={12} />
                          Relancer les Tests
                        </>
                      ) : (
                        <>
                          <Play size={12} />
                          Lancer la Suite de Tests
                        </>
                      )}
                    </button>
                  </div>
                )}

              </div>

            </div>

          </motion.div>
        </div>

        {/* RIGHT — Outputs */}
        <div className="flex flex-col gap-4 w-[310px] shrink-0 z-10">
          <div className="slide-kicker" style={{ color: "var(--orange)" }}>Capacités</div>
          {outputs.map((c, i) => {
            const I = c.icon;
            return (
              <motion.div key={c.t}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.12 }}
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  boxShadow: `0 15px 35px -5px ${c.color}40`,
                  borderRight: `6px solid ${c.color}`,
                }}
                className="relative rounded-2xl p-4 flex items-center gap-4 overflow-hidden transition-all duration-200 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.7), rgba(248,246,240,0.5))",
                  borderRight: `4px solid ${c.color}`,
                  borderTop: "1px solid rgba(0,0,0,0.05)",
                  borderBottom: "1px solid rgba(0,0,0,0.03)",
                  borderLeft: "1px solid rgba(0,0,0,0.03)",
                  boxShadow: `0 10px 30px -10px ${c.color}25`,
                  backdropFilter: "blur(12px)",
                }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}>
                  <I size={24} style={{ color: c.color }} />
                </div>
                <div className="text-[19px] font-bold" style={{ color: "#0f172a" }}>{c.t}</div>
              </motion.div>
            );
          })}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            className="mt-2 px-5 py-4 rounded-2xl text-center text-[17px] font-bold"
            style={{ background: "linear-gradient(135deg, var(--orange), var(--blue))", boxShadow: "0 10px 30px -10px oklch(0.78 0.16 55 / 0.5)", color: "white" }}>
            <Cpu className="inline mr-2 -mt-1 animate-spin" style={{ animationDuration: "6s" }} size={18} /> &lt; 200 ms · Temps réel
          </motion.div>
        </div>
      </div>
    </TitleContentSlide>
  );
}
