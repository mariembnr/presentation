import { motion } from "framer-motion";
import type { ReactNode } from "react";

function FloatingParticles({ theme }: { theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  const particles = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    size: 2 + Math.random() * 4,
    dur: 6 + Math.random() * 10,
    delay: Math.random() * 5,
    color: i % 3 === 0 ? "var(--orange)" : i % 3 === 1 ? "var(--blue)" : isDark ? "oklch(0.85 0.12 280)" : "oklch(0.7 0.1 280)",
  }));
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ width: p.size, height: p.size, left: p.x, top: p.y, background: p.color, opacity: isDark ? 0.55 : 0.35 }}
          animate={{ y: [0, -40, 0], opacity: isDark ? [0.3, 0.8, 0.3] : [0.2, 0.6, 0.2] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function GridOverlay({ theme }: { theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  const strokeColor = isDark ? "oklch(0.72 0.13 235 / 0.12)" : "oklch(0.5 0.12 240)";
  const opacity = isDark ? 0.08 : 0.04;
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity }}>
      <defs>
        <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke={strokeColor} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

export function SlideShell({ children, theme = "light" }: { children: ReactNode; theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  const bgGradient = isDark
    ? "radial-gradient(ellipse at 15% 20%, oklch(0.20 0.08 55 / 0.35), transparent 50%), radial-gradient(ellipse at 85% 75%, oklch(0.18 0.10 235 / 0.40), transparent 50%), linear-gradient(160deg, oklch(0.12 0.02 245) 0%, oklch(0.08 0.01 250) 50%, oklch(0.05 0.02 240) 100%)"
    : "radial-gradient(ellipse at 15% 20%, oklch(0.94 0.08 55 / 0.5), transparent 50%), radial-gradient(ellipse at 85% 75%, oklch(0.88 0.10 235 / 0.45), transparent 50%), linear-gradient(160deg, #fdfcf8 0%, #f8f9ff 50%, #fdfcf8 100%)";

  return (
    <div className={`slide-frame ${isDark ? "dark text-white" : ""}`}>
      {/* Deep background */}
      <div className="absolute inset-0" style={{ background: bgGradient }} />

      <GridOverlay theme={theme} />
      <FloatingParticles theme={theme} />

      {/* Top-left corner accent */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle at 0% 0%, oklch(0.75 0.18 55 / 0.35), transparent 60%)"
            : "radial-gradient(circle at 0% 0%, oklch(0.80 0.20 45 / 0.45), transparent 60%)",
          filter: "blur(60px)"
        }}
      />
      {/* Bottom-right corner accent */}
      <div className="absolute bottom-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle at 100% 100%, oklch(0.68 0.18 235 / 0.35), transparent 60%)"
            : "radial-gradient(circle at 100% 100%, oklch(0.70 0.18 235 / 0.40), transparent 60%)",
          filter: "blur(70px)"
        }}
      />
      {/* Center glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at 50% 50%, oklch(0.75 0.15 235 / 0.12), transparent 65%)"
            : "radial-gradient(ellipse at 50% 50%, oklch(0.98 0.04 80 / 0.3), transparent 65%)"
        }}
      />

      {/* Decorative 3D ring — top right */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: -120,
          right: -120,
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: isDark ? "2px solid oklch(0.72 0.13 235 / 0.28)" : "2px solid oklch(0.72 0.13 235 / 0.18)",
          transform: "rotateX(60deg) rotateZ(20deg)"
        }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      {/* Decorative 3D ring — bottom left */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: -80,
          left: -80,
          width: 380,
          height: 380,
          borderRadius: "50%",
          border: isDark ? "1.5px solid oklch(0.78 0.16 55 / 0.25)" : "1.5px solid oklch(0.78 0.16 55 / 0.15)",
          transform: "rotateX(55deg) rotateZ(-15deg)"
        }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-full"
        style={{ zIndex: 1 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
