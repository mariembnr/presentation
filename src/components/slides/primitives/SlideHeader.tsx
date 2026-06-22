import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SlideHeader({ kicker, title }: { kicker?: string; title: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="shrink-0 mb-3"
    >
      {kicker && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="slide-kicker mb-2 flex items-center gap-3"
        >
          <div className="w-8 h-[3px] rounded-full" style={{ background: "var(--orange)" }} />
          {kicker}
        </motion.div>
      )}
      <h2 className="slide-title max-w-[1500px] text-[64px]">{title}</h2>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 180 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="h-[4px] mt-4 rounded-full"
        style={{
          background: "linear-gradient(90deg, var(--orange), var(--blue))",
          boxShadow: "0 0 16px oklch(0.78 0.16 55 / 0.5)",
        }}
      />
    </motion.div>
  );
}
