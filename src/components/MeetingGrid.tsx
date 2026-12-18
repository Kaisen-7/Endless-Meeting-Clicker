'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  Captions,
  Coffee,
  Loader2,
  Mic,
  MicOff,
  MonitorUp,
  VideoOff,
  WifiOff,
} from 'lucide-react';
import { glitchBuzzword } from '@/data/buzzwords';
import type {
  FeedbackBanner,
  FloatingReaction,
  UpgradeItem,
} from '@/types/meeting';

interface MeetingGridProps {
  sanity: number;
  suspicion: number;
  isCameraOff: boolean;
  lastNodAt: number;
  currentBuzzword: string;
  isBossSpeaking: boolean;
  upgrades: UpgradeItem[];
  floatingReactions: FloatingReaction[];
  lastFeedback: FeedbackBanner | null;
  onRemoveReaction: (id: string) => void;
}

export function MeetingGrid({
  sanity,
  suspicion,
  isCameraOff,
  lastNodAt,
  currentBuzzword,
  isBossSpeaking,
  upgrades,
  floatingReactions,
  lastFeedback,
  onRemoveReaction,
}: MeetingGridProps) {
  const hasVideoLoop =
    (upgrades.find((u) => u.id === 'video-loop')?.count ?? 0) > 0;
  const hasAiAvatar =
    (upgrades.find((u) => u.id === 'ai-avatar')?.count ?? 0) > 0;
  const hasBlurBg =
    (upgrades.find((u) => u.id === 'blur-bg')?.count ?? 0) > 0;
  const hasGlasses =
    (upgrades.find((u) => u.id === 'kacamata')?.count ?? 0) > 0;

  const isLowSanity = sanity < 25;
  const isDanger = sanity < 25 || suspicion > 80;
  const displayedSubtitle = glitchBuzzword(currentBuzzword, sanity);

  return (
    <div className="relative flex-1 overflow-hidden p-3 sm:p-4 flex flex-col justify-between gap-3">
      {/* Subtle danger red vignette when sanity < 25 or suspicion > 80 */}
      {isDanger && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-xl shadow-[inset_0_0_90px_rgba(244,63,94,0.38)] animate-pulse"
        />
      )}

      {/* Feedback Banner */}
      <AnimatePresence>
        {lastFeedback && (
          <motion.div
            key={lastFeedback.id}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className={`pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30 max-w-md rounded-full px-4 py-1.5 text-xs font-medium shadow-lg border backdrop-blur-md ${
              lastFeedback.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-200'
                : lastFeedback.type === 'danger'
                  ? 'bg-rose-950/90 border-rose-500/60 text-rose-200'
                  : 'bg-[#292a2d]/95 border-[#8ab4f8]/50 text-[#aecbfa]'
            }`}
          >
            {lastFeedback.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating 👍 Reactions */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <AnimatePresence>
          {floatingReactions.map((reaction) => (
            <motion.div
              key={reaction.id}
              initial={{ opacity: 0, y: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 1, 0], y: -260, scale: [0.7, 1.35, 1.1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              onAnimationComplete={() => onRemoveReaction(reaction.id)}
              style={{ left: `${reaction.x}%` }}
              className="absolute bottom-12 text-3xl sm:text-4xl drop-shadow-lg"
            >
              {reaction.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 2x2 Google Meet Participant Grid */}
      <div className="grid flex-1 grid-cols-2 gap-2 sm:gap-3 min-h-0">
        {/* Tile 1: Pak Bos (VP of Synergy) */}
        <div
          className={`relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#333a4d] to-[#222633] px-2 pt-9 pb-10 shadow-lg sm:p-4 transition-all duration-200 ${
            isBossSpeaking
              ? 'ring-[3px] ring-[#8ab4f8] shadow-[0_0_24px_rgba(138,180,248,0.22)]'
              : 'ring-1 ring-[#5f6368]/40'
          }`}
        >
          {/* Top badges */}
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-1.5 rounded-md bg-[#202124]/80 px-2 py-1 max-w-[85%] text-[10px] sm:text-[11px] font-medium text-[#aecbfa]">
            <MonitorUp className="h-3.5 w-3.5" />
            <span className="truncate">Presentasi · 84 Slide</span>
          </div>

          {isBossSpeaking && (
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-end gap-0.5 rounded-full bg-[#8ab4f8]/20 px-2 py-1.5">
              <span className="w-1 h-2 bg-[#8ab4f8] rounded-full animate-bounce" />
              <span
                className="w-1 h-3.5 bg-[#8ab4f8] rounded-full animate-bounce"
                style={{ animationDelay: '120ms' }}
              />
              <span
                className="w-1 h-2.5 bg-[#8ab4f8] rounded-full animate-bounce"
                style={{ animationDelay: '240ms' }}
              />
            </div>
          )}

          {/* Boss Avatar */}
          <div className="relative flex flex-col items-center">
            <div className="flex h-14 w-14 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border-2 border-[#8ab4f8]/60 shadow-inner text-3xl sm:text-5xl select-none">
              👔
            </div>
            <span className="mt-2 rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
              Host · VP of Synergy
            </span>
          </div>

          {/* Bottom Nameplate */}
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1 text-xs font-medium backdrop-blur text-white">
            <Mic className="h-3.5 w-3.5 text-[#8ab4f8]" />
            <span>Pak Bos (Berbicara)</span>
          </div>
        </div>

        {/* Tile 2: Rina (Reconnecting...) */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#2e3138] to-[#1f2126] px-2 pt-9 pb-10 shadow-lg sm:p-4 ring-1 ring-white/10">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-1 text-[11px] font-medium text-amber-300">
            <WifiOff className="h-3.5 w-3.5" />
            <span>Sinyal 1 Bar</span>
          </div>

          <div className="relative flex flex-col items-center opacity-70">
            <div className="relative flex h-14 w-14 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#292a2d] border border-[#5f6368] text-3xl sm:text-4xl select-none grayscale">
              👩🏻‍💻
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/45">
                <Loader2 className="h-8 w-8 text-[#8ab4f8] animate-spin" />
              </div>
            </div>
            <span className="mt-2 text-xs font-medium text-amber-200 animate-pulse">
              Reconnecting...
            </span>
          </div>

          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1 text-xs font-medium backdrop-blur text-[#e8eaed]">
            <MicOff className="h-3.5 w-3.5 text-rose-400" />
            <span>Rina (Reconnecting...)</span>
          </div>
        </div>

        {/* Tile 3: Budi (Lagi Makan) */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#2c3530] to-[#1e2420] px-2 pt-9 pb-10 shadow-lg sm:p-4 ring-1 ring-white/10">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1 rounded-md bg-[#202124]/70 px-2 py-1 text-[11px] text-[#bdc1c6]">
            <span>🍜 Sedang Mengunyah</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex h-14 w-14 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-900/60 to-slate-800 border border-[#5f6368] text-3xl sm:text-4xl select-none">
              🧑🏽‍💻
            </div>
            <span className="mt-2 rounded-full bg-[#202124]/60 px-2 py-0.5 text-center text-[10px] sm:text-[11px] text-[#9aa0a6]">
              Kamera diarahkan ke plafon
            </span>
          </div>

          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1 text-xs font-medium backdrop-blur text-[#e8eaed]">
            <MicOff className="h-3.5 w-3.5 text-rose-400" />
            <span>Budi (Lagi Makan)</span>
          </div>
        </div>

        {/* Tile 4: Kamu (Player) */}
        <div
          className={`relative flex flex-col items-center justify-center overflow-hidden rounded-3xl px-2 pt-9 pb-10 shadow-lg sm:p-4 transition-colors ${
            isCameraOff
              ? 'bg-gradient-to-br from-[#33222a] to-[#21181d] ring-2 ring-rose-500/60'
              : hasBlurBg
                ? 'bg-gradient-to-br from-[#323842] via-[#3c4043] to-[#2d343d] ring-1 ring-[#8ab4f8]/50'
                : 'bg-gradient-to-br from-[#2b3245] to-[#1f2431] ring-1 ring-[#8ab4f8]/40'
          }`}
        >
          {/* Active upgrade badges on player tile */}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-wrap justify-end gap-1">
            {hasVideoLoop && !isCameraOff && (
              <span className="rounded-md bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-medium text-emerald-200">
                Loop ON
              </span>
            )}
            {hasAiAvatar && !isCameraOff && (
              <span className="rounded-md bg-purple-500/20 border border-purple-400/30 px-2 py-0.5 text-[10px] font-medium text-purple-200">
                AI Avatar
              </span>
            )}
            {hasGlasses && !isCameraOff && (
              <span className="rounded-md bg-sky-500/20 border border-sky-400/30 px-2 py-0.5 text-[10px] font-medium text-sky-200">
                🕶️ Anti-Ngantuk
              </span>
            )}
          </div>

          {isCameraOff ? (
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#3c4043]/60 border border-rose-500/40 text-3xl sm:text-4xl select-none">
                🛌
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                <VideoOff className="h-3.5 w-3.5" />
                <span>Mode Rebahan Aktif</span>
              </div>
              <span className="mt-0.5 text-[11px] text-[#9aa0a6]">
                +4 Kewarasan/dtk · Bos makin curiga!
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <motion.div
                key={lastNodAt}
                initial={{ y: 0, rotate: 0 }}
                animate={
                  lastNodAt > 0
                    ? { y: [0, 8, -2, 0], rotate: [0, 4, 0] }
                    : hasVideoLoop
                      ? { y: [0, 4, 0] }
                      : { y: 0 }
                }
                transition={
                  lastNodAt > 0
                    ? { duration: 0.25, ease: 'easeOut' }
                    : hasVideoLoop
                      ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.2 }
                }
                className="relative flex h-14 w-14 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#8ab4f8]/25 to-[#3c4043] border-2 border-[#8ab4f8]/70 text-3xl sm:text-5xl shadow-lg select-none"
              >
                {hasAiAvatar ? '🤖' : hasGlasses ? '😎' : '🙂'}
                {lastNodAt > 0 && (
                  <motion.span
                    key={`nod-${lastNodAt}`}
                    initial={{ opacity: 0, y: 4, scale: 0.8 }}
                    animate={{ opacity: [0, 1, 1, 0], y: -26, scale: 1 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 right-0 rounded-full bg-gradient-to-r from-[#8ab4f8] to-violet-400 px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#14151a] shadow-lg"
                  >
                    +2
                  </motion.span>
                )}
              </motion.div>
              <span className="mt-2 flex items-center gap-1 text-center text-[10px] sm:text-[11px] text-[#bdc1c6]">
                <Coffee className="h-3 w-3 text-amber-300" />
                {isLowSanity
                  ? 'Tatapan mulai kosong...'
                  : 'Pura-pura menyimak penuh semangat'}
              </span>
            </div>
          )}

          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1 text-xs font-medium backdrop-blur text-white">
            <MicOff className="h-3.5 w-3.5 text-rose-400" />
            <span>Kamu (Anda)</span>
          </div>
        </div>
      </div>

      {/* Live Subtitle Overlay */}
      <div
        className={`shrink-0 rounded-2xl border px-3.5 py-2.5 shadow-lg backdrop-blur transition-colors ${
          isLowSanity
            ? 'border-rose-500/60 bg-rose-950/60 animate-glitch'
            : 'border-[#3c4043] bg-[#17181b]/95'
        }`}
      >
        <div className="flex items-start gap-2.5">
          <Captions
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              isLowSanity ? 'text-rose-400' : 'text-[#8ab4f8]'
            }`}
          />
          <div className="min-w-0 flex-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8ab4f8] mr-2">
              Live Subtitle · Pak Bos:
            </span>
            <span
              className={`text-sm leading-snug ${
                isLowSanity ? 'font-mono text-rose-200' : 'text-[#e8eaed]'
              }`}
            >
              &ldquo;{displayedSubtitle}&rdquo;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
