"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Instagram,
  Radio,
  ShoppingBag,
  ChevronRight,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { ClubCrest } from "./ClubCrest";
import { CLUB_INFO, NEXT_MATCH } from "@/data/clubData";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "El Club", href: "#el-club" },
  { label: "Fútbol", href: "#plantel" },
  { label: "Noticias", href: "#noticias" },
  { label: "Estadio", href: "#estadio" },
  { label: "Socios / Tienda", href: "#socios" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Institutional BVB-inspired Yellow Strip */}
      <div className="bg-aurinegro-yellow text-aurinegro-black text-xs font-bold tracking-wide border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-aurinegro-black animate-pulse" />
            <span className="font-display uppercase tracking-wider text-xs sm:text-sm font-extrabold truncate">
              {CLUB_INFO.name} · Fundado el 30/09/1939
            </span>
            <span className="hidden md:inline text-black/70 font-semibold">
              | {CLUB_INFO.league} (Entre Ríos)
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={CLUB_INFO.deporteAlDiaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 hover:underline font-extrabold"
              title="Cobertura regional en Deporte al Día Chajarí"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Liga: {CLUB_INFO.deporteAlDiaHandle}</span>
            </a>
            <a
              href={CLUB_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-aurinegro-black text-aurinegro-yellow px-2.5 py-0.5 rounded-sm font-display uppercase tracking-wider text-xs font-extrabold hover:bg-aurinegro-charcoal transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{CLUB_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b-2 border-aurinegro-yellow ${
          scrolled
            ? "bg-aurinegro-black/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.75)] py-2"
            : "bg-aurinegro-black py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo + Crest */}
          <a
            href="#inicio"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <ClubCrest
              size={scrolled ? 48 : 54}
              showGlow
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-aurinegro-yellow leading-none">
                EL AURINEGRO · 1939
              </span>
              <span className="font-display font-black uppercase text-xl sm:text-2xl tracking-tight text-white leading-tight group-hover:text-aurinegro-yellow transition-colors">
                DEPORTIVO SANTA ANA
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 font-display font-extrabold uppercase tracking-wider text-base text-zinc-200 hover:text-aurinegro-yellow transition-colors group"
              >
                {link.label}
                <span className="absolute left-3.5 right-3.5 bottom-0.5 h-0.5 bg-aurinegro-yellow scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </a>
            ))}
          </nav>

          {/* Desktop Actions & Social Quick Access */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={CLUB_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram oficial @csdsa.oficial"
              className="w-10 h-10 inline-flex items-center justify-center border border-aurinegro-slate bg-aurinegro-obsidian text-zinc-300 hover:text-aurinegro-black hover:bg-aurinegro-yellow hover:border-aurinegro-yellow transition-all duration-200"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href="#socios"
              className="inline-flex items-center gap-2 bg-aurinegro-yellow hover:bg-aurinegro-gold text-aurinegro-black font-display font-black uppercase tracking-wider text-sm px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-yellow"
            >
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              <span>Hacete Socio</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={CLUB_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @csdsa.oficial"
              className="w-10 h-10 inline-flex items-center justify-center border border-aurinegro-slate bg-aurinegro-obsidian text-aurinegro-yellow md:hidden"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              className="w-11 h-11 inline-flex items-center justify-center bg-aurinegro-yellow text-aurinegro-black font-bold"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-aurinegro-obsidian border-t border-aurinegro-slate px-4 pt-4 pb-6 space-y-4">
            <nav className="flex flex-col divide-y divide-aurinegro-slate/70">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 flex items-center justify-between font-display font-black uppercase tracking-wider text-lg text-white hover:text-aurinegro-yellow"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-5 h-5 text-aurinegro-yellow" />
                </a>
              ))}
            </nav>

            {/* Quick Next Match Card inside Mobile Nav */}
            <div className="p-3.5 bg-aurinegro-charcoal border-l-4 border-aurinegro-yellow">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-aurinegro-yellow">
                Próximo Partido · Semifinal Ida
              </p>
              <p className="font-display font-black uppercase text-base text-white mt-0.5">
                {NEXT_MATCH.homeTeam.name} vs. {NEXT_MATCH.awayTeam.name}
              </p>
              <p className="text-xs text-zinc-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-aurinegro-yellow shrink-0" />
                {NEXT_MATCH.dateLabel} · 17:30 hs · Estadio 30 de Septiembre
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="#socios"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase tracking-wider py-3 text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Socios y Tienda
              </a>
              <a
                href={CLUB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-aurinegro-yellow/60 text-aurinegro-yellow font-display font-black uppercase tracking-wider py-3 text-sm"
              >
                <Instagram className="w-4 h-4" />
                @csdsa.oficial
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
