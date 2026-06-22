import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "./AnimatedReveal";

export function ComparisonPanel({
  title,
  subtitle,
  icon: Icon,
  color,
  variant = "left",
}: {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  variant?: "left" | "right";
}) {
  return (
    <motion.div
      variants={fadeUp}
      className="card-premium p-6 flex flex-col items-center text-center h-full justify-center"
      style={{
        background: variant === "left" ? `linear-gradient(135deg, ${color}12, transparent)` : `linear-gradient(225deg, ${color}12, transparent)`,
        borderColor: `${color}40`,
      }}
    >
      <div className="p-4 rounded-2xl mb-4" style={{ background: `${color}20` }}>
        <Icon size={36} style={{ color }} />
      </div>
      <div className="text-[28px] font-bold mb-2" style={{ color: "var(--ink)" }}>
        {title}
      </div>
      <div className="text-[20px] font-medium" style={{ color: "var(--ink-soft)" }}>
        {subtitle}
      </div>
    </motion.div>
  );
}
