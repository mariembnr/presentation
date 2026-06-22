import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  Maximize2,
  Minimize2,
  Code,
  Database,
  BrainCircuit,
  Cloud,
  Network,
  Cpu,
  Sparkles,
  MessageSquareCode,
  Wifi,
} from "lucide-react";
import { slides as registrySlides } from "@/components/slides/registry";
import { RedesignedConclusionSlide, RedesignedPerspectivesSlide } from "@/components/RedesignedConclusionPerspectiveSlides";
import { useSlideScale } from "@/hooks/use-slide-scale";

/* â”€â”€ Floating tech icons (same vibe as CoverSlide) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const TECH_ICONS = [
  {
    icon: Code,
    size: 44,
    color: "var(--orange)",
    x: "12%",
    y: "18%",
    dur: 10,
    delay: 0,
    factor: 28,
  },
  {
    icon: Database,
    size: 50,
    color: "var(--blue)",
    x: "85%",
    y: "22%",
    dur: 12,
    delay: 1.2,
    factor: -22,
  },
  {
    icon: BrainCircuit,
    size: 60,
    color: "#8b5cf6",
    x: "8%",
    y: "70%",
    dur: 9,
    delay: 0.5,
    factor: 32,
  },
  {
    icon: Cloud,
    size: 42,
    color: "#38bdf8",
    x: "88%",
    y: "68%",
    dur: 14,
    delay: 2,
    factor: -18,
  },
  {
    icon: Network,
    size: 38,
    color: "var(--orange)",
    x: "75%",
    y: "12%",
    dur: 11,
    delay: 1.8,
    factor: 20,
  },
  {
    icon: Cpu,
    size: 46,
    color: "#eab308",
    x: "22%",
    y: "80%",
    dur: 13,
    delay: 0.8,
    factor: -25,
  },
  {
    icon: Sparkles,
    size: 34,
    color: "#f43f5e",
    x: "4%",
    y: "42%",
    dur: 7,
    delay: 1.5,
    factor: 30,
  },
  {
    icon: MessageSquareCode,
    size: 40,
    color: "#10b981",
    x: "92%",
    y: "44%",
    dur: 10,
    delay: 2.5,
    factor: -16,
  },
  {
    icon: Wifi,
    size: 36,
    color: "var(--blue)",
    x: "60%",
    y: "88%",
    dur: 8,
    delay: 3,
    factor: 22,
  },
];

const slides = registrySlides.map((slide) => {
  if (slide.id === "conclusion") return { ...slide, component: RedesignedConclusionSlide };
  if (slide.id === "perspectives") return { ...slide, component: RedesignedPerspectivesSlide };
  return slide;
});
function FloatingIcon({
  icon: Icon,
  size,
  color,
  x,
  y,
  dur,
  delay,
  factor,
  mousePos,
}: {
  icon: React.ComponentType<{ size: number; style?: React.CSSProperties }>;
  size: number;
  color: string;
  x: string;
  y: string;
  dur: number;
  delay: number;
  factor: number;
  mousePos: { x: number; y: number };
}) {
  return (
    <motion.div
      className="absolute pointer-events-none z-10"
      style={{ left: x, top: y }}
      animate={{ y: [0, -20, 0], x: [0, 8, 0], rotate: [0, 6, -6, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <motion.div
        style={{
          x: mousePos.x * factor,
          y: mousePos.y * factor,
          color,
          filter: `drop-shadow(0 0 18px ${color}bb)`,
        }}
        transition={{ type: "spring", stiffness: 30, damping: 16 }}
      >
        <Icon size={size} style={{ color }} />
      </motion.div>
    </motion.div>
  );
}

/* â”€â”€ Section colours for grid view â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function getSectionColor(title: string): string {
  if (
    title.includes("01") ||
    title.includes("Introduction") ||
    title.includes("BillCom") ||
    title.includes("Contexte") ||
    title.includes("ProblÃ©matique") ||
    title.includes("Objectifs") ||
    title.includes("Besoins")
  )
    return "#f59e0b";
  if (title.includes("02") || title.includes("art") || title.includes("CRISP"))
    return "#3b82f6";
  if (
    title.includes("03") ||
    title.includes("DonnÃ©es") ||
    title.includes("Pipeline") ||
    title.includes("Feature")
  )
    return "#f59e0b";
  if (
    title.includes("04") ||
    title.includes("ModÃ©li") ||
    title.includes("XGBoost") ||
    title.includes("NBO") ||
    title.includes("Churn") ||
    title.includes("CTI") ||
    title.includes("Architecture")
  )
    return "#3b82f6";
  if (
    title.includes("05") ||
    title.includes("RÃ©sultats") ||
    title.includes("Matrice") ||
    title.includes("Feature importance") ||
    title.includes("SynthÃ¨se")
  )
    return "#f59e0b";
  if (
    title.includes("06") ||
    title.includes("VidÃ©o") ||
    title.includes("Impact") ||
    title.includes("Limites") ||
    title.includes("Conclusion") ||
    title.includes("Merci")
  )
    return "#3b82f6";
  return "#8b5cf6";
}

/* â”€â”€ Main component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export function Presentation() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPresented, setIsPresented] = useState(false);
  const [showUI, setShowUI] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const { ref: scaleRef } = useSlideScale();

  /* â”€â”€ Navigation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => Math.min(i + 1, slides.length - 1));
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  /* â”€â”€ Keyboard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isPresented) {
        if (
          e.key === "Enter" ||
          e.key === " " ||
          e.key === "f" ||
          e.key === "F"
        ) {
          e.preventDefault();
          goFullscreen();
          setIsPresented(true);
        }
        return;
      }
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "Escape") {
        if (document.fullscreenElement) document.exitFullscreen();
        setShowGrid(false);
      } else if (e.key === "g" || e.key === "G") setShowGrid((v) => !v);
      else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        if (document.fullscreenElement) document.exitFullscreen();
        else goFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, isPresented]);

  /* â”€â”€ Fullscreen change detection â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  /* â”€â”€ UI auto-hide after 3 s idle â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  useEffect(() => {
    if (!isPresented) return;
    let timeout: NodeJS.Timeout;
    const reset = () => {
      setShowUI(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowUI(false), 3000);
    };
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    reset();
    return () => {
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
      clearTimeout(timeout);
    };
  }, [isPresented]);

  /* â”€â”€ Mouse position for launch-screen parallax â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  useEffect(() => {
    if (isPresented) return;
    const onMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2),
        y: (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2),
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isPresented]);

  const goFullscreen = () => stageRef.current?.requestFullscreen?.();

  /* â”€â”€ Click to navigate â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const handlePageClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest("button") ||
      target.closest("input") ||
      target.closest(".card-premium") ||
      showGrid ||
      exporting ||
      !isPresented
    )
      return;
    if (e.clientX < window.innerWidth * 0.2) prev();
    else next();
  };

  /* â”€â”€ Export PPTX â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const exportPptx = async () => {
    console.log("Starting export...");
    setExporting(true);
    try {
      const [{ default: pptxgen }, { default: html2canvas }] =
        await Promise.all([import("pptxgenjs"), import("html2canvas")]);
      const pptx = new pptxgen();
      pptx.layout = "LAYOUT_WIDE";
      pptx.title = "CCI — Conseiller Client Intelligent";
      pptx.author = "Mariem Ben Rached";
      const currentIndex = index;
      
      console.log("Total slides:", slides.length);
      
      for (let i = 0; i < slides.length; i++) {
        console.log(`Rendering slide ${i + 1}/${slides.length}`);
        setIndex(i);
        await new Promise((r) => setTimeout(r, 1500));
        
        // Get the container
        const frame = scaleRef.current as HTMLElement | null;
        if (!frame) {
          console.error("Slide frame not found!");
          continue;
        }
        
        console.log("Capturing slide...");
        const canvas = await html2canvas(frame, {
          backgroundColor: "#ffffff",
          scale: 1,
          width: 1920,
          height: 1080,
          windowWidth: 1920,
          windowHeight: 1080,
          useCORS: true,
          logging: false,
          allowTaint: true,
          onclone: (clonedDoc) => {
            console.log("Processing cloned document...");
            
            // Function to replace ANY oklch color with a reasonable hex fallback
            const replaceAllOklch = (text: string): string => {
              // This regex matches any oklch() color
              return text.replace(/oklch\([^)]+\)/gi, (match) => {
                // Match the specific known colors from the presentation
                if (match.includes("0.72 0.13 235")) return "#3b82f6";
                if (match.includes("0.78 0.16 55")) return "#f59e0b";
                if (match.includes("0.65 0.17 280")) return "#8b5cf6";
                if (match.includes("0.68 0.18 140")) return "#10b981";
                // Fallback for any other oklch colors
                return "#6b7280";
              });
            };

            // 1. Process ALL style tags in the cloned document
            const styleTags = clonedDoc.querySelectorAll("style");
            styleTags.forEach((tag) => {
              if (tag.textContent) {
                tag.textContent = replaceAllOklch(tag.textContent);
              }
            });

            // 2. Process ALL elements in the cloned document
            const allElements = clonedDoc.querySelectorAll("*");
            allElements.forEach((element) => {
              const el = element as HTMLElement;
              
              // Process inline style attribute
              const originalStyle = el.getAttribute("style");
              if (originalStyle) {
                el.setAttribute("style", replaceAllOklch(originalStyle));
              }

              // Process individual style properties
              for (let prop of Array.from(el.style)) {
                const value = el.style.getPropertyValue(prop);
                if (value.includes("oklch")) {
                  el.style.setProperty(prop, replaceAllOklch(value));
                }
              }
            });

            console.log("Cloned document processed!");
          }
        });
        
        const slide = pptx.addSlide();
        slide.background = { color: "FFFFFF" };
        slide.addImage({
          data: canvas.toDataURL("image/png"),
          x: 0,
          y: 0,
          w: 13.33,
          h: 7.5,
        });
        
        console.log(`Slide ${i + 1} added`);
      }
      
      setIndex(currentIndex);
      console.log("Downloading PPTX...");
      await pptx.writeFile({ fileName: "CCI-Soutenance.pptx" });
      console.log("Export complete!");
      alert("Export réussi ! Vérifiez vos téléchargements !");
    } catch (error) {
      console.error("Export failed:", error);
      alert("L'export a échoué ! Vérifiez la console du navigateur pour plus de détails.");
    } finally {
      setExporting(false);
      setIsPresented(false);
    }
  };

  const Current = slides[index].component;
  const progress = (index + 1) / slides.length;
  const progressPercent = progress * 100;

  /* â”€â”€ Slide transition variants â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const slideVariants = {
    initial: (dir: number) => ({ opacity: 0, scale: 0.975, x: dir * 40 }),
    animate: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0 },
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: 0.975,
      x: -dir * 40,
      transition: { duration: 0 },
    }),
  };

  /* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
     LAUNCH SCREEN (LIGHT/CLEAR MODE
  â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
  if (!isPresented) {
    return (
      <div className="w-screen h-screen overflow-hidden bg-white relative flex flex-col items-center justify-center">
        {/* Animated background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 700,
              height: 700,
              top: "5%",
              left: "10%",
              background:
                "radial-gradient(circle, rgba(59, 130, 246, 0.20), transparent 70%",
              filter: "blur(80px)",
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 600,
              height: 600,
              bottom: "5%",
              right: "10%",
              background:
                "radial-gradient(circle, rgba(245, 158, 11, 0.20), transparent 70%",
              filter: "blur(80px)",
            }}
            animate={{ scale: [1.1, 1, 1.1], opacity: [1, 0.8, 1] }}
            transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 400,
              height: 400,
              top: "50%",
              left: "50%",
              marginLeft: -200,
              marginTop: -200,
              background:
                "radial-gradient(circle, rgba(139, 92, 246, 0.10), transparent 70%",
              filter: "blur(60px)",
            }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          />
        </div>

        {/* CCI ORB and Export Button */}
        <div className="flex flex-col items-center gap-8 z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 90,
              damping: 16,
            }}
            className="relative"
          >
            <motion.button
              onClick={() => {
                goFullscreen();
                setIsPresented(true);
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="relative flex flex-col items-center justify-center text-white cursor-pointer rounded-full"
              style={{
                width: 200,
                height: 200,
                background:
                  "radial-gradient(circle at 35% 30%, #ffffff60, transparent 55%), linear-gradient(135deg, #f59e0b, #3b82f6)",
              }}
              animate={{
                boxShadow: [
                  "0 0 60px rgba(245, 158, 11, 0.4), 0 0 120px rgba(59, 130, 246, 0.25)",
                  "0 0 100px rgba(245, 158, 11, 0.6), 0 0 200px oklch(0.72 0.13 235 / 0.4)",
                  "0 0 60px rgba(245, 158, 11, 0.4), 0 0 120px rgba(59, 130, 246, 0.25)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Rotating outer rings */}
              {[250, 310, 370].map((sz, ri) => (
                <motion.div
                  key={ri}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: sz,
                    height: sz,
                    border:
                      ri === 1
                        ? "2px solid rgba(245, 158, 11, 0.45)"
                        : "1px solid rgba(59, 130, 246, 0.30)",
                  }}
                  animate={{ rotate: ri % 2 === 0 ? 360 : -360 }}
                  transition={{
                    duration: 12 + ri * 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}
              {/* Pulsing dots on the rings */}
              {[0, 1, 2].map((k) => (
                <motion.div
                  key={k}
                  className="absolute w-3 h-3 rounded-full pointer-events-none"
                  style={{
                    background:
                      k === 0
                        ? "#f59e0b"
                        : k === 1
                          ? "#3b82f6"
                          : "#ffffff",
                    boxShadow: `0 0 12px ${k === 0 ? "#f59e0b" : "#3b82f6"}`,
                    left: "50%",
                    top: k === 0 ? -6 : k === 1 ? "50%" : "100%",
                    marginLeft: -6,
                    marginTop: k === 1 ? 155 : -6,
                  }}
                  animate={{ opacity: [1, 0.4, 1], scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: k * 0.6 }}
                />
              ))}
              <div className="text-[52px] font-black tracking-tight">CCI</div>
              <div className="text-[11px] font-bold tracking-[0.2em] opacity-85 uppercase -mt-1">
                Cliquez ici
              </div>
            </motion.button>
          </motion.div>

          {/* Export PPTX Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, type: "spring" }}
            onClick={async (e) => {
              e.stopPropagation();
              // First set isPresented to true to render the slide stage
              setIsPresented(true);
              // Wait longer for everything to render
              await new Promise((r) => setTimeout(r, 1500));
              // Then start export
              await exportPptx();
            }}
            disabled={exporting}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl font-bold text-lg cursor-pointer transition-all duration-200 shadow-xl"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #f59e0b)",
              color: "white",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            {exporting ? "Export en cours, veuillez patienter..." : "Exporter la présentation en PPTX"}
          </motion.button>
        </div>
      </div>
    );
  }

  /* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
     PRESENTATION MODE
  â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
  return (
    <div
      className="w-screen h-screen overflow-hidden bg-slate-950 relative cursor-default select-none"
      ref={stageRef}
      onClick={handlePageClick}
      onDoubleClick={() => {
        if (document.fullscreenElement) document.exitFullscreen();
        else goFullscreen();
      }}
    >
      {/* Slide stage */}
      <div className="slide-stage" ref={scaleRef}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slides[index].id}
            custom={direction}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <Current />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* â”€â”€ Progress bar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
        animate={{ opacity: showUI ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="h-[3px] bg-black/10">
          <motion.div
            className="h-full"
            style={{
              background: "linear-gradient(90deg, var(--orange), var(--blue))",
            }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </motion.div>

      {/* â”€â”€ Bottom-right: slide counter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 pointer-events-none"
        animate={{ x: showUI ? 0 : 120, opacity: showUI ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="card-premium px-4 py-2 text-[14px] font-bold tabular-nums">
          <span className="text-gradient-orange">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span style={{ color: "var(--ink-soft)" }}>
            {" "}
            / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      {/* â”€â”€ Left navigation arrow â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <motion.div
        className="fixed left-0 top-0 bottom-0 w-20 z-40 flex items-center justify-start pl-3"
        animate={{ opacity: showUI && index > 0 ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          disabled={index === 0}
          className="group p-3 rounded-2xl cursor-pointer transition-all duration-200"
          style={{
            background: "rgba(0,0,0,0.15)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <ChevronLeft
            size={28}
            className="text-white/60 group-hover:text-white transition-colors"
          />
        </button>
      </motion.div>

      {/* â”€â”€ Right navigation arrow â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <motion.div
        className="fixed right-0 top-0 bottom-0 w-20 z-40 flex items-center justify-end pr-3"
        animate={{ opacity: showUI && index < slides.length - 1 ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          disabled={index === slides.length - 1}
          className="group p-3 rounded-2xl cursor-pointer transition-all duration-200"
          style={{
            background: "rgba(0,0,0,0.15)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <ChevronRight
            size={28}
            className="text-white/60 group-hover:text-white transition-colors"
          />
        </button>
      </motion.div>

      {/* â”€â”€ Slide grid overlay â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] overflow-auto p-12"
            style={{
              background: "rgba(248, 246, 240, 0.98)",
              backdropFilter: "blur(24px)",
            }}
            onClick={() => setShowGrid(false)}
          >
            <div className="grid grid-cols-5 gap-4">
              {slides.map((s, i) => {
                const color = getSectionColor(s.title);
                const isActive = i === index;
                const isSection =
                  s.title.includes("â€”") && s.title.match(/^\d\d â€”/);
                return (
                  <button
                    key={s.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIndex(i);
                      setShowGrid(false);
                    }}
                    className="group relative rounded-2xl overflow-hidden text-left transition-all duration-200 cursor-pointer"
                    style={{
                      background: isSection
                        ? `linear-gradient(135deg, ${color}22, ${color}10)`
                        : "#ffffff",
                      border: isActive
                        ? `2px solid ${color}`
                        : "1px solid #e2e8f0",
                      boxShadow: isActive ? `0 0 20px ${color}50` : "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                      aspectRatio: "16/9",
                    }}
                  >
                    {/* Accent bar */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
                      style={{ background: color, opacity: isActive ? 1 : 0.4 }}
                    />
                    <div className="p-4 h-full flex flex-col justify-between">
                      <div
                        className="text-[20px] font-black tabular-nums"
                        style={{ color }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="text-[11px] font-bold leading-tight line-clamp-2" style={{ color: "#475569" }}>
                        {s.title}
                      </div>
                    </div>
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{ background: `${color}10` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* â”€â”€ Export overlay â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {exporting && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center"
          style={{
            background: "rgba(2, 6, 23, 0.85)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="card-premium p-10 text-center">
            <div className="text-[26px] font-bold text-gradient-mix">
              Export PPTX en coursâ€¦
            </div>
            <div
              className="text-[16px] mt-3"
              style={{ color: "var(--ink-soft)" }}
            >
              Capture des slides, merci de patienter.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


