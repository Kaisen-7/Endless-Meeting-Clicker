'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Mic,
  MonitorX,
  PhoneCall,
  Users,
} from 'lucide-react';
import type { MeetingEvent } from '@/types/meeting';

interface QTEModalProps {
  event: MeetingEvent;
  expiresAt: number;
  totalDurationSec: number;
  isPaused: boolean;
  onResolve: (choiceIndex: number | 'timeout') => void;
}

function CategoryIcon({ category }: { category: MeetingEvent['category'] }) {
  switch (category) {
    case 'mic':
      return <Mic className="h-6 w-6 text-rose-400" />;
    case 'screen':
      return <MonitorX className="h-6 w-6 text-rose-400" />;
    case 'coworker':
      return <Users className="h-6 w-6 text-amber-300" />;
    default:
      return <PhoneCall className="h-6 w-6 text-rose-400" />;
  }
}

export function QTEModal({
  event,
  expiresAt,
  totalDurationSec,
  isPaused,
  onResolve,
}: QTEModalProps) {
  const [remainingMs, setRemainingMs] = useState(() =>
    Math.max(0, expiresAt - Date.now())
  );
  const resolvedRef = useRef(false);

  useEffect(() => {
    if (isPaused) return;
    resolvedRef.current = false;
    const interval = window.setInterval(() => {
      const left = Math.max(0, expiresAt - Date.now());
      setRemainingMs(left);
      if (left <= 0 && !resolvedRef.current) {
        resolvedRef.current = true;
        window.clearInterval(interval);
        onResolve('timeout');
      }
    }, 50);

    return () => window.clearInterval(interval);
  }, [expiresAt, onResolve, isPaused]);

  const progressPct = Math.max(
    0,
    Math.min(100, (remainingMs / (totalDurationSec * 1000)) * 100)
  );
  const remainingSec = (remainingMs / 1000).toFixed(1);

  const handlePick = (idx: number) => {
    if (resolvedRef.current) return;
    resolvedRef.current = true;
    onResolve(idx);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/75 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:items-center sm:p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        role="alertdialog"
        aria-modal="true"
        aria-label={`Gangguan mendadak: ${event.title}`}
        className="max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-rose-500 bg-[#202124] shadow-[0_0_50px_rgba(244,63,94,0.45)]"
      >
        {/* Top Urgent Progress Bar */}
        <div className="h-2 w-full bg-[#3c4043]">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-rose-500 transition-[width] duration-75"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 border border-rose-500/40 animate-pulse">
                <CategoryIcon category={event.category} />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-400">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Gangguan Mendadak!</span>
                </div>
                <h2 className="text-lg font-bold text-white leading-snug">
                  {event.title}
                </h2>
              </div>
            </div>

            <span className="shrink-0 rounded-lg bg-rose-500/20 border border-rose-500/40 px-2.5 py-1 font-mono text-sm font-bold text-rose-300 tabular-nums">
              {remainingSec}s
            </span>
          </div>

          <p className="mt-4 rounded-xl bg-[#292a2d] border border-[#3c4043] p-3.5 text-sm leading-relaxed text-[#e8eaed]">
            {event.prompt}
          </p>

          <div className="mt-4 space-y-2.5">
            {event.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                autoFocus={idx === 0}
                disabled={isPaused}
                onClick={() => handlePick(idx)}
                className="min-h-12 w-full rounded-xl border border-[#5f6368] bg-[#3c4043] px-4 py-3 text-left text-sm font-medium text-white hover:border-[#8ab4f8] hover:bg-[#4a4e52] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ab4f8] active:scale-[0.99] transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              >
                {opt.label}
              </button>
            ))}
          </div>

          <p className="mt-3 text-center text-[11px] text-[#9aa0a6]" role="status">
            {isPaused ? 'Jeda — hitung mundur QTE berhenti. ' : ''}
            Pilih cepat sebelum waktu habis (+{event.failSuspicionPenalty ?? 25}{' '}
            Kecurigaan jika gagal!)
          </p>
        </div>
      </motion.div>
    </div>
  );
}
