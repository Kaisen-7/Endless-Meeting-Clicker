'use client';

import { motion } from 'framer-motion';
import {
  FileWarning,
  Laptop,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { formatDuration } from '@/components/StatusHeader';

interface GameOverModalProps {
  reason: 'insane' | 'fired';
  elapsedSeconds: number;
  bestDurationSeconds: number;
  isNewRecord: boolean;
  totalNods: number;
  qteCompleted: number;
  peakClout: number;
  onRestart: () => void;
}

export function GameOverModal({
  reason,
  elapsedSeconds,
  bestDurationSeconds,
  isNewRecord,
  totalNods,
  qteCompleted,
  peakClout,
  onRestart,
}: GameOverModalProps) {
  const isFired = reason === 'fired';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/80 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:items-center sm:p-4">
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={isFired ? 'Anda dipecat' : 'Kewarasan habis'}
        className={`max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-2xl border-2 shadow-2xl ${
          isFired
            ? 'border-rose-500/80 bg-[#1f1d1e]'
            : 'border-amber-400/80 bg-[#1d2026]'
        }`}
      >
        {/* Header Strip */}
        <div
          className={`flex items-center justify-between px-5 py-3.5 ${
            isFired
              ? 'bg-rose-950/70 border-b border-rose-500/40'
              : 'bg-amber-950/60 border-b border-amber-500/40'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {isFired ? (
              <FileWarning className="h-5 w-5 text-rose-400" />
            ) : (
              <Laptop className="h-5 w-5 text-amber-300" />
            )}
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              {isFired
                ? 'SURAT PERINGATAN & PHK (HRD)'
                : 'NOTIFIKASI INSIDEN RAPAT'}
            </span>
          </div>

          {isNewRecord && (
            <span className="flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-950">
              <Trophy className="h-3 w-3" />
              Rekor Baru!
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {isFired ? (
            <div className="relative rounded-xl border border-rose-500/30 bg-[#292426] p-4">
              <div className="pointer-events-none absolute top-3 right-3 rotate-[-12deg] rounded-md border-2 border-rose-500 px-2.5 py-0.5 font-mono text-xs font-black tracking-widest text-rose-500 opacity-85">
                ANDA DIPECAT
              </div>
              <p className="text-[11px] font-mono text-[#9aa0a6]">
                No: HRD/SP-3/ENDLESS-MEET/2026
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-white">
                Anda Dipecat Secara Tidak Hormat!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#d2d5d9]">
                Kecurigaan Pak Bos mencapai 100%. Berdasarkan rekaman kamera dan
                log keaktifan, Anda dinilai gagal menunjukkan sinergi lintas
                divisi. Akses Slack dan email kantor Anda resmi dicabut.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-400/30 bg-[#252830] p-4">
              <p className="text-[11px] font-mono text-amber-300">
                SYSTEM_ERR: SANITY_DEPLETED_0%
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-white">
                Anda Keluar dari Rapat Sambil Membanting Laptop!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#d2d5d9]">
                Mendengar kata &ldquo;sinergi&rdquo; untuk ke-47 kalinya hari
                ini membuat kewarasan Anda habis total. Anda menutup laptop
                keras-keras, memblokir kalender, dan kabur mencari ketenangan.
              </p>
            </div>
          )}

          {/* Stats Grid */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-[#292a2d] border border-[#3c4043] p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-[#9aa0a6]">
                Durasi Rapat
              </div>
              <div className="mt-1 font-mono text-lg font-bold text-white">
                {formatDuration(elapsedSeconds)}
              </div>
            </div>

            <div className="rounded-xl bg-[#292a2d] border border-[#3c4043] p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-[#9aa0a6]">
                Rekor Terbaik
              </div>
              <div className="mt-1 font-mono text-lg font-bold text-amber-300">
                {formatDuration(bestDurationSeconds)}
              </div>
            </div>

            <div className="rounded-xl bg-[#292a2d] border border-[#3c4043] p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-[#9aa0a6]">
                Total Anggukan
              </div>
              <div className="mt-1 font-mono text-lg font-bold text-[#8ab4f8]">
                {totalNods}x
              </div>
            </div>

            <div className="rounded-xl bg-[#292a2d] border border-[#3c4043] p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-[#9aa0a6]">
                QTE Lolos
              </div>
              <div className="mt-1 font-mono text-lg font-bold text-emerald-300">
                {qteCompleted}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#9aa0a6]">
            <Sparkles className="h-3.5 w-3.5 text-[#8ab4f8]" />
            <span>
              Puncak Poin Pencitraan:{' '}
              <strong className="text-[#e8eaed]">
                {Math.floor(peakClout).toLocaleString('id-ID')}
              </strong>
            </span>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onRestart}
            className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#8ab4f8] px-5 py-3 text-sm font-bold text-[#202124] hover:bg-[#aecbfa] focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.99] transition-all cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Gabung Rapat Baru</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
