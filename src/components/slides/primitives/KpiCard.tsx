import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "./AnimatedReveal";

export function KpiCard({
  label,
  value,
  unit,
  icon: Icon,
  color = "var(--orange)",
  sub,
}: {
  label: string;
  value: string | number;
  unit?: string;
  icon?: LucideIcon;
  color?: string;
  sub?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className="card-premium p-5 flex flex-col gap-2 relative overflow-hidden"
      style={{ borderTop: `4px solid ${color}` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[18px] font-semibold" style={{ color: "var(--ink-soft)" }}>
          {label}
        </span>
        {Icon && <Icon size={22} style={{ color }} />}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-[56px] font-black tabular-nums leading-none" style={{ color }}>
          {value}
        </span>
        {unit && (
          <span className="text-[24px] font-bold" style={{ color: "var(--ink-soft)" }}>
            {unit}
          </span>
        )}
      </div>
      {sub && (
        <span className="text-[16px] font-medium" style={{ color: "var(--ink-soft)" }}>
          {sub}
        </span>
      )}
    </motion.div>
  );
}
