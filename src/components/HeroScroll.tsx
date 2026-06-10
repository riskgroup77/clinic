import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CarePathBar } from "./CarePathBar";
import { GlassCard } from "./ui/GlassCard";
import {
  HOME_FEATURES,
  getActiveCareStepIndex,
  getHomeFeature,
  getHomeHeroLead,
} from "../lib/homeContent";
import {
  FRAME_COUNT,
  HERO_TEXT_FADE_END,
  framePath,
} from "../lib/heroScroll";
import { Language } from "../types";

interface HeroScrollProps {
  language: Language;
  t: Record<string, string>;
  setTab: (tab: string) => void;
  setSubTab?: (subTab: string) => void;
}

function getChromeBottom() {
  const nav = document.getElementById("mrii-navbar");
  return nav?.getBoundingClientRect().bottom ?? 72;
}

export default function HeroScroll({
  language,
  t,
  setTab,
  setSubTab,
}: HeroScrollProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const featureStackRef = useRef<HTMLDivElement | null>(null);
  const carePathRef = useRef<HTMLDivElement | null>(null);

  const framesRef = useRef<HTMLImageElement[]>([]);
  const tickingRef = useRef(false);
  const loadedRef = useRef(false);
  const lastFrameRef = useRef(-1);
  const chromeBottomRef = useRef(72);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [chromeBottom, setChromeBottom] = useState(72);
  const [canvasHeight, setCanvasHeight] = useState(600);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCareStep, setActiveCareStep] = useState(0);

  const heroLead = getHomeHeroLead(language);

  const measureChrome = useCallback(() => {
    const bottom = getChromeBottom();
    chromeBottomRef.current = bottom;
    setChromeBottom(bottom);
    const h = Math.max(320, window.innerHeight - bottom);
    setCanvasHeight(h);

    const home = document.getElementById("mrii_home");
    if (home) {
      home.style.setProperty("--mrii-canvas-h", `${h}px`);
      home.style.setProperty("--mrii-chrome-bottom", `${bottom}px`);
    }
  }, []);

  useEffect(() => {
    measureChrome();
    window.addEventListener("resize", measureChrome);
    window.addEventListener("scroll", measureChrome, { passive: true });
    return () => {
      window.removeEventListener("resize", measureChrome);
      window.removeEventListener("scroll", measureChrome);
    };
  }, [measureChrome]);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = () => {
        if (cancelled) return;
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) {
          loadedRef.current = true;
          setLoaded(true);
        }
      };
      img.onerror = () => {
        if (cancelled) return;
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) {
          loadedRef.current = true;
          setLoaded(true);
        }
      };
      imgs.push(img);
    }
    framesRef.current = imgs;

    return () => {
      cancelled = true;
    };
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = framesRef.current[index];
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW: number;
    let drawH: number;
    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }

    const drawX = (cw - drawW) / 2;
    const drawY = drawH >= ch ? 0 : (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const bottom = chromeBottomRef.current;
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = Math.max(320, window.innerHeight - bottom);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    drawFrame(lastFrameRef.current >= 0 ? lastFrameRef.current : 0);
  }, [drawFrame]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas, chromeBottom, canvasHeight]);

  useEffect(() => {
    if (!loaded) return;
    drawFrame(0);
    lastFrameRef.current = 0;
  }, [loaded, drawFrame]);

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      requestAnimationFrame(() => {
        tickingRef.current = false;
        const home = document.getElementById("mrii_home");
        if (!home || !loadedRef.current) return;

        const chromeB = chromeBottomRef.current;
        const rect = home.getBoundingClientRect();
        const visibleH = window.innerHeight - chromeB;
        const scrollable = home.offsetHeight - visibleH;
        const progress =
          scrollable <= 0
            ? 0
            : Math.min(1, Math.max(0, (chromeB - rect.top) / scrollable));

        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.floor(progress * FRAME_COUNT),
        );
        if (frameIndex !== lastFrameRef.current) {
          lastFrameRef.current = frameIndex;
          drawFrame(frameIndex);
        }

        setScrollProgress(progress);
        setActiveCareStep(getActiveCareStepIndex(progress));

        const fadeOpacity = Math.max(0, 1 - progress / HERO_TEXT_FADE_END);

        if (heroTextRef.current) {
          heroTextRef.current.style.opacity = String(fadeOpacity);
          heroTextRef.current.style.transform = `translateY(${(1 - fadeOpacity) * 16}px)`;
        }
        if (featureStackRef.current) {
          featureStackRef.current.style.opacity = String(
            Math.max(0, 1 - progress / 0.12),
          );
        }
        if (carePathRef.current) {
          carePathRef.current.style.opacity = String(
            Math.max(0, 1 - progress / 0.15),
          );
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [drawFrame]);

  return (
    <div
      className="pointer-events-none sticky z-0 w-full overflow-hidden bg-slate-100"
      style={{
        top: chromeBottom,
        height: canvasHeight,
        willChange: "transform",
        transform: "translateZ(0)",
      }}
      aria-hidden="false"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ willChange: "contents", transform: "translateZ(0)" }}
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%]"
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
        }}
      />

      {/* Hero — pastki chap */}
      <div
        ref={heroTextRef}
        className="absolute bottom-[7.5rem] left-0 z-10 max-w-xl px-5 md:bottom-[8.5rem] md:max-w-2xl md:px-10 lg:max-w-[42%]"
        style={{ transition: "opacity 80ms linear, transform 80ms linear" }}
      >
        <h1 className="home-card-title text-3xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-[3.25rem]">
          {heroLead.title}
        </h1>
        <p className="home-card-body mt-4 text-sm leading-relaxed md:text-base">
          {heroLead.subtitle}
        </p>
        <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => setTab("clinic")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-blue-700/25 transition-colors hover:bg-blue-600"
          >
            <span>{t.btnBook}</span>
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => {
              setTab("trials");
              setSubTab?.("patients");
            }}
            className="glass-card inline-flex cursor-pointer items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wide text-slate-900 transition-all hover:bg-white/85"
          >
            <span>{t.btnBecomeSubject}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* O'ng tomonda 4 ta glass kartochka — mockup */}
      <div
        ref={featureStackRef}
        className="absolute right-4 top-[12%] z-20 hidden w-[min(100%,22rem)] flex-col gap-2.5 md:flex lg:right-8 lg:w-[24rem] lg:gap-3"
        style={{ transition: "opacity 100ms linear" }}
      >
        {HOME_FEATURES.map((feature) => {
          const copy = getHomeFeature(feature.id, language);
          return (
            <GlassCard
              key={feature.id}
              icon={feature.icon}
              title={copy.title}
              description={copy.desc}
              onClick={feature.tab ? () => setTab(feature.tab!) : undefined}
            />
          );
        })}
      </div>

      {/* Mobil: 2 ta qator kartochka */}
      <div
        className="absolute inset-x-4 top-[10%] z-20 grid grid-cols-1 gap-2 sm:grid-cols-2 md:hidden"
        style={{ opacity: Math.max(0, 1 - scrollProgress / 0.12) }}
      >
        {HOME_FEATURES.slice(0, 2).map((feature) => {
          const copy = getHomeFeature(feature.id, language);
          return (
            <GlassCard
              key={feature.id}
              icon={feature.icon}
              title={copy.title}
              description={copy.desc}
              compact
              onClick={feature.tab ? () => setTab(feature.tab!) : undefined}
            />
          );
        })}
      </div>

      {/* Pastda 4 bosqichli yo'l — mockup progress bar */}
      <div
        ref={carePathRef}
        className="absolute inset-x-0 bottom-0 z-20"
        style={{ transition: "opacity 100ms linear" }}
      >
        <CarePathBar language={language} activeStep={activeCareStep} />
      </div>

      {!loaded && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-white/90 px-6 backdrop-blur-sm">
          <div className="glass-card px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-700">
            {language === "ru" ? "Загрузка операционного блока" : "Loading OR suite"}
          </div>
          <div className="h-1 w-60 overflow-hidden rounded-full bg-slate-200 md:w-80">
            <div
              className="h-full bg-blue-700 transition-[width] duration-150 ease-out"
              style={{ width: `${Math.round(loadProgress * 100)}%` }}
            />
          </div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            {Math.round(loadProgress * 100)}%
          </p>
        </div>
      )}
    </div>
  );
}
