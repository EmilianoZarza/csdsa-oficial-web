"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  ShoppingBag,
  Check,
  QrCode,
  Sparkles,
} from "lucide-react";
import { ClubCrest } from "./ClubCrest";
import { CLUB_INFO } from "@/data/clubData";

function JerseyIllustration({ variant }: { variant: "titular" | "alternativa" }) {
  const isHome = variant === "titular";
  return (
    <svg
      viewBox="0 0 280 300"
      className="w-56 sm:w-64 h-auto mx-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105"
      role="img"
      aria-label={`Camiseta oficial ${variant} Club Social y Deportivo Santa Ana`}
    >
      <defs>
        <clipPath id={`jerseyBody-${variant}`}>
          <path d="M84 32 L112 20 C125 36 155 36 168 20 L196 32 L248 76 L224 122 L196 106 L196 270 L84 270 L84 106 L56 122 L32 76 Z" />
        </clipPath>
      </defs>

      <g clipPath={`url(#jerseyBody-${variant})`}>
        {/* Base */}
        <rect
          x="25"
          y="15"
          width="230"
          height="265"
          fill={isHome ? "#FDE100" : "#0E0E12"}
        />

        {isHome ? (
          <>
            {/* Traditional Aurinegro Vertical Bastones */}
            <rect x="84" y="20" width="22" height="260" fill="#09090B" />
            <rect x="129" y="20" width="22" height="260" fill="#09090B" />
            <rect x="174" y="20" width="22" height="260" fill="#09090B" />
            {/* Black Raglan Sleeves */}
            <polygon points="30,70 84,32 84,112 52,126" fill="#09090B" />
            <polygon points="250,70 196,32 196,112 228,126" fill="#09090B" />
            {/* Yellow Sleeve Cuffs */}
            <line x1="32" y1="77" x2="57" y2="122" stroke="#FDE100" strokeWidth="9" />
            <line x1="248" y1="77" x2="223" y2="122" stroke="#FDE100" strokeWidth="9" />
          </>
        ) : (
          <>
            {/* Stealth Black Edition with Diagonal BVB Yellow Sash */}
            <polygon points="65,260 205,40 226,54 86,274" fill="#FDE100" fillOpacity="0.9" />
            <polygon points="90,270 218,68 226,74 98,275" fill="#FDE100" fillOpacity="0.35" />
            <line x1="32" y1="77" x2="57" y2="122" stroke="#FDE100" strokeWidth="8" />
            <line x1="248" y1="77" x2="223" y2="122" stroke="#FDE100" strokeWidth="8" />
          </>
        )}

        {/* Sponsor Chest Bar */}
        <rect
          x="96"
          y="132"
          width="88"
          height="26"
          rx="2"
          fill={isHome ? "#09090B" : "#18181D"}
          stroke="#FDE100"
          strokeWidth="1.5"
        />
        <text
          x="140"
          y="149"
          textAnchor="middle"
          fill="#FDE100"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="10.5"
          letterSpacing="1.4"
        >
          SANTA ANA
        </text>

        {/* Crest Mini Emblem on Left Chest */}
        <circle
          cx="164"
          cy="94"
          r="11"
          fill="#09090B"
          stroke="#FDE100"
          strokeWidth="2"
        />
        <text
          x="164"
          y="97"
          textAnchor="middle"
          fill="#FDE100"
          fontFamily="Arial Black, sans-serif"
          fontSize="5.5"
          fontWeight="900"
        >
          CSDSA
        </text>

        {/* 1939 Hem Tag */}
        <rect x="94" y="246" width="28" height="12" fill="#09090B" stroke="#FDE100" strokeWidth="1" />
        <text
          x="108"
          y="255"
          textAnchor="middle"
          fill="#FDE100"
          fontSize="7"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          1939
        </text>
      </g>

      {/* Collar & Jersey Outline */}
      <path
        d="M84 32 L112 20 C125 36 155 36 168 20 L196 32 L248 76 L224 122 L196 106 L196 270 L84 270 L84 106 L56 122 L32 76 Z"
        fill="none"
        stroke="#FDE100"
        strokeWidth="2.5"
      />
      <path
        d="M112 20 C125 40 155 40 168 20"
        fill="none"
        stroke={isHome ? "#09090B" : "#FDE100"}
        strokeWidth="5"
      />
    </svg>
  );
}

export function MembersAndStoreSection() {
  const [kitVariant, setKitVariant] = useState<"titular" | "alternativa">(
    "titular"
  );
  const [selectedSize, setSelectedSize] = useState("L");
  const [reservedKit, setReservedKit] = useState(false);

  const [memberName, setMemberName] = useState("");
  const [memberPlan, setMemberPlan] = useState("Socio Pleno Individual");
  const [memberSubmitted, setMemberSubmitted] = useState(false);

  const handleMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) return;
    setMemberSubmitted(true);
  };

  return (
    <section
      id="socios"
      className="py-20 sm:py-24 bg-aurinegro-yellow text-aurinegro-black relative overflow-hidden"
    >
      {/* Subtle Geometric Texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#09090B 1.25px, transparent 1.25px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT 6 COLS: CAMPAÑA DE SOCIOS + CARNET DIGITAL */}
          <div className="lg:col-span-6 bg-aurinegro-black text-white p-6 sm:p-9 shadow-2xl flex flex-col justify-between border-b-4 border-white">
            <div>
              <div className="inline-flex items-center gap-2 bg-aurinegro-yellow text-aurinegro-black px-3 py-1 font-display font-black uppercase tracking-widest text-xs mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>CAMPAÑA DE SOCIOS 2027</span>
              </div>

              <h2 className="font-display font-black uppercase italic text-3xl sm:text-5xl text-white leading-[0.95]">
                TU LUGAR EN EL 30 DE SEPTIEMBRE
              </h2>

              <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                Ser socio del <strong className="text-aurinegro-yellow">CSDSA</strong>{" "}
                es sostener las inferiores, las obras del predio y entrar sin
                cargo a cada partido de local del Aurinegro en la Liga de Chajarí.
              </p>

              {/* Digital Membership Card Preview */}
              <div className="mt-6 p-5 bg-gradient-to-br from-aurinegro-charcoal via-aurinegro-obsidian to-black border-2 border-aurinegro-yellow/80 relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
                  <ClubCrest size={140} />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <ClubCrest size={46} />
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-aurinegro-yellow">
                        CARNET DIGITAL OFICIAL
                      </p>
                      <p className="font-display font-black uppercase text-lg text-white leading-tight">
                        {CLUB_INFO.shortName}
                      </p>
                    </div>
                  </div>
                  <QrCode className="w-9 h-9 text-aurinegro-yellow shrink-0" />
                </div>

                <div className="mt-5 pt-3 border-t border-aurinegro-slate flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      Titular
                    </p>
                    <p className="font-display font-black uppercase text-lg text-aurinegro-yellow">
                      {memberName.trim() || "TU NOMBRE AQUÍ"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      Categoría
                    </p>
                    <p className="text-xs font-extrabold text-white">
                      {memberPlan}
                    </p>
                  </div>
                </div>
              </div>

              {/* Benefits Bullets */}
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-zinc-200 font-medium">
                {[
                  "Ingreso libre de local (Fase Regular)",
                  "35% OFF en Temporada de Pileta",
                  "15% OFF en Tienda Aurinegra",
                  "Prioridad en alquiler de Quincho",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-aurinegro-yellow shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Interactive Pre-Registration */}
            <form onSubmit={handleMemberSubmit} className="mt-6 pt-5 border-t border-aurinegro-slate">
              {memberSubmitted ? (
                <div className="p-4 bg-aurinegro-yellow/15 border border-aurinegro-yellow text-aurinegro-yellow text-sm font-bold">
                  ¡Solicitud registrada para {memberName}! Secretaría del CSDSA
                  te enviará el link de alta y tu carnet digital por WhatsApp.
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={memberName}
                      onChange={(e) => setMemberName(e.target.value)}
                      placeholder="Nombre y Apellido (mirá tu carnet)"
                      aria-label="Nombre y Apellido"
                      className="w-full px-3.5 py-2.5 bg-aurinegro-charcoal border border-aurinegro-slate text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-aurinegro-yellow"
                    />
                    <select
                      value={memberPlan}
                      onChange={(e) => setMemberPlan(e.target.value)}
                      aria-label="Categoría de socio"
                      className="w-full px-3.5 py-2.5 bg-aurinegro-charcoal border border-aurinegro-slate text-white text-sm focus:outline-none focus:border-aurinegro-yellow"
                    >
                      <option>Socio Pleno Individual</option>
                      <option>Grupo Familiar Santanero</option>
                      <option>Socio Protector / Interior</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-aurinegro-yellow hover:bg-aurinegro-gold text-aurinegro-black font-display font-black uppercase tracking-wider text-base py-3 transition-colors"
                  >
                    Solicitar Alta de Socio Online
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* RIGHT 6 COLS: TIENDA OFICIAL AURINEGRA */}
          <div className="lg:col-span-6 bg-white text-aurinegro-black p-6 sm:p-9 shadow-2xl border-b-4 border-aurinegro-black flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 bg-aurinegro-black text-aurinegro-yellow px-3 py-1 font-display font-black uppercase tracking-widest text-xs">
                  <ShoppingBag className="w-4 h-4" />
                  <span>TIENDA OFICIAL CSDSA</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  <Sparkles className="w-3.5 h-3.5" />
                  Colección 2026/27
                </span>
              </div>

              <h3 className="font-display font-black uppercase italic text-3xl sm:text-5xl text-aurinegro-black leading-[0.95]">
                LA PIEL DEL AURINEGRO
              </h3>

              {/* Kit Switcher */}
              <div className="mt-4 inline-flex border-2 border-aurinegro-black p-0.5 bg-zinc-100">
                <button
                  type="button"
                  onClick={() => {
                    setKitVariant("titular");
                    setReservedKit(false);
                  }}
                  className={`px-4 py-1.5 font-display font-black uppercase text-xs sm:text-sm tracking-wider transition-colors ${
                    kitVariant === "titular"
                      ? "bg-aurinegro-black text-aurinegro-yellow"
                      : "text-aurinegro-black hover:bg-zinc-200"
                  }`}
                >
                  Camiseta Titular
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setKitVariant("alternativa");
                    setReservedKit(false);
                  }}
                  className={`px-4 py-1.5 font-display font-black uppercase text-xs sm:text-sm tracking-wider transition-colors ${
                    kitVariant === "alternativa"
                      ? "bg-aurinegro-black text-aurinegro-yellow"
                      : "text-aurinegro-black hover:bg-zinc-200"
                  }`}
                >
                  Edición Nocturna
                </button>
              </div>

              {/* Interactive Kit Display Stage */}
              <div className="my-5 py-6 px-4 bg-gradient-to-b from-aurinegro-obsidian to-aurinegro-charcoal border border-aurinegro-black relative">
                <JerseyIllustration variant={kitVariant} />
                <span className="absolute top-3 right-3 bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase text-xs px-2.5 py-1">
                  TELA DRY-PRO
                </span>
              </div>
            </div>

            {/* Price, Sizes & Reserve CTA */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-zinc-500">
                    {kitVariant === "titular"
                      ? "Modelo Bastones Tradicionales 1939"
                      : "Modelo Alternativo Franja Aurinegra"}
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="font-display font-black text-3xl text-aurinegro-black">
                      $48.000
                    </span>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5">
                      Socios: $40.800
                    </span>
                  </div>
                </div>

                {/* Size Selector */}
                <div className="flex items-center gap-1.5">
                  {["S", "M", "L", "XL", "XXL"].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setReservedKit(false);
                      }}
                      className={`w-9 h-9 font-display font-black text-sm border-2 transition-colors ${
                        selectedSize === size
                          ? "bg-aurinegro-black text-aurinegro-yellow border-aurinegro-black"
                          : "bg-white text-aurinegro-black border-zinc-300 hover:border-aurinegro-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReservedKit(true)}
                className="w-full bg-aurinegro-black hover:bg-aurinegro-charcoal text-aurinegro-yellow font-display font-black uppercase tracking-wider text-base py-3.5 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {reservedKit
                    ? `¡Reservada Talle ${selectedSize} en Secretaría!`
                    : `Reservar Camiseta (${kitVariant.toUpperCase()} · Talle ${selectedSize})`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
