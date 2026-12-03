import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, FileText } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function CVModal({ open, onClose }) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl h-[88vh] flex flex-col rounded-[1.6rem] bg-ink-soft border border-gold-200/20 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/[0.08] bg-surface/80 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-9 h-9 rounded-xl bg-gold-400/15 border border-gold-300/25 text-gold-300">
                  <FileText size={17} />
                </span>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-semibold text-cream">
                    {t("cv.title")}
                  </h3>
                  <p className="font-mono text-[10px] tracking-wider uppercase text-faint">
                    Morad_Helmy_CV.pdf
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/cv/Morad_Helmy_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-2 text-[12px] font-medium text-cream hover:border-gold-300/35 hover:text-gold-200 transition-colors"
                >
                  <ExternalLink size={13} />
                  <span className="hidden xs:inline">{t("cv.openNewTab")}</span>
                </a>
                <a
                  href="/cv/Morad_Helmy_CV.pdf"
                  download="Morad_Helmy_CV.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-200 to-gold-400 text-[#120d00] px-4 py-2 text-[12px] font-display font-semibold hover:brightness-105 transition-all"
                >
                  <Download size={13} />
                  <span>PDF</span>
                </a>
                <a
                  href="/cv/Morad_Helmy_CV.docx"
                  download="Morad_Helmy_CV.docx"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/10 border border-gold-300/25 text-gold-200 px-3.5 py-2 text-[12px] font-medium hover:bg-gold-400/20 transition-colors"
                >
                  <Download size={13} />
                  <span>DOCX</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t("modal.close")}
                  className="grid place-items-center w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 text-muted hover:text-cream hover:border-gold-300/30 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 bg-[#141416] relative">
              <iframe
                src="/cv/Morad_Helmy_CV.pdf#view=FitH"
                title="Morad Helmy CV"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
