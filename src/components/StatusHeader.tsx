'use client';

import {
  Brain,
  Clock,
  Eye,
  Pause,
  Play,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ComputedRates } from '@/hooks/useMeetingGame';

interface StatusHeaderProps {
  elapsedSeconds: number;
  bestDurationSeconds: number;
  sanity: number;
  suspicion: number;
  clout: number;
  rates: ComputedRates;
  isMuted: boolean;
  isPaused: boolean;
  onToggleMute: () => void;
  onTogglePause: () => void;
}

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatRate(val: number): string {
  const rounded = Math.round(val * 10) / 10;
  return `${rounded >= 0 ? '+' : ''}${rounded}/dtk`;
}

export function StatusHeader({
  elapsedSeconds,
  bestDurationSeconds,
  sanity,
  suspicion,
  clout,
  rates,
  isMuted,
  isPaused,
  onToggleMute,
  onTogglePause,
}: StatusHeaderProps) {
  const sanityLow = sanity < 25;
  const suspicionHigh = suspicion > 75;

  const sanityBarColor =
    sanity > 55
      ? 'bg-gradient-to-r from-emerald-500 to-emerald-300'
      : sanity > 25
        ? 'bg-gradient-to-r from-amber-500 to-amber-300'
        : 'bg-gradient-to-r from-rose-600 to-rose-400';

  const suspicionBarColor =
    suspicion < 45
      ? 'bg-gradient-to-r from-sky-500 to-cyan-300'
      : suspicion < 75
        ? 'bg-gradient-to-r from-amber-500 to-amber-300'
        : 'bg-gradient-to-r from-rose-600 to-rose-400';

  return (
    <header className="shrink-0 border-b border-white/[0.07] bg-[#14151a]/80 px-2.5 py-2 backdrop-blur-xl sm:px-5 sm:py-2.5">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 sm:gap-3">
        {/* Left: Meeting Badge + Timer + Record */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-[#292a2d] px-2.5 py-1.5 border border-[#3c4043]">
            <span className="relative flex h-2.5 w-2.5">
              {!isPaused && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
            )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#e8eaed] hidden sm:inline">
              {isPaused ? 'JEDA · All-Hands Q4' : 'REC · All-Hands Q4'}
            </span>
            <span className="font-mono text-sm font-bold text-white tabular-nums flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#9aa0a6]" />
              {formatDuration(elapsedSeconds)}
            </span>
          </div>

          <div
            className="hidden md:flex items-center gap-1.5 rounded-lg bg-[#292a2d] px-2.5 py-1.5 text-xs text-[#9aa0a6] border border-[#3c4043]"
            title="Rekor bertahan terlama"
          >
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            <span>Rekor:</span>
            <span className="font-mono font-semibold text-[#e8eaed]">
              {formatDuration(bestDurationSeconds)}
            </span>
          </div>
        </div>

        {/* Center: Sanity & Suspicion Gauges */}
        <div className="order-3 flex w-full flex-1 items-center justify-center gap-2 sm:order-none sm:w-auto sm:gap-5 max-w-2xl">
          {/* Kewarasan (Sanity) */}
          <div
            className={`flex-1 min-w-[140px] max-w-[260px] rounded-2xl bg-white/[0.05] px-3 py-1.5 border backdrop-blur transition-colors ${
              sanityLow
                ? 'border-rose-500/80 animate-pulse'
                : 'border-[#3c4043]'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="flex items-center gap-1 font-medium text-[#e8eaed]">
                <Brain
                  className={`h-3.5 w-3.5 ${
                    sanityLow ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                />
                Kewarasan
                {sanityLow && <span className="font-bold text-rose-400">· Kritis!</span>}
              </span>
              <span className="font-mono text-[11px] text-[#9aa0a6]">
                <strong
                  className={
                    sanityLow ? 'text-rose-400' : 'text-[#e8eaed]'
                  }
                >
                  {Math.ceil(sanity)}%
                </strong>{' '}
                <span className="hidden sm:inline">
                  ({formatRate(rates.sanityPerSec)})
                </span>
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Kewarasan"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(sanity)}
              className="h-2.5 w-full overflow-hidden rounded-full bg-black/40"
            >
              <div
                className={`h-full rounded-full transition-all duration-150 ${sanityBarColor}`}
                style={{ width: `${Math.max(0, Math.min(100, sanity))}%` }}
              />
            </div>
          </div>

          {/* Kecurigaan Bos (Suspicion) */}
          <div
            className={`flex-1 min-w-[140px] max-w-[260px] rounded-2xl bg-white/[0.05] px-3 py-1.5 border backdrop-blur transition-colors ${
              suspicionHigh
                ? 'border-rose-500/80 animate-pulse'
                : 'border-[#3c4043]'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="flex items-center gap-1 font-medium text-[#e8eaed]">
                <Eye
                  className={`h-3.5 w-3.5 ${
                    suspicionHigh ? 'text-rose-400' : 'text-sky-400'
                  }`}
                />
                Kecurigaan Bos
                {suspicionHigh && <span className="font-bold text-rose-400">· Bahaya!</span>}
              </span>
              <span className="font-mono text-[11px] text-[#9aa0a6]">
                <strong
                  className={
                    suspicionHigh ? 'text-rose-400' : 'text-[#e8eaed]'
                  }
                >
                  {Math.floor(suspicion)}%
                </strong>{' '}
                <span className="hidden sm:inline">
                  ({formatRate(rates.suspicionPerSec)})
                </span>
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Kecurigaan Bos"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(suspicion)}
              className="h-2.5 w-full overflow-hidden rounded-full bg-black/40"
            >
              <div
                className={`h-full rounded-full transition-all duration-150 ${suspicionBarColor}`}
                style={{ width: `${Math.max(0, Math.min(100, suspicion))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Clout Points + Audio Mute */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#8ab4f8]/25 to-violet-500/25 border border-[#8ab4f8]/40 px-3 py-1.5 shadow-[0_0_20px_rgba(138,180,248,0.18)]">
            <Sparkles className="h-4 w-4 text-[#8ab4f8]" />
            <div className="leading-tight">
              <div className="hidden text-[10px] uppercase tracking-wider text-[#aecbfa] sm:block">
                Poin Pencitraan
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-sm sm:text-base font-bold text-white tabular-nums">
                  {Math.floor(clout).toLocaleString('id-ID')}
                </span>
                {rates.cloutPerSec > 0 && (
                  <span className="font-mono text-[10px] text-emerald-300">
                    +{Math.round(rates.cloutPerSec * 10) / 10}/dtk
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onTogglePause}
            aria-label={isPaused ? 'Lanjutkan rapat' : 'Jeda rapat'}
            aria-pressed={isPaused}
            title={isPaused ? 'Lanjut (P)' : 'Jeda (P)'}
            className={`flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ab4f8] ${
              isPaused
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                : 'border-[#3c4043] bg-[#292a2d] text-[#e8eaed] hover:bg-[#3c4043]'
            }`}
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            <span className="hidden sm:inline">{isPaused ? 'Lanjut' : 'Jeda'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
            title={isMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#292a2d] border border-[#3c4043] text-[#e8eaed] hover:bg-[#3c4043] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ab4f8]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-[#9aa0a6]" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#8ab4f8]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
