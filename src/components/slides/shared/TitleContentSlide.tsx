import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import type { ReactNode } from "react";

export function TitleContentSlide({ kicker, title, children, theme = "light" }: { kicker?: string; title: ReactNode; children: ReactNode; theme?: "light" | "dark" }) {
  return (
    <SlideShell theme={theme}>
      {/* Left depth stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-[10px] pointer-events-none"
        style={{ background: "linear-gradient(180deg, var(--orange), var(--blue))", opacity: 0.7 }} />

      <div className="relative w-full h-full pl-36 pr-24 py-20 flex flex-col">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          {kicker && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="slide-kicker mb-3 flex items-center gap-3"
            >
              <div className="w-8 h-[3px] rounded-full" style={{ background: "var(--orange)" }} />
              {kicker}
            </motion.div>
          )}
          <h2 className="slide-title max-w-[1500px]">{title}</h2>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 180 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="h-[5px] mt-5 rounded-full"
            style={{ background: "linear-gradient(90deg, var(--orange), var(--blue))", boxShadow: "0 0 16px oklch(0.78 0.16 55 / 0.5)" }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="flex-1 mt-6"
        >
          {children}
        </motion.div>
      </div>
    </SlideShell>
  );
}
