"use client";

import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  Camera,
  ExternalLink,
  Compass,
  Maximize2,
  X,
} from "lucide-react";
import { STADIUM_DATA, CLUB_INFO } from "@/data/clubData";

export function StadiumSection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = STADIUM_DATA.gallery[activePhotoIndex];

  return (
    <section
      id="estadio"
      className="py-20 sm:py-28 bg-aurinegro-black text-white relative overflow-hidden"
    >
      {/* Subtle diagonal BVB background texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bvb-stripes opacity-40 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-aurinegro-yellow text-aurinegro-black px-3.5 py-1 font-display font-black uppercase tracking-widest text-xs clip-bvb-tag mb-3">
              <MapPin className="w-3.5 h-3.5" />
              <span>NUESTRA CASA · SANTA ANA, ENTRE RÍOS</span>
            </div>
            <h2 className="font-display font-black uppercase italic text-4xl sm:text-6xl text-white leading-[0.95]">
              {STADIUM_DATA.name}
            </h2>
            <p className="mt-2 font-display font-bold uppercase tracking-wider text-lg sm:text-xl text-aurinegro-yellow">
              {STADIUM_DATA.tagline}
            </p>
          </div>

          <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
            {STADIUM_DATA.description}
          </p>
        </div>

        {/* 4 Stadium Technical Specs Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-10">
          {STADIUM_DATA.specs.map((spec) => (
            <div
              key={spec.label}
              className="bg-aurinegro-obsidian border-l-4 border-aurinegro-yellow border-y border-r border-y-aurinegro-slate border-r-aurinegro-slate p-4 sm:p-6"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-400">
                {spec.label}
              </p>
              <p className="font-display font-black text-3xl sm:text-4xl text-aurinegro-yellow mt-1 leading-none">
                {spec.value}
              </p>
              <p className="text-xs text-zinc-400 mt-2 leading-snug">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Immersive Interactive Gallery + Directions & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Main Gallery Viewer + Thumbnails */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-aurinegro-obsidian border border-aurinegro-slate overflow-hidden">
            <div
              onClick={() => setLightboxOpen(true)}
              className="relative h-72 sm:h-96 overflow-hidden cursor-pointer group"
            >
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aurinegro-black via-transparent to-black/25" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-aurinegro-black/80 border border-aurinegro-yellow/50 text-aurinegro-yellow px-3 py-1 text-xs font-display font-bold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5" />
                <span>
                  Galería {activePhotoIndex + 1}/{STADIUM_DATA.gallery.length}
                </span>
              </div>

              <button
                type="button"
                aria-label="Ampliar fotografía"
                className="absolute top-4 right-4 w-9 h-9 bg-aurinegro-yellow text-aurinegro-black inline-flex items-center justify-center opacity-90 group-hover:scale-105 transition-transform"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display font-black uppercase text-xl sm:text-2xl text-white">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-0.5">
                  {activePhoto.caption}
                </p>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2 p-3 bg-aurinegro-charcoal border-t border-aurinegro-slate">
              {STADIUM_DATA.gallery.map((item, idx) => {
                const selected = idx === activePhotoIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative h-16 sm:h-20 overflow-hidden border-2 transition-all focus:outline-none ${
                      selected
                        ? "border-aurinegro-yellow opacity-100"
                        : "border-transparent opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Integrated Google Map + Directions */}
          <div className="lg:col-span-5 bg-aurinegro-obsidian border border-aurinegro-slate flex flex-col justify-between overflow-hidden">
            {/* Embedded Map */}
            <div className="relative h-60 sm:h-64 w-full bg-aurinegro-charcoal border-b border-aurinegro-slate">
              <iframe
                title="Mapa ubicación Estadio 30 de Septiembre - Santa Ana, Entre Ríos"
                src="https://maps.google.com/maps?q=Santa+Ana,+Departamento+Federacion,+Entre+Rios,+Argentina&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="absolute bottom-3 left-3 bg-aurinegro-black/90 border border-aurinegro-yellow px-3 py-1 text-[11px] font-bold text-aurinegro-yellow">
                {CLUB_INFO.address}
              </span>
            </div>

            {/* How to Arrive */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-aurinegro-yellow mb-3">
                  <Compass className="w-5 h-5" />
                  <h3 className="font-display font-black uppercase tracking-wider text-xl text-white">
                    CÓMO LLEGAR AL FORTÍN
                  </h3>
                </div>

                <div className="space-y-3">
                  {STADIUM_DATA.directions.map((dir) => (
                    <div
                      key={dir.from}
                      className="p-3 bg-aurinegro-charcoal border-l-2 border-aurinegro-yellow"
                    >
                      <p className="font-display font-extrabold uppercase text-sm text-aurinegro-yellow">
                        {dir.from}
                      </p>
                      <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                        {dir.route}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Club+Social+y+Deportivo+Santa+Ana+Entre+Rios"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-aurinegro-yellow hover:bg-aurinegro-gold text-aurinegro-black font-display font-black uppercase tracking-wider text-sm py-3 transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Abrir GPS en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-w-4xl w-full bg-aurinegro-obsidian border-2 border-aurinegro-yellow overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar imagen"
                className="absolute top-4 right-4 w-10 h-10 bg-aurinegro-yellow text-aurinegro-black inline-flex items-center justify-center font-bold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-black uppercase text-xl text-white">
                  {activePhoto.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs font-extrabold uppercase text-aurinegro-yellow shrink-0">
                Estadio 30 de Septiembre
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
