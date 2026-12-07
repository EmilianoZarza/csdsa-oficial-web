"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/clubData";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="inicio"
      className="relative w-full min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] flex items-end bg-aurinegro-black overflow-hidden"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== activeIndex}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === activeIndex ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-[7000ms] ease-out"
          />
          {/* BVB High-Contrast Multi-layer Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-aurinegro-black via-aurinegro-black/75 to-aurinegro-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-aurinegro-black/95 via-aurinegro-black/55 to-transparent" />
          <div className="absolute inset-0 bvb-stripes opacity-50 pointer-events-none" />
        </div>
      ))}

      {/* Decorative Left BVB Vertical Accent */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute left-0 top-0 bottom-0 w-2 bg-aurinegro-yellow z-10"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pb-24">
        <div className="max-w-3xl">
          {/* Slanted Yellow Category Tag */}
          <div className="inline-flex items-center gap-2 bg-aurinegro-yellow text-aurinegro-black px-4 py-1.5 clip-bvb-tag mb-4 shadow-yellow">
            <span className="w-2 h-2 rounded-full bg-aurinegro-black animate-ping" />
            <span className="font-display font-black uppercase tracking-widest text-xs sm:text-sm">
              {currentSlide.badge}
            </span>
          </div>

          {/* Meta Timestamp */}
          <p className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-aurinegro-yellow/90 mb-2">
            <Calendar className="w-4 h-4 shrink-0" />
            <span>{currentSlide.meta}</span>
          </p>

          {/* Bold BVB Display Headline */}
          <h1 className="font-display font-black uppercase italic text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.94] tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            {currentSlide.title}
          </h1>

          {/* Subtitle */}
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-zinc-200 max-w-2xl leading-relaxed font-medium">
            {currentSlide.subtitle}
          </p>

          {/* Dual High-Contrast CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={currentSlide.ctaPrimary.href}
              className="group inline-flex items-center gap-2.5 bg-aurinegro-yellow hover:bg-aurinegro-gold text-aurinegro-black font-display font-black uppercase tracking-wider text-base sm:text-lg px-7 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-yellow-lg"
            >
              <span>{currentSlide.ctaPrimary.label}</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href={currentSlide.ctaSecondary.href}
              className="inline-flex items-center gap-2 border-2 border-white/80 hover:border-aurinegro-yellow bg-aurinegro-black/60 hover:bg-aurinegro-yellow/15 text-white hover:text-aurinegro-yellow font-display font-extrabold uppercase tracking-wider text-base sm:text-lg px-6 py-3 transition-all duration-200 backdrop-blur-sm"
            >
              <span>{currentSlide.ctaSecondary.label}</span>
            </a>
          </div>
        </div>

        {/* BVB-style Bottom Story Selector Tabs + Arrows */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 flex-1 max-w-2xl">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="text-left group focus:outline-none"
                >
                  <div className="h-1 w-full bg-white/20 overflow-hidden mb-2">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isActive
                          ? "w-full bg-aurinegro-yellow"
                          : "w-0 group-hover:w-1/3 bg-white/60"
                      }`}
                    />
                  </div>
                  <p
                    className={`text-[10px] sm:text-xs font-extrabold uppercase tracking-wider truncate ${
                      isActive
                        ? "text-aurinegro-yellow"
                        : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    0{idx + 1}. {slide.badge.split("·")[0]}
                  </p>
                  <p
                    className={`hidden sm:block font-display font-bold uppercase text-sm truncate mt-0.5 ${
                      isActive ? "text-white" : "text-zinc-400"
                    }`}
                  >
                    {slide.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Noticia anterior"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/25 bg-black/50 text-white hover:bg-aurinegro-yellow hover:text-aurinegro-black hover:border-aurinegro-yellow transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente noticia"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/25 bg-black/50 text-white hover:bg-aurinegro-yellow hover:text-aurinegro-black hover:border-aurinegro-yellow transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
