type CakeIllustrationProps = {
  size?: number;
  className?: string;
};

function dotsRow(y: number, xStart: number, xEnd: number, count: number, r: number, color: string) {
  const dots = [];
  const step = (xEnd - xStart) / (count - 1);
  for (let i = 0; i < count; i++) {
    dots.push(<circle key={i} cx={xStart + i * step} cy={y} r={r} fill={color} />);
  }
  return dots;
}

function sprinkle(x: number, y: number, rotate: number, color: string) {
  return (
    <rect
      x={x}
      y={y}
      width="6"
      height="2.2"
      rx="1.1"
      fill={color}
      transform={`rotate(${rotate} ${x + 3} ${y + 1.1})`}
    />
  );
}

export default function CakeIllustration({ size = 260, className = "" }: CakeIllustrationProps) {
  const candles = [
    { x: 105, h: 34 },
    { x: 125, h: 42 },
    { x: 145, h: 30 },
  ];

  return (
    <svg
      width={size}
      height={size * 0.88}
      viewBox="0 0 260 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter id="cakeGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <ellipse cx="130" cy="206" rx="102" ry="11" fill="#3B2417" opacity="0.08" />

      {/* tier bawah */}
      <rect x="30" y="148" width="200" height="56" rx="14" fill="#FFFFFF" />
      {dotsRow(150, 40, 220, 13, 3.4, "#FBEAF0")}
      <rect x="30" y="176" width="200" height="8" fill="#E8A33D" opacity="0.35" />

      {/* tier tengah */}
      <rect x="58" y="104" width="144" height="48" rx="13" fill="#FBEAF0" />
      {dotsRow(106, 66, 194, 11, 3, "#FFFFFF")}
      {sprinkle(78, 122, 20, "#D1477A")}
      {sprinkle(150, 128, -15, "#E8A33D")}
      {sprinkle(120, 118, 40, "#D1477A")}
      {sprinkle(175, 116, 10, "#3B2417")}

      {/* tier atas */}
      <rect x="88" y="66" width="84" height="42" rx="12" fill="#FFFFFF" />
      {dotsRow(68, 94, 166, 8, 2.8, "#FBEAF0")}
      {sprinkle(100, 84, -10, "#E8A33D")}
      {sprinkle(140, 90, 25, "#D1477A")}

      {/* ceri */}
      <circle cx="130" cy="60" r="7" fill="#D1477A" />
      <path d="M130 53 Q134 46 140 46" stroke="#639922" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* lilin dengan glow + flicker */}
      {candles.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={66 - c.h} width="6" height={c.h} rx="3" fill="#E8A33D" />
          <circle
            cx={c.x + 3}
            cy={66 - c.h - 6}
            r="9"
            fill="#FFD98A"
            opacity="0.35"
            filter="url(#cakeGlow)"
          />
          <ellipse
            className="animate-auth-flicker"
            cx={c.x + 3}
            cy={66 - c.h - 5}
            rx="4.5"
            ry="7.5"
            fill="#FFD98A"
            style={{ transformOrigin: `${c.x + 3}px ${66 - c.h}px`, animationDelay: `${i * 0.3}s` }}
          />
        </g>
      ))}
    </svg>
  );
}