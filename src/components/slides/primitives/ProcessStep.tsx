import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "./AnimatedReveal";

export function ProcessStep({
  number,
  label,
  description,
  icon: Icon,
  color,
  active,
}: {
  number: number;
  label: string;
  description?: string;
  icon: LucideIcon;
  color: string;
  active?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className="card-premium p-4 flex flex-col items-center text-center gap-2 min-w-[140px]"
      style={{
        borderColor: active ? color : undefined,
        boxShadow: active ? `0 0 24px ${color}40` : undefined,
      }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-[18px] font-black text-white"
        style={{ background: color }}
      >
        {number}
      </div>
      <Icon size={24} style={{ color }} />
      <div className="text-[18px] font-bold" style={{ color: "var(--ink)" }}>
        {label}
      </div>
      {description && (
        <div className="text-[14px] font-medium leading-tight" style={{ color: "var(--ink-soft)" }}>
          {description}
        </div>
      )}
    </motion.div>
  );
}
