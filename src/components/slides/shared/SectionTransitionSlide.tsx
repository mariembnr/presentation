import { motion } from "framer-motion";
import {
  Briefcase,
  Search,
  Wrench,
  BrainCircuit,
  BarChart3,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { SlideShell } from "./SlideShell";
import { wipeLeft } from "../primitives/AnimatedReveal";

const VARIANTS: Record<
  string,
  { accent: string; icon: LucideIcon; kicker: string; subtitle: string }
> = {
  "01": {
    accent: "#f59e0b",
    icon: Briefcase,
    kicker: "Phase 01 · CRISP-DM",
    subtitle: "Compréhension Métier",
  },
  "02": {
    accent: "#3b82f6",
    icon: Search,
    kicker: "Phase 02 · CRISP-DM",
    subtitle: "Compréhension des Données",
  },
  "03": {
    accent: "#f59e0b",
    icon: Wrench,
    kicker: "Phase 03 · CRISP-DM",
    subtitle: "Préparation des Données",
  },
  "04": {
    accent: "#8b5cf6",
    icon: BrainCircuit,
    kicker: "Phase 04 · CRISP-DM",
    subtitle: "Modélisation",
  },
  "05": {
    accent: "#3b82f6",
    icon: BarChart3,
    kicker: "Phase 05 · CRISP-DM",
    subtitle: "Évaluation",
  },
  "06": {
    accent: "#f59e0b",
    icon: Rocket,
    kicker: "Phase 06 · CRISP-DM",
    subtitle: "Déploiement",
  },
};

export function SectionTransitionSlide({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  const variant = VARIANTS[number] ?? VARIANTS["01"];
  const Icon = variant.icon;

  return (
    <SlideShell theme="dark">
      {/* Sophisticated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 20% 30%, ${variant.accent}15 0%, transparent 50%),
                        radial-gradient(ellipse at 80% 70%, ${variant.accent}10 0%, transparent 50%),
                        linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.8) 100%)`
          }}
        />
        {/* Animated particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 600,
              height: 600,
              left: `${20 + i * 30}%`,
              top: `${10 + i * 25}%`,
              background: `radial-gradient(circle, ${variant.accent}08, transparent 70%)`,
              filter: "blur(80px)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Premium top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${variant.accent}60, transparent)` }} />
      
      {/* Elegant phase number badge */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-16 left-16 flex items-center gap-4"
      >
        <div 
          className="w-[80px] h-[80px] rounded-2xl flex items-center justify-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${variant.accent}20, ${variant.accent}10)`,
            border: `1.5px solid ${variant.accent}40`,
            boxShadow: `0 4px 24px ${variant.accent}20`
          }}
        >
          <span className="text-[36px] font-black" style={{ color: variant.accent }}>0{number}</span>
          <div 
            className="absolute inset-0 opacity-30"
            style={{ background: `linear-gradient(45deg, transparent 30%, ${variant.accent}20 50%, transparent 70%)` }}
          />
        </div>
      </motion.div>

      {/* Main content area */}
      <div className="relative w-full h-full flex flex-col items-center justify-center px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center space-y-8 max-w-[1200px]"
        >
          {/* Phase label */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-[2px] w-20" style={{ background: `linear-gradient(90deg, transparent, ${variant.accent})` }} />
            <span 
              className="text-[18px] font-semibold tracking-[0.3em] uppercase"
              style={{ color: variant.accent }}
            >
              {variant.kicker}
            </span>
            <div className="h-[2px] w-20" style={{ background: `linear-gradient(90deg, ${variant.accent}, transparent)` }} />
          </div>

          {/* Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center"
          >
            <div 
              className="w-[100px] h-[100px] rounded-3xl flex items-center justify-center relative"
              style={{
                background: `linear-gradient(135deg, ${variant.accent}15, ${variant.accent}08)`,
                border: `2px solid ${variant.accent}30`,
                boxShadow: `0 8px 32px ${variant.accent}25, inset 0 1px 0 rgba(255,255,255,0.1)`
              }}
            >
              <Icon size={56} style={{ color: variant.accent }} strokeWidth={2} />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[clamp(70px,7vw,110px)] font-black text-white leading-[1.1] tracking-tight px-8"
            style={{
              textShadow: `0 2px 40px rgba(0,0,0,0.5), 0 0 80px ${variant.accent}15`,
              letterSpacing: "-0.02em"
            }}
          >
            {title || variant.subtitle}
          </motion.h1>

          {/* Accent bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex justify-center pt-4"
          >
            <div 
              className="h-[4px] w-[200px] rounded-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${variant.accent}, transparent)`,
                boxShadow: `0 0 20px ${variant.accent}50`
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: i === parseInt(number) - 1 ? 40 : 8,
              height: 8,
              background: i === parseInt(number) - 1 ? variant.accent : 'rgba(255,255,255,0.2)',
              boxShadow: i === parseInt(number) - 1 ? `0 0 12px ${variant.accent}60` : 'none'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.05 }}
          />
        ))}
      </div>

      {/* Premium bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${variant.accent}40, transparent)` }} />
    </SlideShell>
  );
}
