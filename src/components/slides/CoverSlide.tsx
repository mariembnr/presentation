import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SlideShell } from "./shared/SlideShell";
import {
  Code,
  Database,
  BrainCircuit,
  Cloud,
  Network,
  Wifi,
  Cpu,
  Sparkles,
  Layers,
  MessageSquareCode,
} from "lucide-react";

// React logo spinning SVG
function ReactLogoSvg({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-11.5 -10.23174 23 20.46348"
      className="animate-spin"
      style={{ animationDuration: "12s" }}
    >
      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1.2" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

// Helper component for floating icons with mouse parallax
interface FloatingIconProps {
  icon?: any;
  isReactLogo?: boolean;
  size: number;
  color: string;
  initialX: string | number;
  initialY: string | number;
  floatDur: number;
  delay: number;
  mousePos: { x: number; y: number };
  factor: number;
}

function FloatingTechIcon({
  icon: Icon,
  isReactLogo = false,
  size,
  color,
  initialX,
  initialY,
  floatDur,
  delay,
  mousePos,
  factor,
}: FloatingIconProps) {
  return (
    <motion.div
      className="absolute pointer-events-none z-10"
      style={{
        left: initialX,
        top: initialY,
      }}
      animate={{
        y: [0, -24, 0],
        x: [0, 10, 0],
        rotate: [0, 8, -8, 0],
      }}
      transition={{
        duration: floatDur,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <motion.div
                style={{
                  x: mousePos.x * factor,
                  y: mousePos.y * factor,
                  color,
                  filter: `drop-shadow(0 0 16px ${color}99)`,
                }}
                transition={{ type: "spring", stiffness: 35, damping: 18 }}
              >
                {isReactLogo ? <ReactLogoSvg size={size} /> : <Icon size={size} />}
              </motion.div>
    </motion.div>
  );
}

export function CoverSlide() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const techIcons = [
    { isReactLogo: true, size: 70, color: "#61dafb", initialX: "15%", initialY: "20%", floatDur: 10, delay: 0, factor: 35 },
    { icon: Code, size: 55, color: "var(--orange)", initialX: "82%", initialY: "18%", floatDur: 12, delay: 1, factor: -25 },
    { icon: Database, size: 60, color: "var(--blue)", initialX: "10%", initialY: "72%", floatDur: 8, delay: 2, factor: 40 },
    { icon: BrainCircuit, size: 80, color: "#8b5cf6", initialX: "88%", initialY: "65%", floatDur: 14, delay: 0.5, factor: -30 },
    { icon: Cloud, size: 58, color: "#38bdf8", initialX: "72%", initialY: "12%", floatDur: 16, delay: 1.5, factor: 20 },
    { icon: Network, size: 48, color: "var(--orange)", initialX: "28%", initialY: "14%", floatDur: 9, delay: 3, factor: -45 },
    { icon: Wifi, size: 50, color: "var(--blue)", initialX: "80%", initialY: "48%", floatDur: 11, delay: 2.5, factor: 15 },
    { icon: Cpu, size: 55, color: "#eab308", initialX: "22%", initialY: "78%", floatDur: 13, delay: 0.8, factor: -15 },
    { icon: Sparkles, size: 45, color: "#f43f5e", initialX: "5%", initialY: "45%", floatDur: 7, delay: 1.2, factor: 30 },
    { icon: MessageSquareCode, size: 50, color: "#10b981", initialX: "90%", initialY: "35%", floatDur: 10, delay: 2.2, factor: -20 },
  ];

  return (
    <SlideShell theme="light">
      {/* Logos */}
        <div className="absolute top-12 left-16 z-20 flex items-center gap-6">
          <div className="px-6 py-4 flex items-center justify-center">
            <img src="/pt.png" alt="Logo Université" style={{ width: 150, height: 75, objectFit: "contain" }} />
          </div>
        </div>
        <div className="absolute top-12 right-16 z-20 flex items-center gap-6">
          <div className="px-6 py-4 flex items-center justify-center">
            <img src="/bc.png" alt="Logo BillCom" style={{ width: 220, height: 95, objectFit: "contain" }} />
          </div>
        </div>

      {/* Professional background gradient animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute"
          style={{
            top: "10%",
            left: "10%",
            width: 500,
            height: 500,
            background: "radial-gradient(circle, oklch(0.78 0.16 55 / 0.18), transparent 60%)",
            borderRadius: "50%",
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute"
          style={{
            bottom: "15%",
            right: "15%",
            width: 450,
            height: 450,
            background: "radial-gradient(circle, oklch(0.72 0.13 235 / 0.18), transparent 60%)",
            borderRadius: "50%",
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -20, 0],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Floating tech icons layer */}
      {techIcons.map((ti, index) => (
        <FloatingTechIcon key={index} {...ti} mousePos={mousePos} />
      ))}

      {/* Main presentation content */}
        <div className="relative w-full h-full flex flex-col items-center justify-center px-40 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header kicker */}
            <motion.div className="slide-kicker mb-8 flex items-center justify-center gap-4 text-gradient-orange tracking-[0.25em] font-bold text-[24px]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-[3px] rounded-full"
                style={{ background: "linear-gradient(90deg, transparent, var(--orange))" }}
              />
              <span>MÉMOIRE DE PROJET DE FIN D'ÉTUDES</span>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-[3px] rounded-full"
                style={{ background: "linear-gradient(90deg, var(--blue), transparent)" }}
              />
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="slide-title max-w-[1550px] leading-[1.1] font-extrabold text-[84px] tracking-tight"
              style={{ color: "#0f172a" }}
            >
              Conception et réalisation d'une plateforme d'assistance client et recommandation de base sur l'
              <span className="text-gradient-orange">IA</span>
            </motion.h1>

            {/* Project Kicker / Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 text-[54px] font-bold tracking-wide"
            >
              <motion.span
                className="text-gradient-blue"
                animate={{
                  textShadow: [
                    "0 0 0px transparent",
                    "0 0 20px oklch(0.72 0.13 235 / 0.5)",
                    "0 0 0px transparent",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                « Conseiller Client Intelligent — CCI »
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Separator Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="mt-12 h-[3px] w-[700px] rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, var(--orange), var(--blue), transparent)",
              boxShadow: "0 0 25px oklch(0.78 0.16 55 / 0.5)",
            }}
          />

          {/* Presenter & Supervisors information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3 }}
            className="mt-16 grid grid-cols-2 gap-20 text-[26px]"
          >
            {/* Presenter Card */}
            <motion.div
              className="text-left bg-white border border-slate-200 px-10 py-8 rounded-[24px] backdrop-blur-md relative overflow-hidden flex flex-col justify-between shadow-2xl"
              style={{ borderLeft: "6px solid var(--blue)" }}
              whileHover={{ scale: 1.03, borderColor: "var(--blue)" }}
              transition={{ duration: 0.2 }}
            >
              <div className="absolute -right-8 -bottom-8 w-28 h-28 rounded-full opacity-10" style={{ background: "var(--blue)" }} />
              <div>
                <div className="slide-kicker text-[color:var(--blue)] text-[18px] tracking-widest font-bold mb-3">Élaboré par</div>
                <div className="text-[36px] font-black leading-tight" style={{ color: "#0f172a" }}>Mariem Ben Rached</div>
              </div>
            </motion.div>

            {/* Supervisors Card */}
            <motion.div
              className="text-left bg-white border border-slate-200 px-10 py-8 rounded-[24px] backdrop-blur-md relative overflow-hidden flex flex-col justify-between shadow-2xl"
              style={{ borderLeft: "6px solid var(--orange)" }}
              whileHover={{ scale: 1.03, borderColor: "var(--orange)" }}
              transition={{ duration: 0.2 }}
            >
              <div className="absolute -right-8 -bottom-8 w-28 h-28 rounded-full opacity-10" style={{ background: "var(--orange)" }} />
              <div>
                <div className="slide-kicker text-[color:var(--orange)] text-[18px] tracking-widest font-bold mb-3">Encadré par</div>
                <div className="text-[28px] font-bold mb-2 flex items-center gap-3" style={{ color: "#0f172a" }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: "var(--orange)" }} />
                  <span>M. Ramzi Mahmoudi</span>
                </div>
                <div className="text-[28px] font-bold flex items-center gap-3" style={{ color: "#0f172a" }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: "var(--orange)" }} />
                  <span>M. Walid Boumiza</span>
                </div>
              </div>
              <div className="text-[18px] mt-4 font-semibold tracking-wide" style={{ color: "#64748b" }}>Encadrement Universitaire &amp; Professionnel</div>
            </motion.div>
          </motion.div>

          {/* Academic Year footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-12 left-0 right-0 text-center tracking-[0.2em] font-semibold text-[18px]"
            style={{ color: "#64748b" }}
          >
            ANNÉE UNIVERSITAIRE 2025-2026
          </motion.div>
        </div>
    </SlideShell>
  );
}
