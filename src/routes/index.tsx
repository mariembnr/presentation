import { createFileRoute } from "@tanstack/react-router";
import { Presentation } from "@/components/Presentation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CCI — Conseiller Client Intelligent · Soutenance PFE" },
      { name: "description", content: "Présentation interactive : plateforme d'assistance client basée sur l'IA pour le secteur télécom. Mariem Ben Rached." },
      { property: "og:title", content: "CCI — Conseiller Client Intelligent" },
      { property: "og:description", content: "Soutenance PFE : NBO, XGBoost, prédiction du churn, assistant CTI." },
    ],
  }),
  component: Presentation,
});
