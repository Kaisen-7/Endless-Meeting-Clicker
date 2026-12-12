'use client';

import {
  Brain,
  Clock,
  Eye,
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
  onToggleMute: () => void;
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
  onToggleMute,
}: StatusHeaderProps) {
  const sanityLow = sanity < 25;
  const suspicionHigh = suspicion > 75;

  const sanityBarColor =
    sanity > 55
      ? 'bg-emerald-400'
      : sanity > 25
        ? 'bg-amber-400'
        : 'bg-rose-500';

  const suspicionBarColor =
    suspicion < 45
      ? 'bg-sky-400'
      : suspicion < 75
        ? 'bg-amber-400'
        : 'bg-rose-500';

  return (
    <header className="shrink-0 border-b border-[#3c4043] bg-[#202124] px-3 py-2.5 sm:px-5">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Meeting Badge + Timer + Record */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-[#292a2d] px-2.5 py-1.5 border border-[#3c4043]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#e8eaed] hidden sm:inline">
              REC · All-Hands Q4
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
        <div className="flex flex-1 flex-wrap items-center justify-center gap-3 sm:gap-5 max-w-2xl">
          {/* Kewarasan (Sanity) */}
          <div
            className={`flex-1 min-w-[140px] max-w-[260px] rounded-xl bg-[#292a2d] px-3 py-1.5 border transition-colors ${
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
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#3c4043]">
              <div
                className={`h-full rounded-full transition-all duration-150 ${sanityBarColor}`}
                style={{ width: `${Math.max(0, Math.min(100, sanity))}%` }}
              />
            </div>
          </div>

          {/* Kecurigaan Bos (Suspicion) */}
          <div
            className={`flex-1 min-w-[140px] max-w-[260px] rounded-xl bg-[#292a2d] px-3 py-1.5 border transition-colors ${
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
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#3c4043]">
              <div
                className={`h-full rounded-full transition-all duration-150 ${suspicionBarColor}`}
                style={{ width: `${Math.max(0, Math.min(100, suspicion))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Clout Points + Audio Mute */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl bg-[#8ab4f8]/15 border border-[#8ab4f8]/40 px-3 py-1.5">
            <Sparkles className="h-4 w-4 text-[#8ab4f8]" />
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-wider text-[#aecbfa]">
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
            onClick={onToggleMute}
            aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
            title={isMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#292a2d] border border-[#3c4043] text-[#e8eaed] hover:bg-[#3c4043] transition-colors cursor-pointer"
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
