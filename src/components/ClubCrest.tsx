import React from "react";

interface ClubCrestProps {
  className?: string;
  size?: number;
  showGlow?: boolean;
}

export function ClubCrest({
  className = "",
  size = 56,
  showGlow = false,
}: ClubCrestProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {showGlow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-aurinegro-yellow/30 blur-md"
        />
      )}
      <svg
        viewBox="0 0 120 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-[0_3px_8px_rgba(0,0,0,0.55)]"
        role="img"
        aria-label="Escudo oficial del Club Social y Deportivo Santa Ana (CSDSA)"
      >
        <defs>
          <linearGradient id="csdsaGoldRim" x1="0" y1="0" x2="120" y2="136" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF066" />
            <stop offset="50%" stopColor="#FDE100" />
            <stop offset="100%" stopColor="#C9A800" />
          </linearGradient>
          <clipPath id="csdsaInnerShield">
            <path d="M16 42H104V76C104 101 83 116 60 125C37 116 16 101 16 76V42Z" />
          </clipPath>
        </defs>

        {/* Top Founding Star */}
        <polygon
          points="60,2 63.2,9.2 71,9.8 65,14.8 66.8,22.4 60,18.2 53.2,22.4 55,14.8 49,9.8 56.8,9.2"
          fill="#FDE100"
        />

        {/* Outer Shield Silhouette */}
        <path
          d="M10 24C10 20.6863 12.6863 18 16 18H104C107.314 18 110 20.6863 110 24V76.5C110 105.8 86.2 122.4 60 132C33.8 122.4 10 105.8 10 76.5V24Z"
          fill="#09090B"
          stroke="url(#csdsaGoldRim)"
          strokeWidth="5"
        />

        {/* Top Monogram Header Band */}
        <path
          d="M16 24H104V42H16V24Z"
          fill="#09090B"
        />
        <text
          x="60"
          y="37"
          textAnchor="middle"
          fill="#FDE100"
          fontFamily="Arial Black, Impact, sans-serif"
          fontWeight="900"
          fontSize="13.5"
          letterSpacing="1.6"
        >
          C.S.D.S.A.
        </text>

        {/* Aurinegro Vertical Stripes Inside Shield */}
        <g clipPath="url(#csdsaInnerShield)">
          <rect x="16" y="42" width="88" height="86" fill="#09090B" />
          <rect x="16" y="42" width="17.6" height="86" fill="#FDE100" />
          <rect x="51.2" y="42" width="17.6" height="86" fill="#FDE100" />
          <rect x="86.4" y="42" width="17.6" height="86" fill="#FDE100" />
          {/* Diagonal Dynamic Sash */}
          <path d="M12 96L108 58V71L12 109V96Z" fill="#09090B" stroke="#FDE100" strokeWidth="2" />
          <text
            x="60"
            y="88"
            textAnchor="middle"
            fill="#FDE100"
            transform="rotate(-21.5 60 85)"
            fontFamily="Arial Black, sans-serif"
            fontWeight="900"
            fontSize="11"
            letterSpacing="2"
          >
            SANTA ANA
          </text>
        </g>

        {/* Horizontal Divider */}
        <line x1="13" y1="42" x2="107" y2="42" stroke="#FDE100" strokeWidth="3" />

        {/* Inner Shield Outline */}
        <path
          d="M16 42H104V76C104 101 83 116 60 125C37 116 16 101 16 76V42Z"
          stroke="#FDE100"
          strokeWidth="2"
        />

        {/* Founding Year Pill */}
        <rect x="41" y="104" width="38" height="14" rx="7" fill="#09090B" stroke="#FDE100" strokeWidth="1.8" />
        <text
          x="60"
          y="114"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Arial, sans-serif"
          fontWeight="800"
          fontSize="8.5"
          letterSpacing="1"
        >
          1939
        </text>
      </svg>
    </div>
  );
}

interface RivalBadgeProps {
  shortName: string;
  primaryColor: string;
  secondaryColor: string;
  size?: number;
}

export function RivalBadge({
  shortName,
  primaryColor,
  secondaryColor,
  size = 44,
}: RivalBadgeProps) {
  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0 select-none"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 80 90" className="w-full h-full drop-shadow">
        <path
          d="M8 14C8 10.686 10.686 8 14 8H66C69.314 8 72 10.686 72 14V49C72 68.5 56.5 79.5 40 86C23.5 79.5 8 68.5 8 49V14Z"
          fill={primaryColor}
          stroke={secondaryColor}
          strokeWidth="4.5"
        />
        <path
          d="M40 10H70V49C70 66.5 55.8 77.2 40 83.5V10Z"
          fill={secondaryColor}
          fillOpacity="0.22"
        />
        <rect x="10" y="29" width="60" height="22" fill="#09090B" fillOpacity="0.82" />
        <text
          x="40"
          y="44"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="13"
          letterSpacing="1"
        >
          {shortName}
        </text>
      </svg>
    </div>
  );
}
