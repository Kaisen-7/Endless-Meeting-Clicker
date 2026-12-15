'use client';

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  Brain,
  Eye,
  Play,
  ShieldAlert,
  Sparkles,
  Trophy,
  Video,
} from 'lucide-react';
import { ControlBar } from '@/components/ControlBar';
import { GameOverModal } from '@/components/GameOverModal';
import { MeetingGrid } from '@/components/MeetingGrid';
import { QTEModal } from '@/components/QTEModal';
import { SidePanel } from '@/components/SidePanel';
import { formatDuration, StatusHeader } from '@/components/StatusHeader';
import { useMeetingGame } from '@/hooks/useMeetingGame';

export default function HomePage() {
  const {
    state,
    rates,
    affordableUpgradesCount,
    isMuted,
    toggleMute,
    isPaused,
    togglePause,
    startGame,
    nod,
    sendNoted,
    sendThumb,
    removeReaction,
    toggleCamera,
    buyUpgrade,
    resolveQTE,
  } = useMeetingGame();

  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);

  if (state.status === 'idle') {
    return (
      <MotionConfig reducedMotion="user">
      <main className="min-h-dvh text-[#e8eaed] flex items-center justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-6">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-8">
          {/* Left: Google Meet Lobby Camera Preview */}
          <div className="md:col-span-6 flex flex-col gap-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#2b3245] via-[#232733] to-[#1b1e28] border border-white/10 flex flex-col items-center justify-center px-4 pt-10 pb-12 shadow-inner">
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#202124]/80 px-2.5 py-1 text-[11px] font-medium text-[#aecbfa]">
                <Video className="h-3.5 w-3.5 text-emerald-400" />
                <span>Pratinjau Kamera</span>
              </div>

              <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#8ab4f8]/30 to-violet-500/30 border-2 border-[#8ab4f8]/70 text-3xl sm:text-4xl shadow-[0_0_36px_rgba(138,180,248,0.35)]">
                🙂
              </div>
              <p className="mt-2.5 text-center text-xs text-[#bdc1c6]">
                Wajah sudah disiapkan untuk mengangguk otomatis
              </p>

              <div className="absolute bottom-3 left-3 rounded-md bg-[#202124]/75 px-2.5 py-1 text-xs font-medium text-white">
                Kamu (Peserta Wajib)
              </div>
            </div>

            {state.bestDurationSeconds > 0 && (
              <div className="flex items-center justify-between rounded-xl bg-[#202124] border border-[#3c4043] px-4 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 text-[#9aa0a6]">
                  <Trophy className="h-4 w-4 text-amber-400" />
                  Rekor Bertahan Terlama
                </span>
                <span className="font-mono text-sm font-bold text-amber-300">
                  {formatDuration(state.bestDurationSeconds)}
                </span>
              </div>
            )}
          </div>

          {/* Right: Join Meeting CTA & Rules */}
          <div className="md:col-span-6 flex flex-col">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#8ab4f8]/15 border border-[#8ab4f8]/40 px-3 py-1 text-[11px] font-semibold text-[#8ab4f8]">
              Endless Meeting Clicker
            </span>

            <h1 className="mt-3 bg-gradient-to-r from-white via-[#aecbfa] to-violet-300 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
              Siap bergabung ke rapat tanpa akhir?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#bdc1c6]">
              Pak Bos baru saja membuka presentasi 84 slide. Bertahanlah selama
              mungkin tanpa kehilangan kewarasan atau dipecat HRD!
            </p>

            <ul className="mt-4 space-y-2.5 text-xs text-[#d2d5d9]">
              <li className="flex items-start gap-2.5">
                <Brain className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>
                  <strong>Jaga Kewarasan:</strong> Terus turun saat kamera ON.
                  Matikan kamera (Mode Rebahan) untuk memulihkan diri.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Eye className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                <span>
                  <strong>Tekan Kecurigaan Bos:</strong> Rajin mengangguk,
                  ketik &ldquo;Noted Pak&rdquo;, dan kirim reaksi jempol 👍.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="h-4 w-4 shrink-0 text-[#8ab4f8] mt-0.5" />
                <span>
                  <strong>Kumpulkan Poin Pencitraan:</strong> Beli upgrade
                  pasif seperti Kopi Susu, Video Loop, hingga AI Avatar.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                <span>
                  <strong>Waspada QTE Mendadak:</strong> Jawab cepat saat Bos
                  memanggil namamu atau mic lupa di-mute!
                </span>
              </li>
            </ul>

            <button
              type="button"
              onClick={startGame}
              className="mt-6 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8ab4f8] to-violet-400 px-6 py-4 text-base font-extrabold text-[#14151a] shadow-[0_12px_36px_rgba(138,180,248,0.4)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.99] cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Gabung Rapat Sekarang</span>
            </button>
            <p className="mt-3 hidden text-center text-[11px] text-[#9aa0a6] sm:block">
              Shortcut: Spasi angguk · N noted · T jempol · C kamera · P jeda
            </p>
          </div>
        </div>
      </main>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="h-dvh w-full overflow-hidden flex flex-col text-[#e8eaed]">
      <StatusHeader
        elapsedSeconds={state.elapsedSeconds}
        bestDurationSeconds={state.bestDurationSeconds}
        sanity={state.sanity}
        suspicion={state.suspicion}
        clout={state.clout}
        rates={rates}
        isMuted={isMuted}
        isPaused={isPaused}
        onToggleMute={toggleMute}
        onTogglePause={togglePause}
      />

      {!hintDismissed &&
        !isPaused &&
        state.status === 'playing' &&
        state.elapsedSeconds < 20 &&
        state.totalNods < 5 && (
          <div
            role="status"
            className="flex shrink-0 items-center justify-center gap-x-3 gap-y-1 border-b border-[#8ab4f8]/40 bg-[#8ab4f8]/10 px-3 py-1.5"
          >
            <p className="text-center text-[11px] leading-snug text-[#aecbfa] sm:text-xs">
              <strong className="text-white">Cara bertahan:</strong> tekan{' '}
              <strong className="text-white">Angguk-angguk</strong> untuk poin
              dan menurunkan kecurigaan. Kewarasan habis atau kecurigaan 100%
              = rapat berakhir!
            </p>
            <button
              type="button"
              onClick={() => setHintDismissed(true)}
              aria-label="Tutup panduan"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#aecbfa] hover:bg-[#8ab4f8]/20 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

      {isPaused && state.status === 'playing' && (
        <div
          role="status"
          className="flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-amber-500/40 bg-amber-500/10 px-4 py-2"
        >
          <p className="text-xs font-semibold text-amber-200 sm:text-sm">
            Rapat dijeda — kewarasan, kecurigaan, dan hitung mundur QTE berhenti.
          </p>
          <button
            type="button"
            onClick={togglePause}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-extrabold text-[#202124] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Lanjutkan Rapat
          </button>
        </div>
      )}

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <MeetingGrid
          sanity={state.sanity}
          suspicion={state.suspicion}
          isCameraOff={state.isCameraOff}
          lastNodAt={state.lastNodAt}
          currentBuzzword={state.currentBuzzword}
          isBossSpeaking={state.isBossSpeaking}
          upgrades={state.upgrades}
          floatingReactions={state.floatingReactions}
          lastFeedback={state.lastFeedback}
          onRemoveReaction={removeReaction}
        />

        <SidePanel
          clout={state.clout}
          upgrades={state.upgrades}
          chatLog={state.chatLog}
          rates={rates}
          affordableUpgradesCount={affordableUpgradesCount}
          isOpenMobile={isSidePanelOpen}
          onCloseMobile={() => setIsSidePanelOpen(false)}
          onBuyUpgrade={buyUpgrade}
        />
      </div>

      <ControlBar
        isCameraOff={state.isCameraOff}
        notedCooldown={state.notedCooldown}
        thumbCooldown={state.thumbCooldown}
        disabled={state.status !== 'playing' || state.activeEvent !== null || isPaused}
        affordableUpgradesCount={affordableUpgradesCount}
        isSidePanelOpen={isSidePanelOpen}
        onNod={nod}
        onSendNoted={sendNoted}
        onSendThumb={sendThumb}
        onToggleCamera={toggleCamera}
        onToggleSidePanel={() => setIsSidePanelOpen((prev) => !prev)}
      />

      {state.status === 'playing' &&
        state.activeEvent &&
        state.activeEventExpiresAt !== null && (
          <QTEModal
            event={state.activeEvent}
            expiresAt={state.activeEventExpiresAt}
            totalDurationSec={state.activeEventDurationSec}
            isPaused={isPaused}
            onResolve={resolveQTE}
          />
        )}

      {state.status === 'gameover' && state.gameOverReason && (
        <GameOverModal
          reason={state.gameOverReason}
          elapsedSeconds={state.elapsedSeconds}
          bestDurationSeconds={state.bestDurationSeconds}
          isNewRecord={state.isNewRecord}
          totalNods={state.totalNods}
          qteCompleted={state.qteCompleted}
          peakClout={state.peakClout}
          onRestart={startGame}
        />
      )}
    </div>
    </MotionConfig>
  );
}
