import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";

export default function Preloader({ onComplete }) {
  const { lang } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(
    () => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    document.body.style.overflow = "hidden";
    const duration = 1450;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic for natural loading feel
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
          onComplete?.();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24, filter: "blur(10px)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink overflow-hidden select-none"
          aria-label="Loading portfolio"
        >
          {/* Ambient gold aurora & grid */}
          <div className="aurora top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gold-400/20 glow-pulse" />
          <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo with rotating gold orbit rings */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative grid place-items-center w-28 h-28 sm:w-32 sm:h-32"
            >
              <div className="orbit inset-[-18px] border-gold-300/30 spin-slow" />
              <div
                className="orbit inset-[-34px] border-gold-400/20"
                style={{ animation: "spin-slow 18s linear infinite reverse" }}
              />
              <div className="absolute inset-0 rounded-full bg-gold-400/20 blur-2xl glow-pulse" />

              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-gold-200/35 bg-surface shadow-[0_20px_60px_-15px_rgba(212,175,55,0.65)]">
                <img
                  src="/logo.png"
                  alt="Morad Ayada Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Brand Name */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 text-center"
            >
              <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-cream">
                Morad <span className="serif-accent">Ayada</span>
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.28em] uppercase text-gold-300/80">
                {lang === "ar" ? "مطور برمجيات وتطبيقات جوال" : "Software & Mobile Developer"}
              </p>
            </motion.div>

            {/* Progress bar & percentage */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 w-56 sm:w-64"
            >
              <div className="flex items-center justify-between mb-2 font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
                <span>{lang === "ar" ? "جاري التجهيز" : "Loading Experience"}</span>
                <span className="text-gold-300">{progress}%</span>
              </div>
              <div className="h-[3px] w-full rounded-full bg-white/[0.07] overflow-hidden">
                <div
                  className="h-full rounded-full bar-shimmer bg-gradient-to-r from-gold-600 via-gold-300 to-gold-100 shadow-[0_0_14px_rgba(212,175,55,0.7)] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
