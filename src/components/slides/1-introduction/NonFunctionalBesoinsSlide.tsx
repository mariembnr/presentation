import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { Shield, Activity, Zap, FileText, Lock } from "lucide-react";

const nonFunctionalNeeds = [
  {
    icon: Shield,
    title: "Sécurité",
    description: "Authentification JWT, contrôle d'accès par rôle, protection CSRF, limitation de débit.",
    color: "var(--orange)"
  },
  {
    icon: FileText,
    title: "Traçabilité",
    description: "Activités, recommandations, statuts, dates de décision, journaux et métriques.",
    color: "var(--blue)"
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Appels API bornés par timeout, cache sur les statistiques, traitements parallélisés.",
    color: "oklch(0.74 0.19 30)"
  },
  {
    icon: Activity,
    title: "Maintenabilité",
    description: "Séparation frontend/backend/ML, tests automatisés, documentation Swagger.",
    color: "#8b5cf6"
  },
  {
    icon: Lock,
    title: "Confidentialité",
    description: "Cloisonnement entre agents et limitation des réponses du CTI selon le rôle.",
    color: "oklch(0.55 0.04 250)"
  }
];

export function NonFunctionalBesoinsSlide() {
  return (
    <TitleContentSlide
      kicker="Cadrage non fonctionnel"
      title="Besoins non fonctionnels"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 h-full items-center justify-center">
        {nonFunctionalNeeds.map((need, index) => {
          const Icon = need.icon;
          return (
            <motion.div
              key={need.title}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: 0.15 * index, 
                type: "spring", 
                stiffness: 90, 
                damping: 12 
              }}
              whileHover={{ 
                scale: 1.15,
                y: -15,
                transition: { duration: 0.3 }
              }}
              className="flex flex-col items-center justify-center h-full"
            >
              {/* Big Icon */}
              <motion.div 
                animate={{ 
                  rotate: [0, 4, -4, 0],
                  y: [0, -5, 0]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4 + index, 
                  ease: "easeInOut" 
                }}
                className="mb-6"
              >
                <Icon 
                  size={100} 
                  style={{ 
                    color: need.color,
                    filter: `drop-shadow(0 10px 20px ${need.color}30)`
                  }}
                />
              </motion.div>

              {/* Title */}
              <h3 
                className="text-3xl font-black text-center"
                style={{ color: need.color }}
              >
                {need.title}
              </h3>
            </motion.div>
          );
        })}
      </div>
    </TitleContentSlide>
  );
}
