import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import { User, Users, LineChart, TrendingUp, Eye, Target, CheckCircle2 } from "lucide-react";
import { StaggerGroup, fadeUp } from "../primitives/AnimatedReveal";

const AGENT_POINTS = [
  "Espace opérationnel dédié",
  "Suivi personnalisé des clients",
  "Consultation des recommandations NBO",
  "Identification des priorités churn",
  "Mesure des indicateurs personnels"
];

const ADMIN_POINTS = [
  "Vision globale sur l’activité des agents",
  "Analyse des segments clients",
  "Suivi des revenus et conversions",
  "Visualisation des recommandations acceptées",
  "Pilotage de la performance de l’équipe"
];

function ProfileCard({ 
  title, 
  subtitle, 
  icon: Icon, 
  color, 
  points 
}: { 
  title: string, 
  subtitle: string, 
  icon: any, 
  color: string, 
  points: string[] 
}) {
  return (
    <motion.div 
      variants={fadeUp}
      className="card-premium p-6 h-full"
      style={{ 
        background: `linear-gradient(135deg, ${color}08, transparent)`, 
        borderLeft: `5px solid ${color}` 
      }}
    >
      <div className="flex items-center gap-4 mb-6">
        <div 
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          <Icon size={32} style={{ color }} />
        </div>
        <div>
          <h3 className="text-[26px] font-black" style={{ color: "var(--ink)" }}>{title}</h3>
          <p className="text-[16px]" style={{ color: "var(--ink-soft)" }}>{subtitle}</p>
        </div>
      </div>

      <ul className="space-y-3">
        {points.map((point, i) => (
          <motion.li 
            key={i}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            <CheckCircle2 size={20} style={{ color }} />
            <span className="text-[17px] font-medium" style={{ color: "var(--ink)" }}>
              {point}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function ImpactBusinessSlide() {
  return (
    <TitleContentSlide
      kicker="Solution Proposée"
      title={
        <>
          Plateforme d’aide à la décision <span className="text-gradient-orange">orientée usage</span>
        </>
      }
      layoutVariant="split"
    >
      <div className="h-full flex flex-col gap-5">
        <StaggerGroup className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          <ProfileCard 
            title="Pour l'Agent"
            subtitle="Espace opérationnel"
            icon={User}
            color="var(--blue)"
            points={AGENT_POINTS}
          />
          <ProfileCard 
            title="Pour l'Administrateur"
            subtitle="Vision globale"
            icon={Users}
            color="var(--orange)"
            points={ADMIN_POINTS}
          />
        </StaggerGroup>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="shrink-0 px-6 py-4 rounded-2xl text-center text-[18px]"
          style={{ 
            background: "linear-gradient(135deg, rgba(93,169,255,0.1), rgba(255,182,110,0.1))",
            border: "1px solid rgba(93,169,255,0.2)"
          }}
        >
          <strong>CCI</strong> ne se limite pas à un outil de prédiction, mais constitue une <strong>plateforme complète</strong> adaptée aux besoins métier !
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}
