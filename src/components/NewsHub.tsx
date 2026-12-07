"use client";

import React, { useState, useMemo } from "react";
import {
  Newspaper,
  ArrowUpRight,
  Radio,
  Globe2,
  Shield,
  X,
  Clock,
  ExternalLink,
} from "lucide-react";
import {
  NEWS_ARTICLES,
  LOCAL_ROUND_TICKER,
  CLUB_INFO,
  type MainNewsTab,
  type ArgentinoSubCategory,
  type NewsArticle,
} from "@/data/clubData";

const MAIN_TABS: {
  id: MainNewsTab;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "club",
    label: "Noticias del Club",
    subtitle: "Institucional, Inferiores y Primera",
    icon: Shield,
  },
  {
    id: "local",
    label: "Torneo Local",
    subtitle: "Liga de Chajarí · @deportealdiach",
    icon: Radio,
  },
  {
    id: "argentino",
    label: "Fútbol Argentino",
    subtitle: "Primera, Nacional y Federal",
    icon: Globe2,
  },
];

const ARGENTINO_SUBTABS: { id: ArgentinoSubCategory; label: string }[] = [
  { id: "todas", label: "Todas las Categorías" },
  { id: "primera-division", label: "Primera División" },
  { id: "primera-nacional", label: "Primera Nacional" },
  { id: "torneo-federal", label: "Torneo Federal" },
];

export function NewsHub() {
  const [activeTab, setActiveTab] = useState<MainNewsTab>("club");
  const [subTab, setSubTab] = useState<ArgentinoSubCategory>("todas");
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );

  const filteredArticles = useMemo(() => {
    return NEWS_ARTICLES.filter((article) => {
      if (article.tab !== activeTab) return false;
      if (activeTab === "argentino" && subTab !== "todas") {
        return article.subCategory === subTab;
      }
      return true;
    });
  }, [activeTab, subTab]);

  const leadArticle = filteredArticles[0];
  const gridArticles = filteredArticles.slice(1);

  return (
    <section
      id="noticias"
      className="py-16 sm:py-24 bg-aurinegro-light text-aurinegro-black relative"
    >
      {/* Top Geometric Black-to-Light Divider Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-2 bvb-stripes-bold"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-aurinegro-black text-aurinegro-yellow px-3 py-1 font-display font-black uppercase tracking-widest text-xs mb-3">
              <Newspaper className="w-3.5 h-3.5" />
              <span>HUB INFORMATIVO AURINEGRO</span>
            </div>
            <h2 className="font-display font-black uppercase italic text-4xl sm:text-5xl lg:text-6xl tracking-tight text-aurinegro-black leading-none">
              ACTUALIDAD Y COBERTURA TOTAL
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-600 max-w-md font-medium">
            Toda la vida del Club Social y Deportivo Santa Ana, el pulso de la
            Liga de Chajarí y el panorama nacional del fútbol argentino.
          </p>
        </div>

        {/* Main 3-Pillar Tabs (BVB Bold Tab Architecture) */}
        <div
          role="tablist"
          aria-label="Categorías de noticias"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6"
        >
          {MAIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`group text-left p-4 transition-all duration-200 border-2 flex items-start gap-3.5 ${
                  isActive
                    ? "bg-aurinegro-black text-white border-aurinegro-black shadow-[0_8px_24px_rgba(9,9,11,0.22)] -translate-y-0.5"
                    : "bg-white text-aurinegro-black border-zinc-200 hover:border-aurinegro-black"
                }`}
              >
                <div
                  className={`w-10 h-10 shrink-0 inline-flex items-center justify-center transition-colors ${
                    isActive
                      ? "bg-aurinegro-yellow text-aurinegro-black"
                      : "bg-zinc-100 text-aurinegro-black group-hover:bg-aurinegro-yellow"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-display font-black uppercase tracking-wider text-lg leading-tight ${
                      isActive ? "text-aurinegro-yellow" : "text-aurinegro-black"
                    }`}
                  >
                    {tab.label}
                  </p>
                  <p
                    className={`text-xs mt-0.5 truncate ${
                      isActive ? "text-zinc-300" : "text-zinc-500"
                    }`}
                  >
                    {tab.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Contextual Bar for TORNEO LOCAL (@deportealdiach integration) */}
        {activeTab === "local" && (
          <div className="mb-8 bg-aurinegro-black text-white border-l-4 border-aurinegro-yellow p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase text-xs px-2.5 py-1 tracking-wider shrink-0">
                FUENTE REGIONAL
              </span>
              <p className="text-xs sm:text-sm text-zinc-200 font-medium">
                Curaduría y resultados de la Liga de Fútbol de Chajarí
                inspirados en la cobertura periodística de{" "}
                <a
                  href={CLUB_INFO.deporteAlDiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-aurinegro-yellow font-extrabold underline hover:text-white inline-flex items-center gap-1"
                >
                  {CLUB_INFO.deporteAlDiaHandle}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {LOCAL_ROUND_TICKER.slice(0, 2).map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-bold bg-aurinegro-charcoal border border-aurinegro-slate text-zinc-200 px-2.5 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contextual Sub-filters for FÚTBOL ARGENTINO */}
        {activeTab === "argentino" && (
          <div className="mb-8 flex flex-wrap items-center gap-2 bg-white p-3 border border-zinc-200">
            <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-500 px-2">
              División:
            </span>
            {ARGENTINO_SUBTABS.map((sub) => {
              const active = subTab === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSubTab(sub.id)}
                  className={`px-4 py-2 font-display font-black uppercase tracking-wider text-xs sm:text-sm transition-all ${
                    active
                      ? "bg-aurinegro-yellow text-aurinegro-black shadow-sm"
                      : "bg-zinc-100 text-zinc-700 hover:bg-aurinegro-black hover:text-white"
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Lead Featured Story (BVB Asymmetric 7/5 Banner Card) */}
        {leadArticle && (
          <article
            onClick={() => setSelectedArticle(leadArticle)}
            className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 bg-aurinegro-black text-white overflow-hidden mb-8 shadow-xl border-b-4 border-aurinegro-yellow"
          >
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] overflow-hidden">
              <img
                src={leadArticle.image}
                alt={leadArticle.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aurinegro-black/80 via-transparent to-transparent lg:hidden" />
              <span className="absolute top-4 left-4 bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase tracking-widest text-xs px-3 py-1 clip-bvb-tag">
                {leadArticle.tag}
              </span>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-aurinegro-black relative">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                  <span>{leadArticle.date}</span>
                  <span>{leadArticle.readTime}</span>
                </div>

                {leadArticle.sourceLabel && (
                  <p className="text-xs font-extrabold text-aurinegro-yellow uppercase tracking-wider mb-2">
                    {leadArticle.sourceLabel}
                  </p>
                )}

                <h3 className="font-display font-black uppercase text-2xl sm:text-3xl lg:text-4xl text-white leading-[1.02] group-hover:text-aurinegro-yellow transition-colors">
                  {leadArticle.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-aurinegro-slate flex items-center justify-between">
                <span className="font-display font-black uppercase tracking-wider text-sm text-aurinegro-yellow group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5">
                  Leer nota completa
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                  CSDSA PRENSA
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Secondary News Grid */}
        {gridArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group cursor-pointer bg-white border border-zinc-200 hover:border-aurinegro-black shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-aurinegro-black">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-0 left-0 bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase tracking-wider text-xs px-3 py-1">
                      {article.tag}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
                      <span>{article.date}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>

                    {article.sourceLabel && (
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 mb-1.5">
                        {article.sourceLabel}
                      </p>
                    )}

                    <h3 className="font-display font-black uppercase text-xl sm:text-2xl text-aurinegro-black leading-tight group-hover:underline decoration-aurinegro-yellow decoration-4 underline-offset-4">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm text-zinc-600 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-3.5 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
                  <span className="font-display font-black uppercase tracking-wider text-xs text-aurinegro-black group-hover:text-amber-700">
                    Abrir artículo
                  </span>
                  <span className="w-7 h-7 inline-flex items-center justify-center bg-aurinegro-black text-aurinegro-yellow group-hover:bg-aurinegro-yellow group-hover:text-aurinegro-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-aurinegro-obsidian text-white border-2 border-aurinegro-yellow max-w-2xl w-full overflow-hidden shadow-2xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-72">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aurinegro-obsidian via-aurinegro-obsidian/40 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Cerrar artículo"
                className="absolute top-4 right-4 w-10 h-10 bg-aurinegro-yellow text-aurinegro-black inline-flex items-center justify-center font-bold hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-6 bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase tracking-wider text-xs px-3 py-1">
                {selectedArticle.tag}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
                {selectedArticle.sourceLabel && (
                  <>
                    <span>•</span>
                    {selectedArticle.sourceUrl ? (
                      <a
                        href={selectedArticle.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-aurinegro-yellow underline inline-flex items-center gap-1"
                      >
                        {selectedArticle.sourceLabel}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-aurinegro-yellow">
                        {selectedArticle.sourceLabel}
                      </span>
                    )}
                  </>
                )}
              </div>

              <h3
                id="article-modal-title"
                className="font-display font-black uppercase text-2xl sm:text-3xl text-white leading-tight"
              >
                {selectedArticle.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-zinc-200 leading-relaxed">
                {selectedArticle.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-aurinegro-slate flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Prensa Oficial · {CLUB_INFO.shortName}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase tracking-wider text-sm px-5 py-2 hover:bg-aurinegro-gold transition-colors"
                >
                  Cerrar Lectura
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
