import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  iconOnly?: boolean;
  className?: string;
  href?: string;
};

export default function Logo({
  variant = "dark",
  iconOnly = false,
  className = "",
  href = "/",
}: LogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "#FBF1E7" : "#3B2417";
  const accentColor = isLight ? "#FFD98A" : "#D1477A";
  const uid = isLight ? "light" : "dark";

  const content = (
    <span className={`group inline-flex items-center gap-3 ${className}`}>
      <svg
        width="42"
        height="42"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
      >
        <defs>
          <linearGradient id={`badge-${uid}`} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0578A" />
            <stop offset="100%" stopColor="#9C2F55" />
          </linearGradient>
          <linearGradient id={`cake-${uid}`} x1="10" y1="16" x2="10" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FBEAF0" />
          </linearGradient>
          <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFD98A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Badge squircle */}
        <rect x="1.5" y="1.5" width="37" height="37" rx="12" fill={`url(#badge-${uid})`} />
        <rect x="1.5" y="1.5" width="37" height="37" rx="12" fill="white" fillOpacity="0.06" />

        {/* Tingkat bawah */}
        <rect x="9" y="24.5" width="22" height="7.5" rx="2.5" fill={`url(#cake-${uid})`} />
        <rect x="9" y="27.6" width="22" height="1.6" fill="#E8A33D" fillOpacity="0.55" />

        {/* Tingkat atas */}
        <rect x="13.5" y="18.5" width="13" height="7" rx="2.2" fill={`url(#cake-${uid})`} />

        {/* Frosting scalloped di puncak tingkat atas */}
        <path
          d="M13.5 18.7 Q15 16.4 16.5 18.7 Q18 16.2 19.5 18.7 Q21 16.4 22.5 18.7 Q24 16.2 25.5 18.7 V19.6 H13.5 Z"
          fill={`url(#cake-${uid})`}
        />

        {/* Glow lilin */}
        <circle cx="20" cy="9.5" r="7" fill={`url(#glow-${uid})`} />

        {/* Lilin */}
        <rect x="18.7" y="10.5" width="2.6" height="6.5" rx="1.3" fill="#E8A33D" />

        {/* Api */}
        <path
          d="M20 4.8c1.4 1.5 2.1 2.7 2.1 3.9 0 1.3-.9 2.3-2.1 2.3s-2.1-1-2.1-2.3c0-1.2.7-2.4 2.1-3.9Z"
          fill="#FFD98A"
        />
        <path
          d="M20 6.6c.7.85 1.05 1.5 1.05 2.15 0 .7-.47 1.25-1.05 1.25s-1.05-.55-1.05-1.25c0-.65.35-1.3 1.05-2.15Z"
          fill="#FFF4DC"
        />

        {/* Sprinkle kecil */}
        <circle cx="12" cy="26.5" r="0.9" fill="#D1477A" />
        <circle cx="28" cy="27.5" r="0.9" fill="#3B2417" fillOpacity="0.4" />
      </svg>

      {!iconOnly && (
        <span className="relative font-[var(--font-fraunces)] text-2xl leading-none tracking-tight">
          <span style={{ color: textColor }}>Cake</span>
          <span style={{ color: accentColor }}>Hub</span>
          <span
            className="absolute -bottom-1 left-0 h-[2.5px] w-0 rounded-full transition-all duration-300 ease-out group-hover:w-full"
            style={{ backgroundColor: accentColor }}
          />
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="CakeHub - ke halaman utama">
      {content}
    </Link>
  );
}