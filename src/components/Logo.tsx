import React from "react";

interface LogoProps {
  variant?: "light" | "dark";
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Premier Electronics Brand Mark
 * Vector recreation of our modern PE + lightning bolt monogram
 * for crisp rendering at every DPI on light or dark backgrounds.
 */
export function LogoMark({
  variant = "light",
  className = "h-10 w-10",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const pColor = variant === "dark" ? "#FFFFFF" : "#0F172A";
  const eColor = variant === "dark" ? "#3B82F6" : "#2563EB";
  const cutColor = variant === "dark" ? "#0B1220" : "#FFFFFF";
  const boltColor = "#F59E0B";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp geometric rounded tile on dark/light */}
      <rect
        x="2"
        y="2"
        width="116"
        height="116"
        rx="26"
        fill={variant === "dark" ? "#0B1220" : "#FFFFFF"}
        stroke={variant === "dark" ? "rgba(59,130,246,0.3)" : "rgba(15,23,42,0.08)"}
        strokeWidth="2.5"
      />
      {/* Letter P */}
      <path
        d="M20 26H43C55.5 26 63.5 33.4 63.5 45.2C63.5 57.2 55.5 64.8 43 64.8H33.5V94H20V26ZM33.5 38.2V52.6H42C47.5 52.6 50.6 49.9 50.6 45.4C50.6 40.9 47.5 38.2 42 38.2H33.5Z"
        fill={pColor}
      />
      {/* Letter E */}
      <path
        d="M65 26H101V38.2H78.4V53.5H98V65.5H78.4V81.8H101V94H65V26Z"
        fill={eColor}
      />
      {/* Negative-space diagonal lightning cutout */}
      <path
        d="M69 20L42 66H59.5L49 102L80 51H61.5L69 20Z"
        fill={cutColor}
      />
      {/* Electric amber-gold lightning bolt */}
      <path
        d="M67.2 26.5L46.5 63.5H61.5L52.8 94.5L75.5 54H60.2L67.2 26.5Z"
        fill={boltColor}
      />
    </svg>
  );
}

export function Logo({
  variant = "light",
  showText = true,
  size = "md",
  className = "",
}: LogoProps) {
  const iconSizes = {
    sm: "h-8 w-8 sm:h-9 sm:w-9",
    md: "h-9 w-9 sm:h-10 sm:w-10",
    lg: "h-11 w-11 sm:h-12 sm:w-12",
  };
  const titleSizes = {
    sm: "text-sm sm:text-base",
    md: "text-[15px] sm:text-lg",
    lg: "text-lg sm:text-xl",
  };

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <LogoMark variant={variant} className={`${iconSizes[size]} shrink-0`} />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-tight whitespace-nowrap ${titleSizes[size]} ${
              variant === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Premier{" "}
            <span className={variant === "dark" ? "text-blue-400" : "text-blue-600"}>
              Electronics
            </span>
          </span>
          <span
            className={`mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] whitespace-nowrap ${
              variant === "dark" ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Est. 2001 • Thrissur
          </span>
        </span>
      )}
    </span>
  );
}
