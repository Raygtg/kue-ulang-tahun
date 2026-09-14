import type { CSSProperties } from "react";

type ConfettiProps = {
  count?: number;
  className?: string;
  colors?: string[];
};

const defaultColors = ["#D1477A", "#E8A33D", "#FBEAF0", "#8B9A7A"];
const shapeCycle = ["circle", "rect", "triangle"] as const;

// Posisi dibuat deterministik (bukan random) supaya tidak beda antara
// render server & client (menghindari hydration error di Next.js).
function buildPieces(count: number, colors: string[]) {
  const pieces = [];
  for (let i = 0; i < count; i++) {
    pieces.push({
      left: `${(i * 37) % 100}%`,
      size: 6 + ((i * 13) % 10),
      color: colors[i % colors.length],
      shape: shapeCycle[i % shapeCycle.length],
      duration: `${6 + (i % 5)}s`,
      delay: `${(i % 6) * 0.4}s`,
      rotate: (i * 47) % 360,
    });
  }
  return pieces;
}

export default function Confetti({ count = 10, className = "", colors = defaultColors }: ConfettiProps) {
  const pieces = buildPieces(count, colors);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {pieces.map((p, i) => {
        const base: CSSProperties = {
          left: p.left,
          top: "-6%",
          animationDuration: p.duration,
          animationDelay: p.delay,
        };

        if (p.shape === "triangle") {
          return (
            <span
              key={i}
              className="absolute opacity-70 animate-auth-float"
              style={{
                ...base,
                width: 0,
                height: 0,
                borderLeft: `${p.size / 2}px solid transparent`,
                borderRight: `${p.size / 2}px solid transparent`,
                borderBottom: `${p.size}px solid ${p.color}`,
                transform: `rotate(${p.rotate}deg)`,
              }}
            />
          );
        }

        return (
          <span
            key={i}
            className="absolute opacity-70 animate-auth-float"
            style={{
              ...base,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: p.shape === "circle" ? "50%" : "2px",
              transform: `rotate(${p.rotate}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}