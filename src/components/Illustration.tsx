import type { ReactNode } from "react";

export type IllustrationVariant = "eggs" | "chicken" | "turkey" | "poultry" | "defeather" | "hero";

const EGG_PATH = "M0,-48 C26,-48 40,-8 40,16 C40,40 22,50 0,50 C-22,50 -40,40 -40,16 C-40,-8 -26,-48 0,-48Z";

function Egg({ x, y, s = 1, fill = "#f8efdc" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={EGG_PATH} fill={fill} stroke="#d9c39a" strokeWidth={1.5} />
      <ellipse cx={-13} cy={-14} rx={7} ry={13} fill="#fff" opacity={0.55} transform="rotate(20 -13 -14)" />
    </g>
  );
}

function Feather({ x, y, r = 0, s = 1, fill = "#fff" }: { x: number; y: number; r?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0,0 C18,-24 24,-56 0,-90 C-24,-56 -18,-24 0,0Z" fill={fill} stroke="#cfc8b4" strokeWidth={1.5} />
      <path d="M0,4 L0,-84" stroke="#cfc8b4" strokeWidth={1.5} />
    </g>
  );
}

/** Hen, facing left. Origin = centre of body; feet at y = +92. */
function Hen({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const stroke = "#d8d2c0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g stroke="#d2b05c" strokeWidth={5} strokeLinecap="round">
        <path d="M-15 56 V90 M-15 90 l-12 4 M-15 90 l0 6 M-15 90 l10 5" />
        <path d="M22 56 V90 M22 90 l-12 4 M22 90 l0 6 M22 90 l10 5" />
      </g>
      <ellipse cx={80} cy={-40} rx={14} ry={46} transform="rotate(28 80 -40)" fill="#fff" stroke={stroke} strokeWidth={2} />
      <ellipse cx={92} cy={-28} rx={13} ry={42} transform="rotate(52 92 -28)" fill="#f6f1e4" stroke={stroke} strokeWidth={2} />
      <ellipse cx={0} cy={0} rx={85} ry={62} fill="#fdfbf6" stroke={stroke} strokeWidth={2} />
      <ellipse cx={14} cy={6} rx={46} ry={30} transform="rotate(-12 14 6)" fill="#efe9d8" stroke={stroke} strokeWidth={2} />
      <ellipse cx={-55} cy={-35} rx={30} ry={38} transform="rotate(-30 -55 -35)" fill="#fdfbf6" stroke={stroke} strokeWidth={2} />
      <circle cx={-77} cy={-55} r={28} fill="#fdfbf6" stroke={stroke} strokeWidth={2} />
      <g fill="#c0392b">
        <circle cx={-86} cy={-84} r={8} />
        <circle cx={-75} cy={-90} r={9} />
        <circle cx={-64} cy={-83} r={7} />
        <ellipse cx={-93} cy={-32} rx={6} ry={11} />
      </g>
      <polygon points="-103,-56 -120,-49 -103,-43" fill="#d2b05c" />
      <circle cx={-85} cy={-60} r={3.5} fill="#1a1d1b" />
    </g>
  );
}

/** Turkey, facing left. Origin = centre of body; feet at y = +88. */
function Turkey({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const fan = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
  const colors = ["#7a4a24", "#a8743a", "#c29d44"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fan.map((a, i) => (
        <rect key={a} x={-13} y={-135} width={26} height={100} rx={13} fill={colors[i % 3]} stroke="#5b3a1c" strokeWidth={1.5} transform={`translate(18 -5) rotate(${a})`} />
      ))}
      {fan.map((a, i) => (
        <rect key={`i${a}`} x={-8} y={-100} width={16} height={62} rx={8} fill={colors[(i + 1) % 3]} opacity={0.9} transform={`translate(18 -5) rotate(${a})`} />
      ))}
      <g stroke="#d2b05c" strokeWidth={5} strokeLinecap="round">
        <path d="M-10 52 V86 M-10 86 l-12 4 M-10 86 l10 5" />
        <path d="M26 52 V86 M26 86 l-12 4 M26 86 l10 5" />
      </g>
      <ellipse cx={0} cy={0} rx={70} ry={55} fill="#6b4423" stroke="#4a2f17" strokeWidth={2} />
      <ellipse cx={10} cy={5} rx={40} ry={28} fill="#8b5a2b" stroke="#4a2f17" strokeWidth={2} />
      <ellipse cx={-55} cy={-35} rx={18} ry={40} transform="rotate(-20 -55 -35)" fill="#d9a38f" />
      <circle cx={-68} cy={-75} r={17} fill="#cf7b6a" />
      <ellipse cx={-82} cy={-62} rx={5} ry={14} fill="#c0392b" />
      <polygon points="-84,-77 -99,-72 -84,-67" fill="#d2b05c" />
      <circle cx={-74} cy={-80} r={3} fill="#1a1d1b" />
    </g>
  );
}

function Scene({ variant }: { variant: IllustrationVariant }): ReactNode {
  switch (variant) {
    case "eggs":
      return (
        <>
          <rect width={400} height={300} fill="#f9f4e8" />
          <circle cx={318} cy={78} r={52} fill="#e2c882" opacity={0.4} />
          <path d="M0 232 Q200 202 400 232 V300 H0Z" fill="#b9d9c4" />
          <Egg x={150} y={170} fill="#f2dfc0" />
          <Egg x={205} y={160} s={1.05} />
          <Egg x={258} y={170} fill="#ecd4ae" />
          <Egg x={118} y={202} fill="#f8efdc" />
          <Egg x={178} y={210} fill="#ecd4ae" />
          <Egg x={236} y={212} fill="#f2dfc0" />
          <Egg x={290} y={202} fill="#f8efdc" />
          <path d="M55 212 Q200 252 345 212 L322 272 Q200 298 78 272Z" fill="#b98a4a" />
          <path d="M66 230 Q200 268 334 230 M72 248 Q200 286 328 248" fill="none" stroke="#8f6a33" strokeWidth={3} />
        </>
      );
    case "chicken":
      return (
        <>
          <rect width={400} height={300} fill="#dcece1" />
          <circle cx={324} cy={70} r={46} fill="#e2c882" opacity={0.5} />
          <path d="M0 238 Q200 208 400 238 V300 H0Z" fill="#b9d9c4" />
          <ellipse cx={205} cy={254} rx={100} ry={10} fill="#0f2d1f" opacity={0.12} />
          <Hen x={205} y={160} />
        </>
      );
    case "turkey":
      return (
        <>
          <rect width={400} height={300} fill="#f2e9d3" />
          <circle cx={66} cy={64} r={40} fill="#e2c882" opacity={0.5} />
          <path d="M0 236 Q200 208 400 236 V300 H0Z" fill="#cfe0c3" />
          <ellipse cx={215} cy={250} rx={95} ry={10} fill="#0f2d1f" opacity={0.12} />
          <Turkey x={215} y={160} />
        </>
      );
    case "poultry":
      return (
        <>
          <rect width={400} height={300} fill="#1a5236" />
          <circle cx={70} cy={60} r={90} fill="#2f8153" opacity={0.35} />
          <Feather x={330} y={150} r={28} s={1.35} />
          <rect x={70} y={150} width={260} height={110} rx={16} fill="#d8c49a" />
          {[115, 165, 215, 265].map((px, i) => (
            <Egg key={`a${px}`} x={px} y={192} s={0.55} fill={i % 2 ? "#f2dfc0" : "#f8efdc"} />
          ))}
          {[115, 165, 215, 265].map((px, i) => (
            <Egg key={`b${px}`} x={px} y={228} s={0.55} fill={i % 2 ? "#f8efdc" : "#ecd4ae"} />
          ))}
          <rect x={62} y={234} width={276} height={40} rx={14} fill="#c9b27f" />
        </>
      );
    case "defeather":
      return (
        <>
          <rect width={400} height={300} fill="#f9f4e8" />
          <path d="M0 240 Q200 212 400 240 V300 H0Z" fill="#b9d9c4" />
          <ellipse cx={190} cy={256} rx={95} ry={10} fill="#0f2d1f" opacity={0.12} />
          <Hen x={190} y={165} s={0.92} />
          <Feather x={318} y={130} r={40} s={0.75} />
          <Feather x={338} y={215} r={-30} s={0.6} fill="#efe9d8" />
          <Feather x={72} y={110} r={-50} s={0.6} />
          <Feather x={302} y={62} r={20} s={0.5} fill="#efe9d8" />
          <Feather x={52} y={205} r={-18} s={0.5} />
        </>
      );
    case "hero":
    default:
      return (
        <>
          <rect width={400} height={300} fill="#f9f4e8" />
          <circle cx={200} cy={110} r={92} fill="#e2c882" opacity={0.3} />
          <path d="M0 232 Q200 204 400 232 V300 H0Z" fill="#b9d9c4" />
          <Hen x={112} y={178} s={0.62} />
          <Turkey x={290} y={178} s={0.62} />
          <Egg x={170} y={262} s={0.5} fill="#f2dfc0" />
          <Egg x={205} y={266} s={0.5} />
          <Egg x={240} y={262} s={0.5} fill="#ecd4ae" />
        </>
      );
  }
}

const labels: Record<IllustrationVariant, string> = {
  eggs: "Illustration of fresh eggs in a basket",
  chicken: "Illustration of a chicken",
  turkey: "Illustration of a turkey",
  poultry: "Illustration of poultry products on a tray",
  defeather: "Illustration of a chicken with feathers",
  hero: "Illustration of a chicken, a turkey and eggs",
};

export default function Illustration({ variant, label }: { variant: IllustrationVariant; label?: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label ?? labels[variant]} className="h-full w-full">
      <Scene variant={variant} />
    </svg>
  );
}
