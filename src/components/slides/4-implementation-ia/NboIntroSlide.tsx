import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { Lightbulb, ArrowRight } from "lucide-react";

const card3d = (accent: string) => ({
  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,246,240,0.88))",
  border: `1.5px solid ${accent}28`,
  boxShadow: `0 20px 50px -15px ${accent}40, 0 0 0 1px ${accent}10 inset`,
  backdropFilter: "blur(16px)",
});

export function NboIntroSlide() {
  return (
    <TitleContentSlide kicker="Recommandation" title={<>Qu'est-ce que <span className="text-gradient-orange">NBO</span> ?</>}>
      <div className="grid grid-cols-2 gap-16 items-center mt-12 h-[640px]">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 90 }}>
          <div className="text-[44px] font-extrabold text-gradient-orange leading-tight">Next Best Offer</div>
          <div className="text-[26px] text-[color:var(--ink-soft)] mt-8 leading-snug">
            L'offre la plus pertinente pour <strong className="text-[color:var(--ink)]">ce</strong> client,
            à <strong className="text-[color:var(--ink)]">cet</strong> instant précis.
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-10 flex items-center gap-4">
            <ArrowRight size={32} style={{ color: "var(--orange)" }} />
            <span className="text-[22px] text-gradient-mix font-semibold">Décision data-driven, personnalisée</span>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50, rotateY: 20 }} animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 85 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative rounded-3xl p-12 overflow-hidden cursor-pointer shadow-xl"
          style={{ ...card3d("#f59e0b"), borderTop: "5px solid var(--orange)" }}>
          <div className="absolute inset-0 opacity-[0.05]"
            style={{ background: "radial-gradient(circle at 30% 30%, var(--orange), transparent 60%)" }} />
          <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>
            <Lightbulb size={80} style={{ color: "var(--orange)" }} />
          </motion.div>
          <div className="text-[28px] mt-6 font-bold">Décision data-driven</div>
          <div className="text-[20px] text-[color:var(--ink-soft)] mt-3">XGBoost · Score par offre · Top-K personnalisé</div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}