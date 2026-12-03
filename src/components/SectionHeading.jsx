import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  className = "",
}) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-70px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
      className={`${isCenter ? "text-center mx-auto" : "text-left"} max-w-2xl ${className}`}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 14 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
        }}
        className={`flex items-center gap-3 mb-5 ${isCenter ? "justify-center" : ""}`}
      >
        {index && (
          <span className="font-mono text-[11px] tracking-[0.2em] text-gold-400/70">
            {index}
          </span>
        )}
        <motion.span
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: { scaleX: 1, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
          }}
          style={{ originX: 0 }}
          className="h-px w-8 bg-gradient-to-r from-gold-400/70 to-transparent"
        />
        <span className="eyebrow">{eyebrow}</span>
      </motion.div>

      <div className="overflow-hidden">
        <motion.h2
          variants={{
            hidden: { y: "100%", opacity: 0, filter: "blur(6px)" },
            visible: {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="font-display font-bold tracking-[-0.02em] leading-[1.08] text-[clamp(1.9rem,4vw,3.1rem)] text-balance"
        >
          {title}{" "}
          {accent && <span className="serif-accent">{accent}</span>}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className={`mt-5 text-muted leading-relaxed text-[15px] ${isCenter ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
