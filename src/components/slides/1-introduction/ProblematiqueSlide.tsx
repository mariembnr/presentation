import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Layers,
  HelpCircle,
  TrendingDown,
  BarChart3,
  Sparkles,
  Eye,
  ArrowRight,
} from "lucide-react";

const CHALLENGES = [
  {
    icon: Layers,
    number: "01",
    title: "Dispersion",
    desc: "Informations réparties dans plusieurs sources CRM.",
    color: "#FF8C00",
  },
  {
    icon: HelpCircle,
    number: "02",
    title: "Décision",
    desc: "Choix complexe de l’offre la plus pertinente.",
    color: "#1E88E5",
  },
  {
    icon: TrendingDown,
    number: "03",
    title: "Churn",
    desc: "Détection tardive des clients à risque.",
    color: "#8E44AD",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Pilotage",
    desc: "Suivi limité des performances commerciales.",
    color: "#FF8C00",
  },
  {
    icon: Sparkles,
    number: "05",
    title: "Valorisation",
    desc: "Données sous-exploitées malgré leur richesse.",
    color: "#1E88E5",
  },
  {
    icon: Eye,
    number: "06",
    title: "Explicabilité",
    desc: "Difficulté à comprendre les recommandations.",
    color: "#8E44AD",
  },
];

export function ProblematiqueSlide() {
  return (
    <TitleContentSlide
      kicker="Problématique"
    >
      <div className="h-full flex flex-col gap-8 px-2 relative">
        {/* Question box */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-premium p-8 relative overflow-hidden"
          style={{ borderLeft: "6px solid var(--orange)" }}
        >
          <div className="text-[28px] leading-relaxed" style={{ color: "var(--ink)" }}>
            En quelle mesure un moteur <span className="text-gradient-orange font-bold">NBO basé sur XGBoost</span>, intégré à une plateforme CRM et à un assistant conversationnel, améliore-t-il le <span className="font-bold" style={{ color: "var(--blue)" }}>taux de conversion</span> des recommandations commerciales par rapport à une approche basée uniquement sur des règles métier ?
          </div>
          <div 
            className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5"
            style={{ background: "var(--orange)", transform: "translate(30%, -30%)" }}
          />
        </motion.div>

        {/* Stair Challenges */}
        <div className="flex-1 flex items-end justify-center gap-4 relative">

          {CHALLENGES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="relative"
                style={{
                  height: `${220 + index * 60}px`,
                  width: "240px",
                }}
              >
                <div
                  className="h-full rounded-t-[28px] p-6 flex flex-col justify-between border-2"
                  style={{
                    background: `${item.color}12`,
                    borderColor: `${item.color}`,
                    boxShadow:
                      "0 10px 30px rgba(15,23,42,0.08)",
                  }}
                >
                  <div>

                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="text-sm font-black"
                        style={{
                          color: item.color,
                        }}
                      >
                        {item.number}
                      </div>
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: `${item.color}25`,
                        }}
                      >
                        <Icon
                          size={22}
                          color={item.color}
                        />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-2" style={{ color: item.color }}>
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed" style={{ color: `${item.color}CC` }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </TitleContentSlide>
  );
}
