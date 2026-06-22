import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "./AnimatedReveal";

export function PersonaCard({
  title,
  role,
  icon: Icon,
  items,
  color,
}: {
  title: string;
  role: string;
  icon: LucideIcon;
  items: string[];
  color: string;
}) {
  return (
    <motion.div variants={fadeUp} className="card-premium p-6 h-full" style={{ borderLeft: `5px solid ${color}` }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 rounded-xl" style={{ background: `${color}18` }}>
          <Icon size={28} style={{ color }} />
        </div>
        <div>
          <div className="text-[28px] font-bold" style={{ color: "var(--ink)" }}>
            {title}
          </div>
          <div className="text-[18px] font-medium" style={{ color: "var(--ink-soft)" }}>
            {role}
          </div>
        </div>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[20px]" style={{ color: "var(--ink-soft)" }}>
            <span className="mt-2 w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
