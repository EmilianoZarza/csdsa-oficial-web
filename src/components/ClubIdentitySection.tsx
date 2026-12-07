import React from "react";
import { Award, Users, HeartHandshake, Sparkles } from "lucide-react";
import { ClubCrest } from "./ClubCrest";
import { CLUB_INFO } from "@/data/clubData";

const PILLARS = [
  {
    icon: Award,
    value: "1939",
    label: "Año de Fundación",
    desc: "Más de ocho décadas defendiendo los colores amarillo y negro en el norte entrerriano.",
  },
  {
    icon: Users,
    value: "+1.150",
    label: "Socios Activos",
    desc: "El corazón social, cultural y deportivo de las familias de Santa Ana y colonias vecinas.",
  },
  {
    icon: Sparkles,
    value: "7 Cat.",
    label: "Fútbol Formativo y Fem.",
    desc: "Escuelita, Inferiores, Reserva, Primera Masculina y Primera Femenina en competencia.",
  },
  {
    icon: HeartHandshake,
    value: "100%",
    label: "Sentido de Pertenencia",
    desc: "Trabajo ad honorem, obras permanentes y orgullo santanero cada fin de semana.",
  },
];

export function ClubIdentitySection() {
  return (
    <section
      id="el-club"
      className="py-16 sm:py-20 bg-aurinegro-obsidian border-y border-aurinegro-slate relative overflow-hidden"
    >
      <div className="absolute inset-0 bvb-grid-bg pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Institutional Manifesto */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-4 mb-5">
              <ClubCrest size={72} showGlow />
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-aurinegro-yellow">
                  IDENTIDAD INSTITUCIONAL
                </span>
                <h2 className="font-display font-black uppercase italic text-3xl sm:text-4xl text-white leading-none mt-1">
                  EL ORGULLO DE SANTA ANA
                </h2>
              </div>
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Nacido el <strong className="text-white">30 de septiembre de 1939</strong>, el{" "}
              <strong className="text-aurinegro-yellow">{CLUB_INFO.name}</strong>{" "}
              forjó una identidad inconfundible en la{" "}
              <strong className="text-white">{CLUB_INFO.league}</strong>. Somos
              el club del pueblo, de las tardes de domingo en familia y de una
              camiseta aurinegra que se transpira desde infantiles hasta
              Primera.
            </p>

            <div className="mt-6 pl-4 border-l-4 border-aurinegro-yellow">
              <p className="font-display font-extrabold uppercase italic text-lg sm:text-xl text-white">
                &ldquo;En Santa Ana no solo alentamos a un equipo: defendemos la
                historia de nuestros abuelos y el futuro de nuestros gurises.&rdquo;
              </p>
            </div>
          </div>

          {/* Right 4 Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-5 sm:p-6 bg-aurinegro-charcoal border border-aurinegro-slate hover:border-aurinegro-yellow transition-colors group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display font-black text-3xl sm:text-4xl text-aurinegro-yellow">
                      {item.value}
                    </span>
                    <div className="w-10 h-10 bg-aurinegro-black border border-aurinegro-slate inline-flex items-center justify-center text-aurinegro-yellow group-hover:bg-aurinegro-yellow group-hover:text-aurinegro-black transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display font-black uppercase tracking-wider text-lg text-white">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
