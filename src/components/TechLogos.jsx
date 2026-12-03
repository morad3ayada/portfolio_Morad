import { motion } from "framer-motion";

/**
 * Custom-crafted SVG brand logos styled in the portfolio's
 * obsidian & warm-gold aesthetic (uses currentColor so it inherits
 * gold-200 / gold-300 / cream seamlessly).
 */

export function TechLogo({ name, size = 20, className = "" }) {
  const key = (name || "").toLowerCase().trim();
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className,
    "aria-hidden": true,
  };

  switch (key) {
    case "flutter":
      return (
        <svg {...props}>
          <path d="M14.3 2L4.5 11.8l3 3L20.3 2h-6z" fill="currentColor" opacity="0.95" />
          <path d="M14.3 11L9 16.3l3 3L20.3 11h-6z" fill="currentColor" opacity="0.7" />
          <path d="M9 16.3l3-3 3.3 3.3-3 3L9 16.3z" fill="currentColor" />
          <path d="M12 19.3l3.3-3.3 5 5h-6l-2.3-1.7z" fill="currentColor" opacity="0.85" />
        </svg>
      );

    case "dart":
      return (
        <svg {...props}>
          <path d="M6.5 6.5L12 3l8.5 8.5v6.5h-6.5L5.5 9.5l1-3z" fill="currentColor" opacity="0.85" />
          <path d="M5.5 9.5L3 12l5.5 5.5H14V12L5.5 9.5z" fill="currentColor" opacity="0.6" />
          <path d="M12 3L6.5 6.5 14 14h6.5v-2.5L12 3z" fill="currentColor" />
        </svg>
      );

    case "kotlin":
      return (
        <svg {...props}>
          <path d="M3 3h18L12 12l9 9H3V3z" fill="currentColor" opacity="0.9" />
          <path d="M3 3h9L3 12V3z" fill="currentColor" opacity="0.55" />
        </svg>
      );

    case "java":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 14h9a3 3 0 0 1 0 6H8a4 4 0 0 1-1-6z" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 14.5h1.8a2.2 2.2 0 0 1 0 4.4H16" />
          <path d="M9.5 10.5c0-1.5 1.8-2 1.8-3.8 0-1-.7-1.7-1.3-2.2" />
          <path d="M13.5 10.5c0-1.5 1.8-2 1.8-3.8 0-1-.7-1.7-1.3-2.2" />
          <path d="M6 21h11" />
        </svg>
      );

    case "android sdk":
    case "android studio":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5.5 14.5a6.5 6.5 0 0 1 13 0v1.5h-13v-1.5z" fill="currentColor" fillOpacity="0.18" />
          <path d="M8 8.5L6.3 5.5" />
          <path d="M16 8.5l1.7-3" />
          <circle cx="9.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
          <path d="M4 18.5h16" />
        </svg>
      );

    case ".net":
      return (
        <svg {...props}>
          <rect x="2.5" y="5" width="19" height="14" rx="4" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.12" />
          <circle cx="6.2" cy="14.5" r="1.2" fill="currentColor" />
          <path d="M9 15.5V8.5l4.2 7V8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.8 8.5h3.2M15.8 12h2.6M15.8 15.5h3.2M15.8 8.5v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "restful api":
    case "rest api":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 7L4 12l4 5" />
          <path d="M16 7l4 5-4 5" />
          <path d="M13.5 5.5l-3 13" />
        </svg>
      );

    case "firebase":
      return (
        <svg {...props}>
          <path d="M5.5 18.2L8.2 3.8c.15-.7 1.1-.8 1.4-.15l2.5 4.85 3.1-3.1c.5-.5 1.35-.25 1.5.45L19 18.2l-6.75 3.8-6.75-3.8z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5.5 18.2L15.2 5.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "firebase firestore":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4-8 4-8-4 8-4z" fill="currentColor" fillOpacity="0.25" />
          <path d="M4 12l8 4 8-4" />
          <path d="M4 16.5l8 4 8-4" />
        </svg>
      );

    case "php":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="12" rx="9.5" ry="6.2" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.12" />
          <path d="M6.5 14V9.8h2a1.4 1.4 0 0 1 0 2.8h-2M11 14V8.5m0 2h1.6a1.4 1.4 0 0 1 1.4 1.4V14M16 14V9.8h2a1.4 1.4 0 0 1 0 2.8h-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "sqlite":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="currentColor" fillOpacity="0.22" />
          <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
          <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
        </svg>
      );

    case "room database":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="7" height="7" rx="1.5" fill="currentColor" fillOpacity="0.22" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" fill="currentColor" fillOpacity="0.22" />
        </svg>
      );

    case "mysql":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 17c1.5-5.5 5-9.5 9.5-10.5 2.5-.5 4.5.8 5.5 2.8-2.2-.3-3.5.7-3.8 2.2 1.8.4 3 1.8 3.3 3.5-2.5-.5-4.3.5-5 2.2-3.2-.6-6.2.4-9.5-.2z" fill="currentColor" fillOpacity="0.2" />
          <circle cx="14.5" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );

    case "python":
      return (
        <svg {...props}>
          <path d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4v1.8h3.2v.6H7.2S4.5 6.5 4.5 10s2.4 3.4 2.4 3.4h1.4v-1.7s-.1-2.4 2.3-2.4h3.9s2.2 0 2.2-2.1V5.1S17 3 11.8 3zm-1.4 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z" fill="currentColor" opacity="0.9" />
          <path d="M12.2 21c3.3 0 3-1.4 3-1.4v-1.8H12v-.6h4.8s2.7.3 2.7-3.2-2.4-3.4-2.4-3.4h-1.4v1.7s.1 2.4-2.3 2.4H9.5s-2.2 0-2.2 2.1v2.1S7 21 12.2 21zm1.4-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" fill="currentColor" opacity="0.6" />
        </svg>
      );

    case "deep learning":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="5" cy="7" r="1.7" fill="currentColor" fillOpacity="0.3" />
          <circle cx="5" cy="17" r="1.7" fill="currentColor" fillOpacity="0.3" />
          <circle cx="12" cy="5.5" r="1.7" fill="currentColor" fillOpacity="0.3" />
          <circle cx="12" cy="12" r="1.7" fill="currentColor" fillOpacity="0.5" />
          <circle cx="12" cy="18.5" r="1.7" fill="currentColor" fillOpacity="0.3" />
          <circle cx="19" cy="12" r="2" fill="currentColor" fillOpacity="0.4" />
          <path d="M6.6 7.4l3.7-1.4M6.6 7.8l3.8 3.3M6.6 16.5l3.8-3.6M6.6 17l3.7 1.2M13.6 6l3.7 4.7M13.7 12h3.3M13.6 18l3.7-4.7" opacity="0.8" />
        </svg>
      );

    case "nlp":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H9l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5v-7z" fill="currentColor" fillOpacity="0.14" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );

    case "figma":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" fill="currentColor" fillOpacity="0.22" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
          <circle cx="15" cy="12" r="3" fill="currentColor" fillOpacity="0.22" />
          <path d="M9 15h3v3a3 3 0 0 1-3-3z" fill="currentColor" fillOpacity="0.35" />
        </svg>
      );

    case "adobe xd":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="4.5" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.14" />
          <path d="M7.2 8.8l3.4 6.4M10.6 8.8l-3.4 6.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.2 8.5v6.7M16.2 11.8a2 2 0 1 0 0 3.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "material design":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.12" />
          <rect x="6.2" y="6.2" width="11.6" height="11.6" />
          <path d="M6.2 6.2L12 14.5l5.8-8.3" fill="currentColor" fillOpacity="0.25" />
        </svg>
      );

    case "git":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.8L21.2 12 12 21.2 2.8 12 12 2.8z" fill="currentColor" fillOpacity="0.14" />
          <circle cx="12" cy="9" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="15.5" cy="12.2" r="1.4" fill="currentColor" />
          <path d="M12 10.4v3.7M12 10.2l2.5 1.3" />
        </svg>
      );

    case "github":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" fill="currentColor" fillOpacity="0.16" />
          <path d="M9 18c-3.5 1.4-4-1.5-5.5-1.5" />
        </svg>
      );

    case "vs code":
      return (
        <svg {...props}>
          <path d="M16.5 3.2L8.2 10.8 4.6 8.1 3 9.1v5.8l1.6 1 3.6-2.7 8.3 7.6 4.5-1.8V5l-4.5-1.8zm.3 4.8v8l-5.2-4 5.2-4z" fill="currentColor" fillOpacity="0.88" />
        </svg>
      );

    case "postman":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.16" />
          <path d="M8.5 15.5l6.8-6.8" />
          <path d="M11 7.8l5.2.9-.9 5.2" fill="currentColor" fillOpacity="0.35" />
        </svg>
      );

    case "cross-platform":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="12" height="10" rx="2" fill="currentColor" fillOpacity="0.14" />
          <rect x="13.5" y="9" width="7.5" height="11" rx="1.8" fill="currentColor" fillOpacity="0.22" />
          <path d="M7 18h4" />
        </svg>
      );

    case "app store":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="currentColor" fillOpacity="0.14" />
          <path d="M12 7l-4.2 7.5M12 7l4.2 7.5M6.8 14.5h10.4" />
        </svg>
      );

    case "google play":
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M5.5 4.2l13.2 7.8-13.2 7.8V4.2z" fill="currentColor" fillOpacity="0.2" />
          <path d="M5.5 4.5l9.5 11.2M5.5 19.5l9.5-11.2" opacity="0.7" />
        </svg>
      );

    default:
      return (
        <svg {...props} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="7" fill="currentColor" fillOpacity="0.15" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}

export function TechLogoBadge({ name, size = 18, className = "" }) {
  return (
    <motion.span
      whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
      transition={{ duration: 0.35 }}
      className={`grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400/15 via-gold-400/5 to-transparent border border-gold-300/25 text-gold-200 shadow-[0_6px_20px_-10px_rgba(212,175,55,0.45)] group-hover:border-gold-200/50 group-hover:text-gold-100 group-hover:shadow-[0_0_22px_rgba(212,175,55,0.35)] transition-all duration-300 shrink-0 ${className}`}
    >
      <TechLogo name={name} size={size} />
    </motion.span>
  );
}
