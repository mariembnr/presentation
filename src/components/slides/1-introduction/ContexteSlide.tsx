import { motion } from "framer-motion";
import { TitleContentSlide } from "../shared/TitleContentSlide";
import {
  Brain,
  Bot,
  Users,
  Smartphone,
  ArrowRight,
  Sparkles,
  Radio,
  TrendingUp,
} from "lucide-react";

export function ContexteSlide() {
  return (
    <TitleContentSlide
      kicker="Marché Télécom"
      title={
        <>
          L'IA au cœur des{" "}
          <span className="text-gradient-orange">
            Télécoms
          </span>
        </>
      }
    >
      <div className="h-full flex flex-col gap-6 relative overflow-hidden">
        {/* Background Glow */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,140,0,0.25), transparent 60%)",
          }}
        />

        {/* CONTEXTE */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium p-5 text-center relative z-10"
        >
          <p
            className="text-lg leading-relaxed"
            style={{ color: "var(--ink-soft)" }}
          >
            Dans un secteur en constante mutation,
            l’optimisation de la relation client est devenue
            un levier stratégique majeur pour
            <span
              className="font-bold"
              style={{ color: "var(--orange)" }}
            >
              {" "}
              Billcom Consulting
            </span>
            .
          </p>
        </motion.div>

        {/* PROCESS FLOW */}
        <div className="flex-1 flex items-center justify-center relative z-10">
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 items-center w-full">
            {/* Transformation */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5 }}
              className="card-premium p-6 h-[260px] relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background:
                    "linear-gradient(135deg,var(--blue),transparent)",
                }}
              />

              <Radio
                size={42}
                style={{ color: "var(--blue)" }}
              />

              <h3
                className="text-xl font-bold mt-4 mb-3"
                style={{ color: "var(--ink)" }}
              >
                Transformation Digitale
              </h3>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-soft)" }}
              >
                Migration vers des systèmes
                d’assistance autonomes et
                automatisation des interactions.
              </p>

              <div
                className="mt-5 font-semibold"
                style={{ color: "var(--blue)" }}
              >
                Digitalisation → Automatisation
              </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
            >
              <ArrowRight
                size={42}
                color="#FF8C00"
              />
            </motion.div>

            {/* IA CENTER */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              className="relative flex justify-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="w-[260px] h-[260px] rounded-full flex flex-col items-center justify-center text-white relative"
                style={{
                  background:
                    "linear-gradient(135deg,var(--orange),var(--blue))",
                  boxShadow:
                    "0 0 80px rgba(255,140,0,0.4)",
                }}
              >
                <Brain size={60} />

                <div className="text-4xl font-black mt-3">
                  IA 360°
                </div>

                <div className="uppercase tracking-[4px] text-xs opacity-90">
                  Telecom
                </div>

                <div className="mt-4 text-center text-xs px-8 opacity-90">
                  IA Conversationnelle
                  <br />
                  +
                  <br />
                  IA Prédictive
                </div>
              </motion.div>

              {/* Orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-[330px] h-[330px] border border-white/10 rounded-full"
              >
                <div className="absolute -top-2 left-1/2">
                  <Sparkles
                    size={18}
                    color="#FF8C00"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
            >
              <ArrowRight
                size={42}
                color="#FF8C00"
              />
            </motion.div>

            {/* Personnalisation */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5 }}
              className="card-premium p-6 h-[260px] relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background:
                    "linear-gradient(135deg,var(--violet),transparent)",
                }}
              />

              <Smartphone
                size={42}
                style={{ color: "var(--violet)" }}
              />

              <h3
                className="text-xl font-bold mt-4 mb-3"
                style={{ color: "var(--ink)" }}
              >
                Personnalisation
              </h3>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-soft)" }}
              >
                Passer d’un support générique
                à un conseil client sur-mesure
                adapté aux besoins réels.
              </p>

              <div
                className="mt-5 font-semibold"
                style={{ color: "var(--violet)" }}
              >
                Expérience Client 360°
              </div>
            </motion.div>
          </div>
        </div>

        {/* IMPACT BUSINESS */}
        <div className="grid grid-cols-3 gap-5 relative z-10">
          <motion.div
            whileHover={{ y: -4 }}
            className="card-premium p-5 text-center"
          >
            <Users
              size={36}
              className="mx-auto mb-3"
              style={{ color: "var(--blue)" }}
            />

            <div
              className="text-xl font-black"
              style={{ color: "var(--blue)" }}
            >
              Relation Client
            </div>

            <div
              className="mt-2 text-sm"
              style={{ color: "var(--ink-soft)" }}
            >
              Comprendre chaque client
              individuellement.
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="card-premium p-5 text-center"
          >
            <Bot
              size={36}
              className="mx-auto mb-3"
              style={{ color: "var(--orange)" }}
            />

            <div
              className="text-xl font-black"
              style={{ color: "var(--orange)" }}
            >
              Innovation IA
            </div>

            <div
              className="mt-2 text-sm"
              style={{ color: "var(--ink-soft)" }}
            >
              Analyse, prédiction et assistance
              intelligente.
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="card-premium p-5 text-center"
          >
            <TrendingUp
              size={36}
              className="mx-auto mb-3"
              style={{ color: "var(--success)" }}
            />

            <div
              className="text-xl font-black"
              style={{ color: "var(--success)" }}
            >
              Fidélisation
            </div>

            <div
              className="mt-2 text-sm"
              style={{ color: "var(--ink-soft)" }}
            >
              Transformer chaque interaction
              en opportunité de fidélisation.
            </div>
          </motion.div>
        </div>

        {/* CONCLUSION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center pt-2"
        >
          <div
            className="text-2xl font-bold"
            style={{ color: "var(--ink)" }}
          >
            Transformation Digitale
            <span style={{ color: "var(--orange)" }}>
              {" "}
              → IA →
            </span>{" "}
            Personnalisation
            <span
              style={{ color: "var(--success)" }}
            >
              {" "}
              → Fidélisation
            </span>
          </div>
        </motion.div>
      </div>
    </TitleContentSlide>
  );
}