import React from "react";
import {
  Instagram,
  Heart,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Radio,
} from "lucide-react";
import { ClubCrest } from "./ClubCrest";
import {
  CLUB_INFO,
  OFFICIAL_SPONSORS,
  INSTAGRAM_FEED,
} from "@/data/clubData";

export function Footer() {
  return (
    <footer className="bg-aurinegro-black text-white border-t-4 border-aurinegro-yellow">
      {/* 1. VISUAL INSTAGRAM FEED (@csdsa.oficial) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 border-b border-aurinegro-slate">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-aurinegro-yellow">
              COMUNIDAD DIGITAL AURINEGRA
            </span>
            <h2 className="font-display font-black uppercase italic text-3xl sm:text-4xl text-white leading-none mt-1">
              EN VIVO DESDE {CLUB_INFO.instagramHandle}
            </h2>
          </div>

          <a
            href={CLUB_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-aurinegro-yellow hover:bg-aurinegro-gold text-aurinegro-black font-display font-black uppercase tracking-wider text-sm px-5 py-2.5 transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Seguir en Instagram</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INSTAGRAM_FEED.map((post) => (
            <a
              key={post.id}
              href={CLUB_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-aurinegro-obsidian border border-aurinegro-slate hover:border-aurinegro-yellow overflow-hidden block"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-aurinegro-black/85 border border-aurinegro-yellow/50 text-aurinegro-yellow font-display font-black uppercase text-[11px] px-2.5 py-0.5">
                  {post.tag}
                </span>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-aurinegro-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-4 flex flex-col justify-between">
                  <p className="text-xs text-zinc-200 line-clamp-4 leading-relaxed">
                    {post.caption}
                  </p>
                  <div className="flex items-center justify-between text-xs font-bold text-aurinegro-yellow pt-2 border-t border-aurinegro-slate">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 fill-aurinegro-yellow" />
                        {post.likes}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" />
                        {post.comments}
                      </span>
                    </div>
                    <span>Ver post →</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 flex items-center justify-between bg-aurinegro-obsidian">
                <span className="text-xs font-bold text-zinc-300 truncate">
                  {CLUB_INFO.instagramHandle}
                </span>
                <Instagram className="w-4 h-4 text-aurinegro-yellow shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* 2. SPONSORS OFICIALES */}
      <div className="bg-aurinegro-obsidian border-b border-aurinegro-slate py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.25em] text-zinc-400 mb-6">
            SPONSORS Y EMPRESAS QUE ACOMPAÑAN AL AURINEGRO
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {OFFICIAL_SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="p-3.5 bg-aurinegro-charcoal border border-aurinegro-slate hover:border-aurinegro-yellow/60 transition-colors flex flex-col items-center justify-center text-center"
              >
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-aurinegro-yellow">
                  {sponsor.tier}
                </span>
                <span className="font-display font-black uppercase text-sm text-zinc-200 mt-1 leading-tight">
                  {sponsor.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MAIN INSTITUTIONAL FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <ClubCrest size={56} />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-aurinegro-yellow">
                  {CLUB_INFO.nickname} · {CLUB_INFO.foundedYear}
                </p>
                <p className="font-display font-black uppercase text-2xl text-white leading-none mt-0.5">
                  {CLUB_INFO.shortName}
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Sitio web oficial del{" "}
              <strong className="text-zinc-200">{CLUB_INFO.name}</strong>.
              Afiliado a la {CLUB_INFO.league}, Federación Entrerriana de Fútbol
              y Consejo Federal del Fútbol Argentino.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-black uppercase tracking-wider text-base text-aurinegro-yellow mb-4">
              Secciones
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              {[
                { label: "Inicio", href: "#inicio" },
                { label: "Match Center", href: "#match-center" },
                { label: "Noticias y Liga", href: "#noticias" },
                { label: "El Club (1939)", href: "#el-club" },
                { label: "Estadio 30 de Septiembre", href: "#estadio" },
                { label: "Plantel Superior", href: "#plantel" },
                { label: "Socios y Tienda", href: "#socios" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-aurinegro-yellow transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Football Ecosystem Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-black uppercase tracking-wider text-base text-aurinegro-yellow mb-4">
              Comunidad y Medios
            </h3>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li>
                <a
                  href={CLUB_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-aurinegro-yellow transition-colors"
                >
                  <Instagram className="w-4 h-4 text-aurinegro-yellow shrink-0" />
                  <span>Instagram Oficial ({CLUB_INFO.instagramHandle})</span>
                </a>
              </li>
              <li>
                <a
                  href={CLUB_INFO.deporteAlDiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-aurinegro-yellow transition-colors"
                >
                  <Radio className="w-4 h-4 text-aurinegro-yellow shrink-0" />
                  <span>
                    Cobertura Liga ({CLUB_INFO.deporteAlDiaHandle})
                  </span>
                </a>
              </li>
              <li className="text-xs text-zinc-500 pt-1 leading-relaxed">
                Atención en Secretaría del Club: Lunes a Viernes de 17:00 a
                20:30 hs · Sábados de 09:00 a 12:30 hs.
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-black uppercase tracking-wider text-base text-aurinegro-yellow mb-4">
              Contacto Oficial
            </h3>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-aurinegro-yellow shrink-0 mt-0.5" />
                <span>
                  {CLUB_INFO.stadium}
                  <br />
                  <span className="text-zinc-400 text-xs">
                    {CLUB_INFO.address}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-aurinegro-yellow shrink-0" />
                <span>{CLUB_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-aurinegro-yellow shrink-0" />
                <span>{CLUB_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 pt-6 border-t border-aurinegro-slate flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {CLUB_INFO.name} ({CLUB_INFO.acronym}).
            Todos los derechos reservados.
          </p>
          <p className="font-display font-bold uppercase tracking-wider text-zinc-400">
            SANTA ANA · ENTRE RÍOS · ARGENTINA 💛🖤
          </p>
        </div>
      </div>
    </footer>
  );
}
