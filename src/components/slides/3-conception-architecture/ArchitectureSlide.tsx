import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";

export function ArchitectureSlide() {
  return (
    <TitleContentSlide
      kicker="Architecture"
      title={
        <>
          Architecture <span className="text-gradient-orange">modulaire & évolutive</span>
        </>
      }
    >
      <div className="mt-4 h-[700px] flex flex-col items-center justify-center">
        <motion.img
          initial={{ opacity:0, scale:0.9 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ duration:0.8 }}
          src="/archi.png"
          alt="Architecture"
          className="h-full w-full object-contain shadow-2xl rounded-3xl"
        />
      </div>
    </TitleContentSlide>
  );
}
