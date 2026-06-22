import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Users,
  Star,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Zap,
  Brain,
  BarChart2,
  Bot,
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
const kpiCards = [
  { label: "Clients suivis", value: "247", icon: Users, color: BLUE },
  { label: "Recommandations", value: "18", icon: Star, color: ORANGE },
  {
    label: "Revenu mensuel",
    value: "24.5k DT",
    icon: TrendingUp,
    color: GREEN,
  },
  { label: "Churn Élevé", value: "5", icon: AlertTriangle, color: RED },
];

const weeklyRevenue = [40, 65, 52, 78, 60, 88, 72];
const weekDays = ["L", "Ma", "Me", "J", "V", "S", "D"];
const maxBar = Math.max(...weeklyRevenue);

const nboRecs = [
  {
    client: "Ahmed M.",
    offer: "Forfait 5G Premium",
    score: 84,
    revenue: "45 DT/mois",
    peak: true,
  },
  {
    client: "Fatma B.",
    offer: "Pack Data Illimité",
    score: 71,
    revenue: "29 DT/mois",
    peak: false,
  },
];

const featureCards = [
  {
    icon: BarChart2,
    label: "KPI temps réel",
    desc: "Clients, revenus, churn en live",
    color: BLUE,
  },
  {
    icon: Brain,
    label: "NBO IA",
    desc: "Recommandations XGBoost personnalisées",
    color: ORANGE,
  },
  {
    icon: AlertTriangle,
    label: "Alertes Churn",
    desc: "Priorités de rétention automatiques",
    color: RED,
  },
  {
    icon: Bot,
    label: "CTI Assist",
    desc: "Réponses CRM < 200 ms",
    color: PURPLE,
  },
];

/* ─── Component ─────────────────────────────────────────────────────── */
export function InterfaceAgentSlide() {
  return (
    <TitleContentSlide
      kicker="Démonstration"
      title="Interface Agent — Tableau de bord & Recommandations NBO"
      layoutVariant="dashboard"
    >
      <div className="flex flex-col gap-4 h-full min-h-0 overflow-hidden">
        {/* ── Browser mockup ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="flex-1 min-h-0 rounded-2xl overflow-hidden"
          style={{
            boxShadow:
              "0 32px 80px -20px rgba(0,0,0,0.20), 0 0 0 1px rgba(255,255,255,0.85) inset",
            border: "1.5px solid rgba(0,0,0,0.07)",
          }}
        >
          {/* Chrome bar */}
          <div className="h-9 bg-[#e9e9e9] flex items-center px-4 gap-3 border-b border-[#d2d2d2] shrink-0">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex-1 bg-white rounded-md px-3 h-5 flex items-center gap-2 text-[10px] text-slate-400 font-mono">
              <span className="text-green-500 text-[9px]">🔒</span>
              cci.billcom.tn/agent/dashboard
            </div>
            <span className="text-[10px] font-bold text-slate-400">
              CCI Platform v2.1
            </span>
          </div>

          {/* 3 panels */}
          <div className="grid grid-cols-3 h-[calc(100%-36px)] bg-slate-50">
            {/* ── Panel 1 · Dashboard ─────────────────────────────── */}
            <div className="border-r border-slate-200 bg-white flex flex-col overflow-hidden">
              {/* Nav */}
              <div className="h-8 bg-gradient-to-r from-slate-900 to-slate-800 flex items-center px-3 gap-2 shrink-0">
                <div
                  className="w-4 h-4 rounded-full shrink-0"
                  style={{ background: ORANGE }}
                />
                <span className="text-white text-[10px] font-black tracking-wider">
                  CCI Agent
                </span>
                <div className="ml-auto flex gap-1">
                  {["Dashboard", "NBO", "Clients"].map((item) => (
                    <div
                      key={item}
                      className="text-[8px] text-slate-400 px-1.5 py-0.5 rounded hover:bg-white/10 cursor-pointer"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-hidden p-3 flex flex-col gap-2.5">
                {/* Greeting */}
                <div className="text-[10px] font-black text-slate-700">
                  Bonjour, Ahmed Trabelsi 👋
                </div>

                {/* KPI mini-grid */}
                <div className="grid grid-cols-2 gap-1.5">
                  {kpiCards.map((kpi, i) => {
                    const Icon = kpi.icon;
                    return (
                      <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: 0.45 + i * 0.08,
                          type: "spring",
                          stiffness: 160,
                        }}
                        className="rounded-xl p-2 border"
                        style={{
                          background: `${kpi.color}09`,
                          borderColor: `${kpi.color}25`,
                        }}
                      >
                        <div className="flex items-center gap-1 mb-0.5">
                          <Icon size={9} style={{ color: kpi.color }} />
                          <span className="text-[7px] text-slate-500 font-bold truncate">
                            {kpi.label}
                          </span>
                        </div>
                        <div
                          className="text-[15px] font-black leading-none"
                          style={{ color: kpi.color }}
                        >
                          {kpi.value}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mini bar chart */}
                <div className="rounded-xl bg-slate-50 p-2 border border-slate-100">
                  <div className="text-[7px] font-bold text-slate-500 mb-1.5">
                    Revenus hebdo (DT)
                  </div>
                  <div
                    className="flex items-end gap-0.5"
                    style={{ height: 36 }}
                  >
                    {weeklyRevenue.map((val, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-sm"
                        style={{ background: i === 5 ? ORANGE : `${ORANGE}50` }}
                        initial={{ height: 0 }}
                        animate={{ height: `${(val / maxBar) * 100}%` }}
                        transition={{
                          delay: 0.65 + i * 0.06,
                          duration: 0.35,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-0.5">
                    {weekDays.map((d) => (
                      <span
                        key={d}
                        className="flex-1 text-center text-[6px] text-slate-400 font-bold"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent activity */}
                <div>
                  <div className="text-[7px] font-black text-slate-400 uppercase tracking-wide mb-1">
                    Activité récente
                  </div>
                  {[
                    {
                      text: "Reco acceptée — Sami T.",
                      time: "2m",
                      color: GREEN,
                    },
                    {
                      text: "Alerte churn — Leila K.",
                      time: "14m",
                      color: RED,
                    },
                    {
                      text: "NBO envoyée — Karim M.",
                      time: "31m",
                      color: BLUE,
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 py-1 border-b border-slate-50 last:border-0"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: item.color }}
                      />
                      <span className="text-[8px] text-slate-600 flex-1 truncate">
                        {item.text}
                      </span>
                      <span className="text-[7px] text-slate-400 shrink-0">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Panel 2 · NBO ───────────────────────────────────── */}
            <div className="border-r border-slate-200 bg-white flex flex-col overflow-hidden">
              {/* Header */}
              <div className="h-8 px-3 border-b border-slate-100 flex items-center gap-2 shrink-0">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: ORANGE }}
                />
                <span className="text-[10px] font-black text-slate-700">
                  Recommandations NBO
                </span>
                <span
                  className="ml-auto text-[8px] px-1.5 py-0.5 rounded-full font-black text-white"
                  style={{ background: ORANGE }}
                >
                  18
                </span>
              </div>

              <div className="flex-1 overflow-hidden p-3 flex flex-col gap-2.5">
                <div className="text-[7px] text-slate-400 font-black uppercase tracking-widest">
                  À traiter aujourd'hui
                </div>

                {nboRecs.map((rec, i) => (
                  <motion.div
                    key={rec.client}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.55 + i * 0.16,
                      type: "spring",
                      stiffness: 140,
                    }}
                    className="rounded-xl border bg-white shadow-sm p-3"
                    style={{
                      borderLeft: `3px solid ${rec.peak ? ORANGE : BLUE}`,
                    }}
                  >
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-[10px] font-black text-slate-800">
                          {rec.client}
                        </div>
                        <div className="text-[8px] text-slate-500 mt-0.5">
                          {rec.offer}
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <div className="text-[6px] text-slate-400 uppercase font-bold">
                          Confiance
                        </div>
                        <div
                          className="text-[16px] font-black leading-none"
                          style={{ color: rec.peak ? GREEN : ORANGE }}
                        >
                          {rec.score}%
                        </div>
                      </div>
                    </div>

                    {/* Score bar */}
                    <div className="w-full h-1 bg-slate-100 rounded-full mb-2.5 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: rec.peak ? GREEN : ORANGE }}
                        initial={{ width: 0 }}
                        animate={{ width: `${rec.score}%` }}
                        transition={{
                          delay: 0.75 + i * 0.16,
                          duration: 0.55,
                          ease: "easeOut",
                        }}
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-bold text-slate-500">
                        💰 {rec.revenue}
                      </span>
                      <div className="flex gap-1">
                        <button
                          className="flex items-center gap-0.5 px-2 py-0.5 rounded-lg text-[7px] font-black text-white"
                          style={{ background: GREEN }}
                        >
                          <CheckCircle size={7} />
                          ACCEPTER
                        </button>
                        <button className="flex items-center gap-0.5 px-2 py-0.5 rounded-lg text-[7px] font-black text-slate-500 bg-slate-100">
                          <XCircle size={7} />
                          REFUSER
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* More */}
                <div className="text-center text-[7px] text-slate-400 py-0.5">
                  + 16 recommandations supplémentaires
                </div>

                {/* Stats footer */}
                <div className="mt-auto grid grid-cols-2 gap-1.5 pt-1">
                  {[
                    { label: "Taux conv.", value: "41.2%", color: GREEN },
                    { label: "Revenu pot.", value: "3.2k DT", color: ORANGE },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg p-1.5 text-center border"
                      style={{
                        background: `${stat.color}08`,
                        borderColor: `${stat.color}20`,
                      }}
                    >
                      <div
                        className="text-[11px] font-black"
                        style={{ color: stat.color }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-[7px] text-slate-400 font-bold">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Panel 3 · CTI Chat ──────────────────────────────── */}
            <div className="bg-slate-950 flex flex-col overflow-hidden">
              {/* Header */}
              <div className="h-8 px-3 border-b border-white/10 flex items-center gap-2 shrink-0">
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ background: GREEN }}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
                <span className="text-[10px] font-black text-white">
                  Assistant CTI
                </span>
                <span className="ml-auto text-[8px] text-emerald-500 font-bold">
                  En ligne
                </span>
              </div>

              <div className="flex-1 overflow-hidden p-3 flex flex-col gap-2">
                <div className="text-[6px] text-slate-600 text-center font-bold uppercase tracking-widest">
                  Interrogation CRM en langage naturel
                </div>

                {/* User message 1 */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="self-end max-w-[85%]"
                >
                  <div
                    className="rounded-xl rounded-tr-sm px-2.5 py-1.5 text-[8px] font-semibold text-white"
                    style={{ background: BLUE }}
                  >
                    Quel est le risque de churn de ce client ?
                  </div>
                  <div className="text-[6px] text-slate-600 text-right mt-0.5">
                    14:32
                  </div>
                </motion.div>

                {/* AI response 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 }}
                  className="self-start max-w-[92%]"
                >
                  <div className="flex items-start gap-1.5">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: `${PURPLE}30`,
                        border: `1px solid ${PURPLE}50`,
                      }}
                    >
                      <Bot size={9} style={{ color: PURPLE }} />
                    </div>
                    <div>
                      <div className="rounded-xl rounded-tl-sm px-2.5 py-2 text-white bg-slate-800 border border-white/10">
                        <div
                          className="text-[7px] font-black mb-1"
                          style={{ color: PURPLE }}
                        >
                          Score XGBoost Churn
                        </div>
                        <div className="font-mono text-[11px] font-black text-emerald-400">
                          0.12 — Risque FAIBLE ✅
                        </div>
                        <div className="text-[6px] text-slate-400 mt-1">
                          Usage stable · 0 réclamation · 18 mois ancienneté
                        </div>
                      </div>
                      <div className="text-[6px] text-slate-600 mt-0.5 flex gap-1.5 items-center">
                        <span>CTI</span>
                        <span>·</span>
                        <span className="text-emerald-600 font-bold">
                          143 ms
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* User message 2 */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                  className="self-end max-w-[85%]"
                >
                  <div
                    className="rounded-xl rounded-tr-sm px-2.5 py-1.5 text-[8px] font-semibold text-white"
                    style={{ background: BLUE }}
                  >
                    Quelle offre recommander à Leila K. ?
                  </div>
                  <div className="text-[6px] text-slate-600 text-right mt-0.5">
                    14:34
                  </div>
                </motion.div>

                {/* AI response 2 */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.7 }}
                  className="self-start max-w-[92%]"
                >
                  <div className="flex items-start gap-1.5">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: `${PURPLE}30`,
                        border: `1px solid ${PURPLE}50`,
                      }}
                    >
                      <Bot size={9} style={{ color: PURPLE }} />
                    </div>
                    <div className="rounded-xl rounded-tl-sm px-2.5 py-2 text-white bg-slate-800 border border-white/10">
                      <div
                        className="text-[7px] font-black mb-1"
                        style={{ color: ORANGE }}
                      >
                        NBO Recommandation
                      </div>
                      <div className="font-mono text-[10px] font-black text-amber-300">
                        Pack 4G+ · Score 78%
                      </div>
                      <div className="text-[6px] text-slate-400 mt-1">
                        Churn modéré · Offre de rétention prioritaire
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Input bar */}
              <div className="p-2 border-t border-white/10 shrink-0">
                <div className="flex items-center gap-1.5 bg-slate-800 rounded-lg px-2.5 py-1.5 border border-white/10">
                  <span className="text-[8px] text-slate-500 flex-1">
                    Posez votre question CRM...
                  </span>
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: BLUE }}
                  >
                    <Zap size={9} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── 4 Feature cards ──────────────────────────────────────── */}
        <div className="grid grid-cols-4 gap-3 shrink-0">
          {featureCards.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.9 + i * 0.1,
                  type: "spring",
                  stiffness: 150,
                }}
                whileHover={{ y: -3 }}
                className="rounded-2xl p-3 flex items-center gap-3 cursor-default"
                style={card3d(feat.color)}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${feat.color}15` }}
                >
                  <Icon size={18} style={{ color: feat.color }} />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-black text-slate-800 truncate">
                    {feat.label}
                  </div>
                  <div className="text-[10px] text-slate-500 leading-tight">
                    {feat.desc}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </TitleContentSlide>
  );
}
