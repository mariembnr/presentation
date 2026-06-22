import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { 
  Brain, 
  Bot, 
  Shield, 
  Zap, 
  TrendingUp, 
  MessageSquare,
  Database,
  ArrowRight,
  Sparkles,
  Target,
  BarChart3
} from "lucide-react";

const CORE_FEATURES = [
  {
    icon: Brain,
    title: "Moteur NBO Hybride",
    subtitle: "Règles métier + XGBoost pour l'hyper-personnalisation",
    color: "var(--orange)",
    delay: 0.2,
    extraIcons: [Sparkles, Target]
  },
  {
    icon: Bot,
    title: "Assistant CTI",
    subtitle: "Conseiller Télécom Intelligent pour assistance en temps réel",
    color: "var(--blue)",
    delay: 0.4,
    extraIcons: [MessageSquare, Sparkles]
  },
  {
    icon: Shield,
    title: "Anticipation de Churn",
    subtitle: "Prédiction proactive des risques de départ",
    color: "var(--violet)",
    delay: 0.6,
    extraIcons: [Shield, BarChart3]
  }
];

export function ObjectifsSlide() {
  return (
    <TitleContentSlide
      kicker="Solution Proposée"
      title={
        <>
          Plateforme <span className="text-gradient-orange">CCI</span>
        </>
      }
    >
      <div className="h-full w-full relative overflow-hidden">
        {/* Background Animated Gradient */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.45, 0.75, 0.45]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="absolute w-[800px] h-[800px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(255,182,110,0.3), transparent 60%)",
              left: "0%",
              top: "5%",
              filter: "blur(120px)"
            }}
          />
          <div
            className="absolute w-[700px] h-[700px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(93,169,255,0.3), transparent 60%)",
              right: "0%",
              bottom: "0%",
              filter: "blur(120px)"
            }}
          />
        </motion.div>

        {/* Main Content: 3 Big Feature Cards Full Width */}
        <div className="h-full w-full flex flex-col justify-center gap-10 relative z-10 px-4">
          {/* Intro Line */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring" }}
            className="text-center max-w-full mx-auto"
          >
            <h3 className="text-lg font-black mb-3 whitespace-nowrap" style={{ color: "var(--ink)" }}>
              <Zap size={28} className="inline-block mr-3" style={{ color: "var(--orange)" }} />
              Transformer les données brutes en <strong>performance commerciale proactive</strong> au sein du secteur des télécommunications
            </h3>
          </motion.div>

          {/* 3 Feature Cards in Grid Full Page */}
          <div className="grid grid-cols-3 gap-8 w-full">
            {CORE_FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              const [ExtraIcon1, ExtraIcon2] = feature.extraIcons;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: feature.delay, type: "spring", duration: 0.8 }}
                  whileHover={{ scale: 1.1, y: -12 }}
                  className="card-premium p-6 flex flex-col items-center text-center bg-white shadow-2xl w-full"
                  style={{
                    borderTop: `6px solid ${feature.color}`,
                    borderRadius: "24px",
                    minHeight: "320px"
                  }}
                >
                  {/* Animated Icon Container */}
                  <motion.div
                    animate={{
                      y: [0, -12, 0],
                      rotate: [0, 3, 0, -3, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
                    className="w-24 h-24 rounded-[1.5rem] flex items-center justify-center mb-6 relative"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}40, ${feature.color}15)`,
                      boxShadow: `0 0 40px ${feature.color}50`
                    }}
                  >
                    <Icon size={56} style={{ color: feature.color }} />
                    {/* Floating Extra Icons */}
                    <motion.div
                      className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.2, ease: "easeInOut" }}
                    >
                      <ExtraIcon1 size={20} style={{ color: feature.color }} />
                    </motion.div>
                    <motion.div
                      className="absolute -bottom-3 -left-3 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg"
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.4, ease: "easeInOut" }}
                    >
                      <ExtraIcon2 size={20} style={{ color: feature.color }} />
                    </motion.div>
                  </motion.div>

                  {/* Title & Subtitle */}
                  <h4 className="text-2xl font-black mb-3" style={{ color: "var(--ink)" }}>
                    {feature.title}
                  </h4>
                  <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                    {feature.subtitle}
                  </p>

                  {/* Decorative Bottom Line */}
                  <div
                    className="w-24 h-1.5 rounded-full mt-6"
                    style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Flow Illustration (Full Width) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, type: "spring" }}
            className="flex items-center justify-center gap-8 w-full"
          >
            {[
              { Icon: Database, label: "Données brutes", color: "var(--blue)" },
              { Icon: Brain, label: "Intelligence Artificielle", color: "var(--orange)" },
              { Icon: TrendingUp, label: "Performance commerciale", color: "var(--violet)" }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-3"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
              >
                <div
                  className="w-20 h-20 rounded-[1.5rem] flex items-center justify-center bg-white shadow-xl"
                  style={{
                    border: `3px solid ${item.color}`,
                    background: `linear-gradient(135deg, ${item.color}20, white)`
                  }}
                >
                  <item.Icon size={40} style={{ color: item.color }} />
                </div>
                <span className="text-[15px] font-bold" style={{ color: "var(--ink)" }}>
                  {item.label}
                </span>
                {i < 2 && (
                  <ArrowRight
                    size={32}
                    className="absolute -right-12 top-8"
                    style={{ color: "var(--ink-soft)" }}
                  />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </TitleContentSlide>
  );
}
