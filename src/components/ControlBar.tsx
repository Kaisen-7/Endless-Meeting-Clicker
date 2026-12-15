'use client';

import { useEffect, useState } from 'react';
import {
  MessageSquareText,
  PanelRight,
  ThumbsUp,
  UserCheck,
  Video,
  VideoOff,
} from 'lucide-react';

interface ControlBarProps {
  isCameraOff: boolean;
  notedCooldown: number;
  thumbCooldown: number;
  disabled: boolean;
  affordableUpgradesCount: number;
  isSidePanelOpen: boolean;
  onNod: () => void;
  onSendNoted: () => void;
  onSendThumb: () => void;
  onToggleCamera: () => void;
  onToggleSidePanel: () => void;
}

export function ControlBar({
  isCameraOff,
  notedCooldown,
  thumbCooldown,
  disabled,
  affordableUpgradesCount,
  isSidePanelOpen,
  onNod,
  onSendNoted,
  onSendThumb,
  onToggleCamera,
  onToggleSidePanel,
}: ControlBarProps) {
  const [clockText, setClockText] = useState('--:--');

  useEffect(() => {
    const updateClock = () => {
      setClockText(
        new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const notedReady = notedCooldown <= 0 && !disabled;
  const thumbReady = thumbCooldown <= 0 && !disabled;

  return (
    <footer className="shrink-0 border-t border-white/[0.07] bg-[#14151a]/85 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:px-5">
      <div className="mx-auto flex items-center justify-between gap-2">
        {/* Left: Meeting Code & Time */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-[#9aa0a6]">
          <span className="font-mono font-medium text-[#e8eaed]">
            {clockText}
          </span>
          <span>|</span>
          <span className="font-mono">syc-q4-endless</span>
        </div>

        {/* Center: Primary Clicker Action Buttons */}
        <div className="flex flex-1 flex-wrap items-center justify-center gap-2 sm:gap-3">
          {/* 1. Angguk-angguk (spam) */}
          <button
            type="button"
            onClick={onNod}
            disabled={disabled}
            className="group relative flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8ab4f8] to-violet-400 px-4 py-2.5 text-sm font-bold shadow-[0_0_18px_rgba(138,180,248,0.35)] sm:min-h-11 sm:w-auto sm:text-sm sm:font-semibold text-[#202124] shadow-md hover:bg-[#aecbfa] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ab4f8]"
          >
            <UserCheck className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap">Angguk-angguk</span><span className="whitespace-nowrap text-[11px] font-semibold opacity-70 sm:hidden">+2 Poin · -1 Curiga</span>
            <span className="hidden md:inline rounded-full bg-[#202124]/15 px-1.5 py-0.5 text-[10px] font-mono">
              +2 Poin · -1 Curiga [Spasi]
            </span>
          </button>

          {/* 2. Ketik "Noted Pak" (cooldown 4s) */}
          <button
            type="button"
            onClick={onSendNoted}
            disabled={!notedReady}
            className={`relative overflow-hidden flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium border transition-all ${
              notedReady
                ? 'bg-white/[0.07] border-white/15 text-white backdrop-blur hover:bg-white/[0.13] active:scale-95 cursor-pointer'
                : 'bg-[#292a2d] border-[#3c4043] text-[#9aa0a6] cursor-not-allowed'
            }`}
          >
            {notedCooldown > 0 && (
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-[#8ab4f8]/20 transition-all duration-100"
                style={{ width: `${(notedCooldown / 4) * 100}%` }}
              />
            )}
            <MessageSquareText className="relative h-4 w-4 shrink-0 text-[#8ab4f8]" />
            <span className="relative">
              {notedCooldown > 0
                ? `Noted Pak (${notedCooldown.toFixed(1)}s)`
                : 'Ketik "Noted Pak"'}
            </span>
            {notedCooldown <= 0 && (
              <span className="relative hidden xl:inline text-[10px] font-mono text-[#9aa0a6]">
                +10 Poin · -5 Curiga [N]
              </span>
            )}
          </button>

          {/* 3. Reaksi Jempol 👍 (cooldown 6s) */}
          <button
            type="button"
            onClick={onSendThumb}
            disabled={!thumbReady}
            className={`relative overflow-hidden flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium border transition-all ${
              thumbReady
                ? 'bg-white/[0.07] border-white/15 text-white backdrop-blur hover:bg-white/[0.13] active:scale-95 cursor-pointer'
                : 'bg-[#292a2d] border-[#3c4043] text-[#9aa0a6] cursor-not-allowed'
            }`}
          >
            {thumbCooldown > 0 && (
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-amber-400/20 transition-all duration-100"
                style={{ width: `${(thumbCooldown / 6) * 100}%` }}
              />
            )}
            <ThumbsUp className="relative h-4 w-4 shrink-0 text-amber-300" />
            <span className="relative">
              {thumbCooldown > 0
                ? `Jempol 👍 (${thumbCooldown.toFixed(1)}s)`
                : 'Reaksi 👍'}
            </span>
            {thumbCooldown <= 0 && (
              <span className="relative hidden xl:inline text-[10px] font-mono text-[#9aa0a6]">
                -8 Curiga [T]
              </span>
            )}
          </button>

          {/* 4. Toggle Kamera OFF (Mode Rebahan) */}
          <button
            type="button"
            onClick={onToggleCamera}
            disabled={disabled}
            aria-pressed={isCameraOff}
            aria-label={isCameraOff ? 'Nyalakan kamera (keluar Mode Rebahan)' : 'Matikan kamera (Mode Rebahan)'}
            title="Matikan kamera untuk memulihkan Kewarasan (+4/dtk), tapi Kecurigaan Bos naik drastis!"
            className={`flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-all active:scale-95 disabled:opacity-50 cursor-pointer ${
              isCameraOff
                ? 'bg-gradient-to-r from-rose-600 to-rose-500 border-rose-400/60 text-white hover:brightness-110 shadow-[0_0_20px_rgba(225,29,72,0.45)]'
                : 'bg-white/[0.07] border-white/15 text-white backdrop-blur hover:bg-white/[0.13]'
            }`}
          >
            {isCameraOff ? (
              <>
                <VideoOff className="h-4 w-4 shrink-0" />
                <span>Kamera OFF (Rebahan)</span>
              </>
            ) : (
              <>
                <Video className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Kamera ON</span>
              </>
            )}
          </button>
        </div>

        {/* Right: SidePanel Toggle (Mobile/Tablet) */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={onToggleSidePanel}
            aria-expanded={isSidePanelOpen}
            aria-label="Buka panel upgrade dan chat"
            className={`relative flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
              isSidePanelOpen
                ? 'bg-[#8ab4f8]/20 border-[#8ab4f8] text-[#8ab4f8]'
                : 'bg-[#292a2d] border-[#3c4043] text-[#e8eaed]'
            }`}
          >
            <PanelRight className="h-4 w-4" />
            <span>Upgrade</span>
            {affordableUpgradesCount > 0 && (
              <span className="flex h-5 min-w-[20px] animate-pulse items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] font-extrabold text-slate-950">
                {affordableUpgradesCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
