"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  MapPin,
  Trophy,
  Ticket,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
} from "lucide-react";
import { ClubCrest, RivalBadge } from "./ClubCrest";
import { LAST_MATCH, NEXT_MATCH, LEAGUE_STANDINGS } from "@/data/clubData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getNextKickoffTimestamp(isoString: string): number {
  const target = new Date(isoString).getTime();
  const now = Date.now();
  if (target > now) {
    return target;
  }
  // Fallback so countdown always stays live even if opened after Dec 13, 2026:
  // targets upcoming Sunday at 17:30 local time
  const nextSun = new Date();
  const daysUntilSunday = (7 - nextSun.getDay()) % 7 || 7;
  nextSun.setDate(nextSun.getDate() + daysUntilSunday);
  nextSun.setHours(17, 30, 0, 0);
  return nextSun.getTime();
}

export function MatchCenter() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 6,
    hours: 6,
    minutes: 49,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [showFullTable, setShowFullTable] = useState(false);
  const [showTicketToast, setShowTicketToast] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetMs = getNextKickoffTimestamp(NEXT_MATCH.kickoffIso);

    const updateTimer = () => {
      const diff = Math.max(0, targetMs - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const visibleStandings = showFullTable
    ? LEAGUE_STANDINGS
    : LEAGUE_STANDINGS.slice(0, 5);

  return (
    <section
      id="match-center"
      aria-label="Centro de Partidos"
      className="relative z-20 -mt-8 sm:-mt-12 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Top Section Strip Header */}
      <div className="flex items-center justify-between bg-aurinegro-obsidian border-x border-t border-aurinegro-slate px-4 sm:px-6 py-2.5">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-aurinegro-yellow" />
          <span className="font-display font-black uppercase tracking-widest text-xs sm:text-sm text-white">
            MATCH CENTER · LIGA DE FÚTBOL DE CHAJARÍ
          </span>
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-aurinegro-yellow">
          Torneo Clausura · Playoffs 2026
        </span>
      </div>

      {/* Horizontal 3-Widget Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-aurinegro-charcoal border border-aurinegro-slate shadow-card divide-y lg:divide-y-0 lg:divide-x divide-aurinegro-slate">
        {/* 1. ÚLTIMO RESULTADO */}
        <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between bg-aurinegro-obsidian/70">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">
                Último Resultado
              </span>
              <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">
                Victoria Clasificatoria
              </span>
            </div>

            <p className="text-xs text-zinc-400 font-semibold mb-4">
              {LAST_MATCH.competition}
            </p>

            {/* Scoreboard */}
            <div className="flex items-center justify-between gap-3 py-3 px-3 bg-aurinegro-black/70 border border-aurinegro-slate">
              {/* Home Rival */}
              <div className="flex flex-col items-center text-center flex-1">
                <RivalBadge
                  shortName={LAST_MATCH.homeTeam.shortName}
                  primaryColor={LAST_MATCH.homeTeam.primaryColor}
                  secondaryColor={LAST_MATCH.homeTeam.secondaryColor}
                  size={46}
                />
                <span className="mt-2 font-display font-bold uppercase text-xs sm:text-sm text-zinc-300 leading-tight">
                  {LAST_MATCH.homeTeam.name}
                </span>
              </div>

              {/* Score */}
              <div className="flex flex-col items-center px-2">
                <div className="flex items-center gap-2 font-display font-black text-3xl sm:text-4xl">
                  <span className="text-zinc-400">{LAST_MATCH.homeTeam.score}</span>
                  <span className="text-zinc-600 text-xl">:</span>
                  <span className="text-aurinegro-yellow">
                    {LAST_MATCH.awayTeam.score}
                  </span>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-400 mt-0.5">
                  FINAL
                </span>
              </div>

              {/* Away CSDSA */}
              <div className="flex flex-col items-center text-center flex-1">
                <ClubCrest size={48} />
                <span className="mt-2 font-display font-black uppercase text-xs sm:text-sm text-aurinegro-yellow leading-tight">
                  {LAST_MATCH.awayTeam.name}
                </span>
              </div>
            </div>

            {/* Scorers */}
            <div className="mt-3.5 space-y-1 text-xs">
              <p className="text-zinc-300">
                <span className="text-aurinegro-yellow font-bold">Goles CSDSA:</span>{" "}
                {LAST_MATCH.awayTeam.scorers.join(" · ")}
              </p>
              <p className="text-zinc-500">{LAST_MATCH.venue}</p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-aurinegro-slate flex items-center gap-1.5 text-xs font-bold text-aurinegro-yellow">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{LAST_MATCH.globalResult}</span>
          </div>
        </div>

        {/* 2. PRÓXIMO PARTIDO + CUENTA REGRESIVA */}
        <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden bg-gradient-to-b from-aurinegro-charcoal to-aurinegro-obsidian border-t-4 lg:border-t-0 border-t-aurinegro-yellow">
          {/* Top Accent Bar on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 inset-x-0 h-1 bg-aurinegro-yellow"
          />

          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 bg-aurinegro-yellow text-aurinegro-black px-2.5 py-0.5 font-display font-black uppercase tracking-wider text-xs">
                <Clock className="w-3.5 h-3.5" />
                Próximo Partido
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-aurinegro-yellow">
                En Casa
              </span>
            </div>

            <p className="text-xs text-zinc-300 font-semibold mb-3">
              {NEXT_MATCH.competition}
            </p>

            {/* Matchup */}
            <div className="flex items-center justify-between gap-2 py-2.5 px-3 bg-aurinegro-black/80 border border-aurinegro-yellow/35">
              <div className="flex items-center gap-2.5">
                <ClubCrest size={44} showGlow />
                <div>
                  <p className="font-display font-black uppercase text-sm sm:text-base text-white leading-none">
                    SANTA ANA
                  </p>
                  <p className="text-[10px] font-bold uppercase text-aurinegro-yellow mt-0.5">
                    LOCAL
                  </p>
                </div>
              </div>

              <span className="font-display font-black italic text-lg text-aurinegro-yellow px-1">
                VS
              </span>

              <div className="flex items-center gap-2.5 text-right">
                <div>
                  <p className="font-display font-black uppercase text-sm sm:text-base text-white leading-none">
                    SANTA ROSA
                  </p>
                  <p className="text-[10px] font-bold uppercase text-zinc-400 mt-0.5">
                    VISITA
                  </p>
                </div>
                <RivalBadge
                  shortName={NEXT_MATCH.awayTeam.shortName}
                  primaryColor={NEXT_MATCH.awayTeam.primaryColor}
                  secondaryColor={NEXT_MATCH.awayTeam.secondaryColor}
                  size={42}
                />
              </div>
            </div>

            {/* Live Countdown Boxes */}
            <div
              className="grid grid-cols-4 gap-2 mt-4"
              aria-label="Cuenta regresiva para el próximo partido"
            >
              {[
                { label: "DÍAS", val: timeLeft.days },
                { label: "HORAS", val: timeLeft.hours },
                { label: "MIN", val: timeLeft.minutes },
                { label: "SEG", val: timeLeft.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="bg-aurinegro-black border border-aurinegro-slate py-2 text-center"
                >
                  <div className="font-display font-black text-2xl sm:text-3xl text-aurinegro-yellow leading-none tabular-nums">
                    {mounted ? String(unit.val).padStart(2, "0") : "--"}
                  </div>
                  <div className="text-[10px] font-extrabold tracking-widest text-zinc-400 mt-1">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Date, Time & Venue */}
            <div className="mt-3.5 space-y-1 text-xs text-zinc-300">
              <p className="font-bold text-white">
                {NEXT_MATCH.dateLabel} · {NEXT_MATCH.timeLabel}
              </p>
              <p className="flex items-center gap-1.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-aurinegro-yellow shrink-0" />
                <span>{NEXT_MATCH.venue}</span>
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-aurinegro-slate">
            <button
              type="button"
              onClick={() => setShowTicketToast((prev) => !prev)}
              className="w-full inline-flex items-center justify-center gap-2 bg-aurinegro-yellow hover:bg-aurinegro-gold text-aurinegro-black font-display font-black uppercase tracking-wider text-sm py-2.5 transition-colors"
            >
              <Ticket className="w-4 h-4" />
              <span>
                {showTicketToast ? "Ocultar Info de Boletería" : "Accesos y Boletería"}
              </span>
            </button>
            {showTicketToast && (
              <p className="mt-2 p-2.5 bg-aurinegro-black border border-aurinegro-yellow/40 text-[11px] text-zinc-200 leading-snug">
                {NEXT_MATCH.ticketInfo}. {NEXT_MATCH.referee}.
              </p>
            )}
          </div>
        </div>

        {/* 3. TABLA DE POSICIONES DEL TORNEO LOCAL */}
        <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between bg-aurinegro-obsidian/70">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                <Trophy className="w-4 h-4 text-aurinegro-yellow" />
                Tabla · Liga de Chajarí
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                22 Fechas
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-aurinegro-slate text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    <th className="py-2 pr-2">#</th>
                    <th className="py-2 pr-2">Club</th>
                    <th className="py-2 px-1.5 text-center">PJ</th>
                    {showFullTable && (
                      <>
                        <th className="py-2 px-1 text-center">G</th>
                        <th className="py-2 px-1 text-center">E</th>
                        <th className="py-2 px-1 text-center">P</th>
                      </>
                    )}
                    <th className="py-2 px-1.5 text-center">DG</th>
                    <th className="py-2 pl-2 text-right">PTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-aurinegro-slate/50">
                  {visibleStandings.map((row) => (
                    <tr
                      key={row.shortName}
                      className={
                        row.isClub
                          ? "bg-aurinegro-yellow text-aurinegro-black font-extrabold"
                          : "text-zinc-200 hover:bg-white/5 transition-colors"
                      }
                    >
                      <td className="py-2 pr-2 pl-1.5 font-display font-black text-sm">
                        {row.pos}
                      </td>
                      <td className="py-2 pr-2 font-bold truncate max-w-[140px]">
                        {row.team}
                      </td>
                      <td className="py-2 px-1.5 text-center tabular-nums">
                        {row.pj}
                      </td>
                      {showFullTable && (
                        <>
                          <td className="py-2 px-1 text-center tabular-nums">
                            {row.pg}
                          </td>
                          <td className="py-2 px-1 text-center tabular-nums">
                            {row.pe}
                          </td>
                          <td className="py-2 px-1 text-center tabular-nums">
                            {row.pp}
                          </td>
                        </>
                      )}
                      <td className="py-2 px-1.5 text-center tabular-nums">
                        {row.dg}
                      </td>
                      <td className="py-2 pl-2 pr-1.5 text-right font-display font-black text-sm tabular-nums">
                        {row.pts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFullTable((prev) => !prev)}
            className="mt-4 pt-3 border-t border-aurinegro-slate w-full inline-flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-aurinegro-yellow hover:text-white transition-colors"
          >
            <span>
              {showFullTable
                ? "Mostrar Top 5 posiciones"
                : "Ver tabla completa (8 equipos)"}
            </span>
            {showFullTable ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
