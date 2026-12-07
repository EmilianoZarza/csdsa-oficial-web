"use client";

import React, { useState, useMemo } from "react";
import { Users, Shield, Award, ChevronRight, X } from "lucide-react";
import {
  SQUAD_PLAYERS,
  COACHING_STAFF,
  type PlayerPosition,
  type Player,
} from "@/data/clubData";
import { ClubCrest } from "./ClubCrest";

type FilterOption = "Todos" | PlayerPosition;

const POSITION_FILTERS: FilterOption[] = [
  "Todos",
  "Arqueros",
  "Defensores",
  "Mediocampistas",
  "Delanteros",
];

export function SquadSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("Todos");
  const [activePlayer, setActivePlayer] = useState<Player | null>(null);

  const filteredPlayers = useMemo(() => {
    if (selectedFilter === "Todos") return SQUAD_PLAYERS;
    return SQUAD_PLAYERS.filter((p) => p.position === selectedFilter);
  }, [selectedFilter]);

  const counts = useMemo(() => {
    return {
      Todos: SQUAD_PLAYERS.length,
      Arqueros: SQUAD_PLAYERS.filter((p) => p.position === "Arqueros").length,
      Defensores: SQUAD_PLAYERS.filter((p) => p.position === "Defensores")
        .length,
      Mediocampistas: SQUAD_PLAYERS.filter(
        (p) => p.position === "Mediocampistas"
      ).length,
      Delanteros: SQUAD_PLAYERS.filter((p) => p.position === "Delanteros")
        .length,
    };
  }, []);

  return (
    <section
      id="plantel"
      className="py-20 sm:py-24 bg-aurinegro-obsidian border-t border-aurinegro-slate text-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Position Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-aurinegro-yellow text-aurinegro-black px-3 py-1 font-display font-black uppercase tracking-widest text-xs mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>FÚTBOL · PRIMERA DIVISIÓN</span>
            </div>
            <h2 className="font-display font-black uppercase italic text-4xl sm:text-5xl lg:text-6xl text-white leading-none">
              PLANTEL Y CUERPO TÉCNICO
            </h2>
          </div>

          {/* Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filtrar jugadores por puesto"
            className="flex flex-wrap gap-2"
          >
            {POSITION_FILTERS.map((pos) => {
              const active = selectedFilter === pos;
              return (
                <button
                  key={pos}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(pos)}
                  className={`px-4 py-2.5 font-display font-black uppercase tracking-wider text-xs sm:text-sm transition-all border ${
                    active
                      ? "bg-aurinegro-yellow text-aurinegro-black border-aurinegro-yellow shadow-yellow"
                      : "bg-aurinegro-charcoal text-zinc-300 border-aurinegro-slate hover:border-aurinegro-yellow hover:text-white"
                  }`}
                >
                  <span>{pos}</span>
                  <span
                    className={`ml-1.5 text-[11px] px-1.5 py-0.5 ${
                      active
                        ? "bg-aurinegro-black text-aurinegro-yellow"
                        : "bg-aurinegro-black/60 text-zinc-400"
                    }`}
                  >
                    {counts[pos]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* BVB-inspired High-Impact Squad Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              onClick={() => setActivePlayer(player)}
              className="group cursor-pointer relative bg-aurinegro-charcoal border border-aurinegro-slate hover:border-aurinegro-yellow overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-card"
            >
              {/* Image Container + Big Dorsal Number */}
              <div className="relative h-72 overflow-hidden bg-aurinegro-black">
                <img
                  src={player.image}
                  alt={`${player.firstName} ${player.lastName}`}
                  className="w-full h-full object-cover object-top grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aurinegro-charcoal via-aurinegro-black/30 to-transparent" />

                {/* Giant Watermark Dorsal */}
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-3 font-display font-black italic text-7xl leading-none text-white/15 group-hover:text-aurinegro-yellow/35 transition-colors select-none"
                >
                  {player.number}
                </span>

                {/* Sharp Yellow Dorsal Tag */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="w-10 h-10 bg-aurinegro-yellow text-aurinegro-black font-display font-black text-xl inline-flex items-center justify-center shadow">
                    {player.number}
                  </span>
                  {player.isCaptain && (
                    <span
                      title="Capitán del Plantel"
                      className="px-2 h-7 bg-aurinegro-black border border-aurinegro-yellow text-aurinegro-yellow font-display font-black text-xs uppercase inline-flex items-center"
                    >
                      CAPITÁN
                    </span>
                  )}
                </div>

                {/* Position Ribbon */}
                <span className="absolute bottom-3 left-4 text-[11px] font-extrabold uppercase tracking-widest text-aurinegro-yellow">
                  {player.roleDetail}
                </span>
              </div>

              {/* Player Identity & Quick Stats */}
              <div className="p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 leading-none">
                  {player.firstName}{" "}
                  {player.nickname && (
                    <span className="text-aurinegro-yellow">
                      &ldquo;{player.nickname}&rdquo;
                    </span>
                  )}
                </p>
                <h3 className="font-display font-black uppercase text-2xl sm:text-3xl text-white leading-tight mt-0.5 group-hover:text-aurinegro-yellow transition-colors">
                  {player.lastName}
                </h3>

                <div className="mt-4 pt-3 border-t border-aurinegro-slate grid grid-cols-3 gap-2 text-center">
                  <div className="bg-aurinegro-black/60 py-1.5 px-1">
                    <p className="font-display font-black text-lg text-white leading-none">
                      {player.matches}
                    </p>
                    <p className="text-[10px] font-bold uppercase text-zinc-400 mt-1">
                      PJ 2026
                    </p>
                  </div>
                  <div className="bg-aurinegro-black/60 py-1.5 px-1">
                    <p className="font-display font-black text-lg text-aurinegro-yellow leading-none">
                      {player.goalsOrCleanSheets}
                    </p>
                    <p className="text-[10px] font-bold uppercase text-zinc-400 mt-1 truncate">
                      {player.statLabel === "Vallas invictas"
                        ? "V. Inv."
                        : player.statLabel}
                    </p>
                  </div>
                  <div className="bg-aurinegro-black/60 py-1.5 px-1">
                    <p className="font-display font-black text-lg text-white leading-none">
                      {player.age}
                    </p>
                    <p className="text-[10px] font-bold uppercase text-zinc-400 mt-1">
                      Edad
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-zinc-400">
                  <span>{player.origin}</span>
                  <span className="text-aurinegro-yellow inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform uppercase">
                    Ficha <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coaching Staff Block */}
        <div className="mt-14 bg-aurinegro-charcoal border border-aurinegro-slate p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-aurinegro-slate">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-aurinegro-yellow text-aurinegro-black inline-flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-aurinegro-yellow">
                  CONDUCCIÓN DEPORTIVA
                </span>
                <h3 className="font-display font-black uppercase text-2xl sm:text-3xl text-white leading-none">
                  CUERPO TÉCNICO · PLANTEL SUPERIOR
                </h3>
              </div>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Temporada Oficial 2026 · Liga de Chajarí
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {COACHING_STAFF.map((member, idx) => (
              <div
                key={member.name}
                className={`p-4 border ${
                  idx === 0
                    ? "bg-aurinegro-black border-aurinegro-yellow"
                    : "bg-aurinegro-obsidian border-aurinegro-slate"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 bg-aurinegro-yellow/15 text-aurinegro-yellow">
                    {idx === 0 ? "DT PRINCIPAL" : "STAFF"}
                  </span>
                  <Award className="w-4 h-4 text-aurinegro-yellow" />
                </div>
                <p className="font-display font-black uppercase text-xl text-white">
                  {member.name}
                </p>
                <p className="text-xs font-bold text-aurinegro-yellow mt-0.5">
                  {member.role}
                </p>
                <p className="text-xs text-zinc-400 mt-2">{member.since}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Player Technical Sheet Modal */}
      {activePlayer && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePlayer(null)}
        >
          <div
            className="max-w-lg w-full bg-aurinegro-obsidian border-2 border-aurinegro-yellow overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 bg-aurinegro-black">
              <img
                src={activePlayer.image}
                alt={`${activePlayer.firstName} ${activePlayer.lastName}`}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aurinegro-obsidian via-aurinegro-obsidian/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActivePlayer(null)}
                aria-label="Cerrar ficha"
                className="absolute top-4 right-4 w-10 h-10 bg-aurinegro-yellow text-aurinegro-black inline-flex items-center justify-center font-bold"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 flex items-end gap-3">
                <span className="w-14 h-14 bg-aurinegro-yellow text-aurinegro-black font-display font-black text-3xl inline-flex items-center justify-center">
                  {activePlayer.number}
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-aurinegro-yellow">
                    {activePlayer.roleDetail}
                  </p>
                  <h4 className="font-display font-black uppercase text-3xl text-white leading-none">
                    {activePlayer.firstName} {activePlayer.lastName}
                  </h4>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-aurinegro-charcoal border border-aurinegro-slate">
                  <p className="text-[10px] font-bold uppercase text-zinc-400">
                    Edad
                  </p>
                  <p className="font-display font-black text-xl text-white mt-0.5">
                    {activePlayer.age} años
                  </p>
                </div>
                <div className="p-3 bg-aurinegro-charcoal border border-aurinegro-slate">
                  <p className="text-[10px] font-bold uppercase text-zinc-400">
                    Altura
                  </p>
                  <p className="font-display font-black text-xl text-white mt-0.5">
                    {activePlayer.height}
                  </p>
                </div>
                <div className="p-3 bg-aurinegro-charcoal border border-aurinegro-slate">
                  <p className="text-[10px] font-bold uppercase text-zinc-400">
                    Perfil
                  </p>
                  <p className="font-display font-black text-xl text-aurinegro-yellow mt-0.5">
                    {activePlayer.foot}
                  </p>
                </div>
                <div className="p-3 bg-aurinegro-charcoal border border-aurinegro-slate">
                  <p className="text-[10px] font-bold uppercase text-zinc-400">
                    {activePlayer.statLabel}
                  </p>
                  <p className="font-display font-black text-xl text-aurinegro-yellow mt-0.5">
                    {activePlayer.goalsOrCleanSheets}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-aurinegro-black border border-aurinegro-slate">
                <div className="flex items-center gap-3">
                  <ClubCrest size={36} />
                  <div>
                    <p className="text-xs font-bold text-white">
                      Origen: {activePlayer.origin}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {activePlayer.matches} partidos disputados en la temporada
                      2026
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePlayer(null)}
                  className="bg-aurinegro-yellow text-aurinegro-black font-display font-black uppercase text-xs px-4 py-2"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
