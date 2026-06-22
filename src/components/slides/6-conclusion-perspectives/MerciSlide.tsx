import { motion } from "framer-motion";
import { SlideShell } from "../shared/SlideShell";

export function MerciSlide() {
  return (
    <SlideShell theme="light">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            background: "radial-gradient(circle, oklch(0.78 0.16 55 / 0.2), transparent 60%)",
            left: "10%",
            top: "10%",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 500,
            height: 500,
            background: "radial-gradient(circle, oklch(0.72 0.13 235 / 0.2), transparent 60%)",
            right: "10%",
            bottom: "10%",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <motion.h1
            className="text-[160px] font-black leading-tight"
            style={{
              background: "linear-gradient(135deg, #f59e0b, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            Merci !
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 400 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="h-2 mx-auto mt-8 rounded-full"
            style={{
              background: "linear-gradient(90deg, #f59e0b, #3b82f6)",
              boxShadow: "0 0 40px oklch(0.78 0.16 55 / 0.5)",
            }}
          />
        </motion.div>
      </div>
    </SlideShell>
  );
}
