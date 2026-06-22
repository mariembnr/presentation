import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Users, Database, Cpu, Network, BarChart3, MessageSquare
} from "lucide-react";

const BC_ITEMS = [
  { label: "CRM", sub: "Gestion relation client & facturation", color: "#5DA9FF", icon: Users },
  { label: "Intégration SI", sub: "Personnalisation & intégration systèmes", color: "#FFB66E", icon: Database },
  { label: "Conseil", sub: "Conseil métier & technique", color: "#7CC6FF", icon: Cpu },
  { label: "Télécom", sub: "Solutions opérateurs télécoms", color: "#FF9B9B", icon: Network },
  { label: "Support", sub: "Maintenance & formation clients", color: "#B39DFF", icon: BarChart3 },
  { label: "Customer Care", sub: "Support & billing clients", color: "#54D1A6", icon: MessageSquare },
];

export function BillComSlide() {
  const CX = 760;
  const CY = 350;
  const LOGO_R = 250;
  const CARD_EDGE_X = 400;

  return (
    <TitleContentSlide kicker="Organisme d'accueil" title={<>BillCom Consulting : <span className="text-gradient-orange">expertise télécom & intégration</span></>}>
      <div className="relative w-full" style={{ height: 720, overflow: "hidden" }}>

        {/* Ambient glow */}
        <div className="absolute pointer-events-none" style={{
          left: "50%", top: "50%", width: 700, height: 700,
          marginLeft: -350, marginTop: -350, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(93,169,255,0.1) 0%, rgba(255,182,110,0.08) 50%, transparent 75%)",
          filter: "blur(60px)",
        }} />

        {/* Center: Spinning logo and core identity */}
        <div className="absolute" style={{ left: "50%", top: "50%", marginLeft: -250, marginTop: -250, width: 500, height: 500, zIndex: 10 }}>
          <motion.img
            src="/logo-spinner.png"
            alt="BillCom Consulting"
            style={{ width: 500, height: 500, objectFit: "contain", position: "absolute", inset: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute flex flex-col items-center justify-center pointer-events-none" style={{ inset: 0 }}>
            <div className="text-center">
              <div className="font-black leading-none text-[52px]" style={{ background: "linear-gradient(135deg,#FFB66E,#5DA9FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                BillCom
              </div>
              <div className="font-extrabold tracking-[0.2em] uppercase mt-1 text-[16px] text-slate-800">
                Consulting
              </div>
              <div className="h-0.5 w-16 mx-auto mt-2 rounded bg-gradient-to-r from-orange-300 to-blue-300" />
            </div>
          </div>
        </div>

        {/* Left Cards */}
        <div className="absolute flex flex-col justify-center gap-6" style={{ left: 0, top: 0, bottom: 0, width: CARD_EDGE_X }}>
          {BC_ITEMS.slice(0, 3).map((d, pos) => {
            const I = d.icon;
            return (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + pos * 0.15, type: "spring", stiffness: 90 }}
                whileHover={{ scale: 1.03 }}
                className="relative rounded-2xl p-5 bg-white border border-slate-100 shadow-md overflow-hidden flex gap-4 items-center"
                style={{ borderLeft: `6px solid ${d.color}` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${d.color}15` }}>
                  <I size={24} style={{ color: d.color }} />
                </div>
                <div>
                  <div className="font-black text-[20px]" style={{ color: "#0F172A" }}>{d.label}</div>
                  <div className="text-[14px] text-slate-500 font-semibold mt-0.5">{d.sub}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Cards */}
        <div className="absolute flex flex-col justify-center gap-6" style={{ right: 0, top: 0, bottom: 0, width: CARD_EDGE_X }}>
          {BC_ITEMS.slice(3, 6).map((d, pos) => {
            const I = d.icon;
            return (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + pos * 0.15, type: "spring", stiffness: 90 }}
                whileHover={{ scale: 1.03 }}
                className="relative rounded-2xl p-5 bg-white border border-slate-100 shadow-md overflow-hidden flex gap-4 items-center"
                style={{ borderLeft: `6px solid ${d.color}` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${d.color}15` }}>
                  <I size={24} style={{ color: d.color }} />
                </div>
                <div>
                  <div className="font-black text-[20px]" style={{ color: "#0F172A" }}>{d.label}</div>
                  <div className="text-[14px] text-slate-500 font-semibold mt-0.5">{d.sub}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* SVG connectors */}
        <svg className="absolute inset-0 pointer-events-none" style={{ width: "100%", height: "100%", zIndex: 5 }} viewBox="0 0 1520 720">
          {BC_ITEMS.map((d, idx) => {
            const isLeft = idx < 3;
            const pos = idx % 3;
            const cardCY = 720 * (pos + 1) / 4;
            const logoX = isLeft ? CX - 130 : CX + 130;
            const cardX = isLeft ? CARD_EDGE_X : 1520 - CARD_EDGE_X;
            return (
              <g key={`con-${idx}`}>
                <motion.path
                  d={`M ${cardX} ${cardCY} C ${isLeft ? cardX + 100 : cardX - 100} ${cardCY}, ${isLeft ? logoX - 100 : logoX + 100} ${CY}, ${logoX} ${CY}`}
                  fill="none" stroke={d.color} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.3"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1 }}
                />
                <motion.circle
                  r="4" fill={d.color} style={{ filter: `drop-shadow(0 0 4px ${d.color})` }}
                  animate={{
                    cx: isLeft ? [cardX, logoX] : [logoX, cardX],
                    cy: isLeft ? [cardCY, CY] : [CY, cardCY],
                    opacity: [0, 1, 0]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.4, ease: "easeInOut" }}
                />
              </g>
            );
          })}
        </svg>

      </div>
    </TitleContentSlide>
  );
}