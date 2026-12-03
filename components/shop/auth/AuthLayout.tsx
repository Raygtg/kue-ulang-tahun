import type { ReactNode } from "react";
import Logo from "@/components/shop/Logo";

type AuthLayoutProps = {
  children: ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
};

// Confetti bulat - melayang turun lurus
const dots = [
  { left: "10%", size: 7, color: "#E8A33D", duration: "6s", delay: "0s" },
  { left: "34%", size: 9, color: "#F8DFE7", duration: "7.5s", delay: "1.4s" },
  { left: "58%", size: 6, color: "#E8A33D", duration: "6.8s", delay: "0.5s" },
  { left: "82%", size: 8, color: "#F8DFE7", duration: "8s", delay: "2.1s" },
];

// Confetti kotak kecil - melayang sambil muter (ribbon effect)
const ribbons = [
  { left: "20%", w: 9, h: 5, color: "#FBF1E7", duration: "9s", delay: "0.8s" },
  { left: "46%", w: 7, h: 4, color: "#E8A33D", duration: "10s", delay: "2.6s" },
  { left: "70%", w: 8, h: 5, color: "#FBF1E7", duration: "8.5s", delay: "1.2s" },
  { left: "90%", w: 6, h: 4, color: "#F8DFE7", duration: "11s", delay: "0.2s" },
];

// Sparkle kecil - kedap-kedip statis di posisi tetap
const sparkles = [
  { left: "16%", top: "22%", size: 5, delay: "0s", duration: "2.6s" },
  { left: "72%", top: "16%", size: 4, delay: "0.8s", duration: "3.2s" },
  { left: "84%", top: "48%", size: 6, delay: "1.4s", duration: "2.8s" },
  { left: "8%", top: "58%", size: 4, delay: "0.4s", duration: "3s" },
];

export default function AuthLayout({
  children,
  eyebrow,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FBF1E7] flex">
      {/* Panel ilustrasi — disembunyikan di mobile */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-[#D1477A]">
        {/* Confetti bulat */}
        <div className="absolute inset-0">
          {dots.map((c, i) => (
            <span
              key={`dot-${i}`}
              className="absolute rounded-full animate-auth-float"
              style={{
                left: c.left,
                top: "-5%",
                width: c.size,
                height: c.size,
                backgroundColor: c.color,
                animationDuration: c.duration,
                animationDelay: c.delay,
              }}
            />
          ))}
          {ribbons.map((c, i) => (
            <span
              key={`ribbon-${i}`}
              className="absolute rounded-[2px] animate-auth-drift-rotate"
              style={{
                left: c.left,
                top: "-5%",
                width: c.w,
                height: c.h,
                backgroundColor: c.color,
                animationDuration: c.duration,
                animationDelay: c.delay,
              }}
            />
          ))}
          {sparkles.map((s, i) => (
            <span
              key={`sparkle-${i}`}
              className="absolute animate-auth-sparkle-twinkle"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                animationDuration: s.duration,
                animationDelay: s.delay,
              }}
            >
              <svg viewBox="0 0 10 10" fill="#FFD98A" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 0L6.1 3.9L10 5L6.1 6.1L5 10L3.9 6.1L0 5L3.9 3.9L5 0Z" />
              </svg>
            </span>
          ))}
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 text-[#FBF1E7] w-full">
          <Logo variant="light" href="/" />

          <div className="flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              {/* Glow ambient di belakang kue */}
              <div
                className="absolute w-56 h-56 rounded-full bg-[#FFD98A]/40 blur-3xl animate-auth-glow-pulse"
                aria-hidden="true"
              />

              <svg
                width="240"
                height="220"
                viewBox="0 0 240 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="relative"
              >
                {/* Piring - gold rim */}
                <ellipse cx="120" cy="196" rx="92" ry="10" fill="#A6355F" opacity="0.5" />
                <ellipse cx="120" cy="192" rx="92" ry="9" fill="none" stroke="#FFD98A" strokeWidth="1.5" opacity="0.7" />

                {/* Tingkat bawah */}
                <rect x="32" y="146" width="176" height="48" rx="10" fill="#FBF1E7" />
                <rect x="32" y="146" width="176" height="5" rx="2.5" fill="#FFD98A" opacity="0.8" />
                <path
                  d="M32 158 Q47 152 62 158 T92 158 T122 158 T152 158 T182 158 T208 158 V166 H32 Z"
                  fill="#D1477A"
                  opacity="0.18"
                />

                {/* Tingkat tengah */}
                <rect x="54" y="102" width="132" height="46" rx="10" fill="#FFFFFF" />
                <rect x="54" y="102" width="132" height="5" rx="2.5" fill="#FFD98A" opacity="0.7" />
                <path
                  d="M54 112 Q66 106 78 112 T104 112 T130 112 T156 112 T182 112 V120 H54 Z"
                  fill="#E8A33D"
                  opacity="0.35"
                />

                {/* Tingkat atas */}
                <rect x="79" y="64" width="82" height="40" rx="9" fill="#FBF1E7" />
                <path
                  d="M79 72 Q89 67 99 72 T119 72 T139 72 T159 72 V80 H79 Z"
                  fill="#D1477A"
                  opacity="0.22"
                />

                {/* Drip frosting */}
                <path
                  d="M79 64 Q83 76 87 64 Q91 80 95 64 Q99 74 103 64 Q107 82 111 64 Q115 72 119 64 Q123 78 127 64 Q131 73 135 64 Q139 81 143 64 Q147 70 151 64 Q154.5 75 158 64 V66 H79 Z"
                  fill="#FBF1E7"
                />

                {/* Ceri topper */}
                <circle cx="94" cy="58" r="6" fill="#D1477A" />
                <circle cx="94" cy="55.5" r="2" fill="#FFFFFF" opacity="0.5" />
                <path d="M94 52 Q98 44 104 42" stroke="#3B2417" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                {/* Lilin */}
                <rect x="112" y="34" width="5.5" height="32" rx="2.7" fill="#E8A33D" />
                <rect x="126" y="28" width="5.5" height="38" rx="2.7" fill="#E8A33D" />
                <rect x="140" y="34" width="5.5" height="32" rx="2.7" fill="#E8A33D" />

                {/* Api lilin — animasi flicker, delay beda-beda biar natural */}
                <ellipse
                  className="animate-auth-flicker"
                  cx="114.75"
                  cy="29"
                  rx="4.5"
                  ry="7"
                  fill="#FFD98A"
                  style={{ transformOrigin: "114.75px 33px" }}
                />
                <ellipse
                  className="animate-auth-flicker"
                  cx="128.75"
                  cy="23"
                  rx="4.5"
                  ry="7"
                  fill="#FFD98A"
                  style={{ transformOrigin: "128.75px 27px", animationDelay: "0.3s" }}
                />
                <ellipse
                  className="animate-auth-flicker"
                  cx="142.75"
                  cy="29"
                  rx="4.5"
                  ry="7"
                  fill="#FFD98A"
                  style={{ transformOrigin: "142.75px 33px", animationDelay: "0.6s" }}
                />
              </svg>

              {/* Badge stempel */}
              <div
                className="animate-auth-badge-pop absolute -right-4 -top-2 flex h-16 w-16 rotate-[-6deg] items-center justify-center rounded-full border border-dashed border-[#FBF1E7]/70 bg-[#A6355F] text-center"
                style={{ animationDelay: "0.9s" }}
              >
                <span className="font-[var(--font-fraunces)] text-[9px] leading-tight text-[#FBF1E7]">
                  Sejak
                  <br />
                  2026
                </span>
              </div>
            </div>

            <p className="mt-8 font-[var(--font-fraunces)] text-3xl text-center leading-snug">
              Setiap pesanan
              <br />
              adalah perayaan
            </p>
            <p className="mt-3 text-sm text-center text-[#FBF1E7]/80 max-w-xs">
              Kue custom untuk hari spesialmu, dipanggang dan dihias dengan tangan.
            </p>
          </div>

          <p className="text-xs text-[#FBF1E7]/60">
            &copy; {new Date().getFullYear()} CakeHub
          </p>
        </div>
      </div>

      {/* Panel form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden animate-auth-fade-in-up">
            <Logo variant="dark" href="/" />
          </div>

          <div className="animate-auth-fade-in-up" style={{ animationDelay: "0.05s" }}>
            <p className="text-sm font-medium text-[#D1477A] mb-2">{eyebrow}</p>
            <h1 className="font-[var(--font-fraunces)] text-3xl text-[#3B2417] mb-2">
              {title}
            </h1>
            <p className="text-sm text-[#3B2417]/60 mb-8">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
