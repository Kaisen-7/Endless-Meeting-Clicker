'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  AMBIENT_CHATS,
  BOSS_BUZZWORDS,
  BOT_CHAT_MESSAGES,
} from '@/data/buzzwords';
import { MEETING_EVENTS } from '@/data/events';
import { getUpgradeCost, INITIAL_UPGRADES } from '@/data/upgrades';
import { soundFx } from '@/lib/sound';
import type {
  ChatMessage,
  FeedbackBanner,
  MeetingEvent,
  MeetingState,
  UpgradeItem,
} from '@/types/meeting';

const BEST_RECORD_KEY = 'endless-meeting-best-seconds';
const TICK_MS = 100;
const TICK_SEC = TICK_MS / 1000;

function formatClockTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function shuffleOptions<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface ComputedRates {
  cloutPerSec: number;
  suspicionPerSec: number;
  sanityPerSec: number;
  decayMultiplier: number;
  qteBonusSec: number;
}

export function computeRates(
  upgrades: UpgradeItem[],
  isCameraOff: boolean
): ComputedRates {
  let cloutPerSec = 0;
  let upgradeSuspicionPerSec = 0;
  let decayMultiplier = 1;
  let qteBonusSec = 0;

  for (const u of upgrades) {
    if (u.count <= 0) continue;
    cloutPerSec += u.cloutPerSec * u.count;
    upgradeSuspicionPerSec += u.suspicionPerSec * u.count;
    if (u.sanityDecayMod > 0) {
      decayMultiplier *= Math.pow(1 - u.sanityDecayMod, u.count);
    }
    if (u.qteBonusSec) {
      qteBonusSec += u.qteBonusSec * u.count;
    }
  }

  decayMultiplier = Math.max(0.15, decayMultiplier);
  qteBonusSec = Math.min(6, qteBonusSec);

  const sanityPerSec = isCameraOff ? 4 : -1.5 * decayMultiplier;
  const suspicionPerSec = isCameraOff
    ? Math.max(1.5, 6 + upgradeSuspicionPerSec)
    : 1 + upgradeSuspicionPerSec;

  return {
    cloutPerSec,
    suspicionPerSec,
    sanityPerSec,
    decayMultiplier,
    qteBonusSec,
  };
}

function createInitialState(bestDurationSeconds = 0): MeetingState {
  return {
    status: 'idle',
    gameOverReason: undefined,
    elapsedSeconds: 0,
    sanity: 100,
    suspicion: 10,
    clout: 0,
    isCameraOff: false,
    activeEvent: null,
    activeEventExpiresAt: null,
    activeEventDurationSec: 0,
    chatLog: [
      {
        id: 'init-1',
        sender: 'Sistem Rapat',
        text: 'Rekaman rapat dimulai. Semua peserta wajib menyalakan kamera.',
        time: '--:--',
        isSystem: true,
      },
    ],
    upgrades: INITIAL_UPGRADES.map((u) => ({ ...u })),
    bestDurationSeconds,
    isNewRecord: false,
    notedCooldown: 0,
    thumbCooldown: 0,
    lastNodAt: 0,
    currentBuzzword: BOSS_BUZZWORDS[0],
    isBossSpeaking: true,
    floatingReactions: [],
    lastFeedback: null,
    qteCompleted: 0,
    totalNods: 0,
    peakClout: 0,
  };
}

type Action =
  | { type: 'LOAD_BEST'; best: number }
  | { type: 'START_GAME' }
  | { type: 'TICK'; dt: number }
  | { type: 'NOD'; now: number }
  | { type: 'SEND_NOTED'; time: string }
  | { type: 'SEND_THUMB' }
  | { type: 'REMOVE_REACTION'; id: string }
  | { type: 'TOGGLE_CAMERA' }
  | { type: 'BUY_UPGRADE'; upgradeId: string }
  | { type: 'TRIGGER_QTE'; event: MeetingEvent; expiresAt: number; totalDuration: number }
  | { type: 'RESOLVE_QTE'; choiceIndex: number | 'timeout' }
  | { type: 'CLEAR_FEEDBACK'; id: string }
  | { type: 'PUSH_CHAT'; message: ChatMessage }
  | { type: 'SET_BUZZWORD'; text: string; speaking: boolean }
  | { type: 'SHIFT_QTE_EXPIRY'; deltaMs: number };

function finalizeGameOver(
  state: MeetingState,
  reason: 'insane' | 'fired'
): MeetingState {
  const roundedElapsed = Math.floor(state.elapsedSeconds);
  const isNewRecord = roundedElapsed > state.bestDurationSeconds;
  const bestDurationSeconds = isNewRecord
    ? roundedElapsed
    : state.bestDurationSeconds;

  return {
    ...state,
    status: 'gameover',
    gameOverReason: reason,
    activeEvent: null,
    activeEventExpiresAt: null,
    activeEventDurationSec: 0,
    bestDurationSeconds,
    isNewRecord,
  };
}

function meetingReducer(state: MeetingState, action: Action): MeetingState {
  switch (action.type) {
    case 'LOAD_BEST': {
      return {
        ...state,
        bestDurationSeconds: Math.max(state.bestDurationSeconds, action.best),
      };
    }

    case 'START_GAME': {
      const fresh = createInitialState(state.bestDurationSeconds);
      const time = formatClockTime();
      return {
        ...fresh,
        status: 'playing',
        chatLog: [
          {
            id: uid('sys'),
            sender: 'Sistem Rapat',
            text: 'Anda bergabung ke "All-Hands Sinergi Q4 (Tanpa Batas Waktu)".',
            time,
            isSystem: true,
          },
          {
            id: uid('boss'),
            sender: 'Pak Bos (VP)',
            text: 'Selamat pagi tim! Kita mulai ya, izin share screen 84 slide.',
            time,
          },
        ],
      };
    }

    case 'TICK': {
      if (state.status !== 'playing') return state;
      const dt = action.dt;
      const nextElapsed = state.elapsedSeconds + dt;
      const nextNoted = Math.max(0, state.notedCooldown - dt);
      const nextThumb = Math.max(0, state.thumbCooldown - dt);

      if (state.activeEvent) {
        return {
          ...state,
          elapsedSeconds: nextElapsed,
          notedCooldown: nextNoted,
          thumbCooldown: nextThumb,
        };
      }

      const rates = computeRates(state.upgrades, state.isCameraOff);
      const nextSanity = clamp(state.sanity + rates.sanityPerSec * dt, 0, 100);
      const nextSuspicion = clamp(
        state.suspicion + rates.suspicionPerSec * dt,
        0,
        100
      );
      const nextClout = state.clout + rates.cloutPerSec * dt;
      const nextPeakClout = Math.max(state.peakClout, nextClout);

      const updated: MeetingState = {
        ...state,
        elapsedSeconds: nextElapsed,
        sanity: nextSanity,
        suspicion: nextSuspicion,
        clout: nextClout,
        peakClout: nextPeakClout,
        notedCooldown: nextNoted,
        thumbCooldown: nextThumb,
      };

      if (nextSanity <= 0) {
        return finalizeGameOver(updated, 'insane');
      }
      if (nextSuspicion >= 100) {
        return finalizeGameOver(updated, 'fired');
      }

      return updated;
    }

    case 'NOD': {
      if (state.status !== 'playing' || state.activeEvent) return state;
      const nextClout = state.clout + 2;
      return {
        ...state,
        clout: nextClout,
        peakClout: Math.max(state.peakClout, nextClout),
        suspicion: clamp(state.suspicion - 1, 0, 100),
        lastNodAt: action.now,
        totalNods: state.totalNods + 1,
      };
    }

    case 'SEND_NOTED': {
      if (
        state.status !== 'playing' ||
        state.activeEvent ||
        state.notedCooldown > 0
      ) {
        return state;
      }
      const nextClout = state.clout + 10;
      const newMsg: ChatMessage = {
        id: uid('self'),
        sender: 'Kamu',
        text: 'Noted Pak 👍',
        time: action.time,
        isSelf: true,
      };
      return {
        ...state,
        clout: nextClout,
        peakClout: Math.max(state.peakClout, nextClout),
        suspicion: clamp(state.suspicion - 5, 0, 100),
        notedCooldown: 4,
        chatLog: [...state.chatLog.slice(-45), newMsg],
      };
    }

    case 'SEND_THUMB': {
      if (
        state.status !== 'playing' ||
        state.activeEvent ||
        state.thumbCooldown > 0
      ) {
        return state;
      }
      const reaction = {
        id: uid('react'),
        emoji: '👍',
        x: 15 + Math.random() * 70,
      };
      return {
        ...state,
        suspicion: clamp(state.suspicion - 8, 0, 100),
        thumbCooldown: 6,
        floatingReactions: [...state.floatingReactions.slice(-10), reaction],
      };
    }

    case 'REMOVE_REACTION': {
      return {
        ...state,
        floatingReactions: state.floatingReactions.filter(
          (r) => r.id !== action.id
        ),
      };
    }

    case 'TOGGLE_CAMERA': {
      if (state.status !== 'playing' || state.activeEvent) return state;
      const nextCameraOff = !state.isCameraOff;
      const feedback: FeedbackBanner = {
        id: uid('fb'),
        text: nextCameraOff
          ? 'Kamera OFF — Mode Rebahan aktif (+4 Sanity/dtk, Bos makin curiga!)'
          : 'Kamera ON — Kembali pura-pura fokus di depan layar.',
        type: 'info',
      };
      return {
        ...state,
        isCameraOff: nextCameraOff,
        lastFeedback: feedback,
      };
    }

    case 'BUY_UPGRADE': {
      if (state.status !== 'playing') return state;
      const target = state.upgrades.find((u) => u.id === action.upgradeId);
      if (!target) return state;
      const cost = getUpgradeCost(target);
      if (state.clout < cost) return state;

      const updatedUpgrades = state.upgrades.map((u) =>
        u.id === action.upgradeId ? { ...u, count: u.count + 1 } : u
      );

      const feedback: FeedbackBanner = {
        id: uid('fb'),
        text: `Upgrade terpasang: ${target.name} (Lv.${target.count + 1})`,
        type: 'success',
      };

      return {
        ...state,
        clout: state.clout - cost,
        upgrades: updatedUpgrades,
        lastFeedback: feedback,
      };
    }

    case 'TRIGGER_QTE': {
      if (state.status !== 'playing' || state.activeEvent) return state;
      return {
        ...state,
        activeEvent: action.event,
        activeEventExpiresAt: action.expiresAt,
        activeEventDurationSec: action.totalDuration,
      };
    }

    case 'RESOLVE_QTE': {
      if (state.status !== 'playing' || !state.activeEvent) return state;
      const event = state.activeEvent;
      const penalty = event.failSuspicionPenalty ?? 25;

      if (action.choiceIndex === 'timeout') {
        const nextSuspicion = clamp(state.suspicion + penalty, 0, 100);
        const updated: MeetingState = {
          ...state,
          suspicion: nextSuspicion,
          activeEvent: null,
          activeEventExpiresAt: null,
          activeEventDurationSec: 0,
          lastFeedback: {
            id: uid('fb'),
            text: `Waktu habis! Bos mencatat kelalaianmu (+${penalty} Kecurigaan).`,
            type: 'danger',
          },
        };
        return nextSuspicion >= 100
          ? finalizeGameOver(updated, 'fired')
          : updated;
      }

      const chosen = event.options[action.choiceIndex];
      if (!chosen) return state;

      if (chosen.isCorrect) {
        const nextClout = state.clout + 10;
        return {
          ...state,
          clout: nextClout,
          peakClout: Math.max(state.peakClout, nextClout),
          suspicion: clamp(state.suspicion - 4, 0, 100),
          qteCompleted: state.qteCompleted + 1,
          activeEvent: null,
          activeEventExpiresAt: null,
          activeEventDurationSec: 0,
          lastFeedback: {
            id: uid('fb'),
            text: chosen.outcomeText,
            type: 'success',
          },
        };
      }

      const nextSuspicion = clamp(state.suspicion + penalty, 0, 100);
      const updated: MeetingState = {
        ...state,
        suspicion: nextSuspicion,
        activeEvent: null,
        activeEventExpiresAt: null,
        activeEventDurationSec: 0,
        lastFeedback: {
          id: uid('fb'),
          text: chosen.outcomeText,
          type: 'danger',
        },
      };
      return nextSuspicion >= 100
        ? finalizeGameOver(updated, 'fired')
        : updated;
    }

    case 'CLEAR_FEEDBACK': {
      if (state.lastFeedback?.id !== action.id) return state;
      return {
        ...state,
        lastFeedback: null,
      };
    }

    case 'PUSH_CHAT': {
      if (state.status !== 'playing') return state;
      return {
        ...state,
        chatLog: [...state.chatLog.slice(-45), action.message],
      };
    }

    case 'SET_BUZZWORD': {
      if (state.status !== 'playing') return state;
      return {
        ...state,
        currentBuzzword: action.text,
        isBossSpeaking: action.speaking,
      };
    }

    case 'SHIFT_QTE_EXPIRY': {
      if (!state.activeEvent || state.activeEventExpiresAt === null) return state;
      return {
        ...state,
        activeEventExpiresAt: state.activeEventExpiresAt + action.deltaMs,
      };
    }

    default:
      return state;
  }
}

export function useMeetingGame() {
  const [state, dispatch] = useReducer(meetingReducer, undefined, () =>
    createInitialState(0)
  );
  // Suara mati secara bawaan; hanya menyala bila pengguna mengaktifkannya.
  // Preferensi dibaca lewat useSyncExternalStore agar aman dari hydration.
  const storedSoundOn = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return window.localStorage.getItem('emc-sound-enabled') === '1';
      } catch {
        return false;
      }
    },
    () => false
  );
  const [mutedOverride, setMutedOverride] = useState<boolean | null>(null);
  const isMuted = mutedOverride ?? !storedSoundOn;
  const [isPaused, setIsPaused] = useState(false);
  const pausedAtRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);

  const nextQteAtRef = useRef<number>(22);
  const nextBotChatAtRef = useRef<number>(10);
  const nextAmbientChatAtRef = useRef<number>(16);
  const nextBuzzwordAtRef = useRef<number>(4.5);
  const lastEventIdRef = useRef<string | null>(null);

  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Sinkronkan mesin suara dengan status mute (bawaan: mati)
  useEffect(() => {
    soundFx.setMuted(isMuted);
  }, [isMuted]);

  // Load best duration record from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BEST_RECORD_KEY);
      if (raw) {
        const parsed = Number.parseInt(raw, 10);
        if (Number.isFinite(parsed) && parsed > 0) {
          dispatch({ type: 'LOAD_BEST', best: parsed });
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Persist new records on gameover
  useEffect(() => {
    if (state.status === 'gameover' && state.bestDurationSeconds > 0) {
      try {
        window.localStorage.setItem(
          BEST_RECORD_KEY,
          String(state.bestDurationSeconds)
        );
      } catch {
        // Ignore storage write errors
      }
    }
  }, [state.status, state.bestDurationSeconds]);

  // Play gameover sound when status flips to gameover
  const prevStatusRef = useRef<MeetingState['status']>('idle');
  useEffect(() => {
    if (
      prevStatusRef.current === 'playing' &&
      state.status === 'gameover' &&
      state.gameOverReason
    ) {
      soundFx.gameOver(state.gameOverReason);
    }
    prevStatusRef.current = state.status;
  }, [state.status, state.gameOverReason]);

  // Auto-clear feedback banner after 3.2 seconds
  useEffect(() => {
    if (!state.lastFeedback) return;
    const id = state.lastFeedback.id;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'CLEAR_FEEDBACK', id });
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [state.lastFeedback]);

  // Main 100ms game loop while playing (berhenti saat jeda)
  useEffect(() => {
    if (state.status !== 'playing' || isPaused) return;

    const interval = window.setInterval(() => {
      const current = stateRef.current;
      if (current.status !== 'playing') return;

      dispatch({ type: 'TICK', dt: TICK_SEC });

      const elapsed = current.elapsedSeconds + TICK_SEC;

      // Cycle boss buzzwords every ~5 seconds
      if (elapsed >= nextBuzzwordAtRef.current) {
        nextBuzzwordAtRef.current = elapsed + 4.5 + Math.random() * 2;
        const pool = BOSS_BUZZWORDS.filter((b) => b !== current.currentBuzzword);
        const nextText =
          pool[Math.floor(Math.random() * pool.length)] ?? BOSS_BUZZWORDS[0];
        dispatch({
          type: 'SET_BUZZWORD',
          text: nextText,
          speaking: true,
        });
      }

      // Auto-chat bot upgrade every 10 seconds
      const botUpgrade = current.upgrades.find((u) => u.id === 'bot-chat');
      if (botUpgrade && botUpgrade.count > 0) {
        if (elapsed >= nextBotChatAtRef.current) {
          nextBotChatAtRef.current = elapsed + 10;
          const msg =
            BOT_CHAT_MESSAGES[
              Math.floor(Math.random() * BOT_CHAT_MESSAGES.length)
            ];
          dispatch({
            type: 'PUSH_CHAT',
            message: {
              id: uid('bot'),
              sender: 'Kamu (Auto-Bot)',
              text: msg,
              time: formatClockTime(),
              isSelf: true,
            },
          });
        }
      } else {
        nextBotChatAtRef.current = elapsed + 10;
      }

      // Ambient coworker chat every 17-26 seconds
      if (elapsed >= nextAmbientChatAtRef.current) {
        nextAmbientChatAtRef.current = elapsed + 17 + Math.random() * 9;
        const sample =
          AMBIENT_CHATS[Math.floor(Math.random() * AMBIENT_CHATS.length)];
        dispatch({
          type: 'PUSH_CHAT',
          message: {
            id: uid('coworker'),
            sender: sample.sender,
            text: sample.text,
            time: formatClockTime(),
          },
        });
      }

      // Random QTE spawner every 20-35 seconds
      if (!current.activeEvent && elapsed >= nextQteAtRef.current) {
        nextQteAtRef.current = elapsed + 20 + Math.random() * 15;
        const candidates = MEETING_EVENTS.filter(
          (e) => e.id !== lastEventIdRef.current
        );
        const picked =
          candidates[Math.floor(Math.random() * candidates.length)] ??
          MEETING_EVENTS[0];
        lastEventIdRef.current = picked.id;

        const rates = computeRates(current.upgrades, current.isCameraOff);
        const totalDuration = picked.durationSec + rates.qteBonusSec;
        const randomizedEvent: MeetingEvent = {
          ...picked,
          options: shuffleOptions(picked.options),
        };
        soundFx.qteAlarm();
        dispatch({
          type: 'TRIGGER_QTE',
          event: randomizedEvent,
          expiresAt: Date.now() + totalDuration * 1000,
          totalDuration,
        });
      }
    }, TICK_MS);

    return () => window.clearInterval(interval);
  }, [state.status, isPaused]);

  const togglePause = useCallback(() => {
    if (stateRef.current.status !== 'playing') return;
    if (isPausedRef.current) {
      // Lanjut: geser tenggat QTE sejauh durasi jeda agar adil
      if (pausedAtRef.current !== null) {
        dispatch({ type: 'SHIFT_QTE_EXPIRY', deltaMs: Date.now() - pausedAtRef.current });
      }
      pausedAtRef.current = null;
      isPausedRef.current = false;
      setIsPaused(false);
    } else {
      pausedAtRef.current = Date.now();
      isPausedRef.current = true;
      setIsPaused(true);
    }
  }, []);

  // Jeda otomatis saat tab disembunyikan
  useEffect(() => {
    if (state.status !== 'playing') return;
    const onVisibility = () => {
      if (document.hidden && !isPausedRef.current) togglePause();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [state.status, togglePause]);

  const startGame = useCallback(() => {
    pausedAtRef.current = null;
    isPausedRef.current = false;
    setIsPaused(false);
    nextQteAtRef.current = 18 + Math.random() * 10;
    nextBotChatAtRef.current = 10;
    nextAmbientChatAtRef.current = 14 + Math.random() * 6;
    nextBuzzwordAtRef.current = 4.5;
    lastEventIdRef.current = null;
    dispatch({ type: 'START_GAME' });
    soundFx.chat();
  }, []);

  const nod = useCallback(() => {
    if (stateRef.current.status !== 'playing' || stateRef.current.activeEvent || isPausedRef.current) {
      return;
    }
    soundFx.nod();
    dispatch({ type: 'NOD', now: Date.now() });
  }, []);

  const sendNoted = useCallback(() => {
    if (
      stateRef.current.status !== 'playing' ||
      stateRef.current.activeEvent ||
      isPausedRef.current ||
      stateRef.current.notedCooldown > 0
    ) {
      return;
    }
    soundFx.chat();
    dispatch({ type: 'SEND_NOTED', time: formatClockTime() });
  }, []);

  const sendThumb = useCallback(() => {
    if (
      stateRef.current.status !== 'playing' ||
      stateRef.current.activeEvent ||
      isPausedRef.current ||
      stateRef.current.thumbCooldown > 0
    ) {
      return;
    }
    soundFx.thumb();
    dispatch({ type: 'SEND_THUMB' });
  }, []);

  const removeReaction = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_REACTION', id });
  }, []);

  const toggleCamera = useCallback(() => {
    if (stateRef.current.status !== 'playing' || stateRef.current.activeEvent || isPausedRef.current) {
      return;
    }
    soundFx.camToggle(!stateRef.current.isCameraOff);
    dispatch({ type: 'TOGGLE_CAMERA' });
  }, []);

  const buyUpgrade = useCallback((upgradeId: string) => {
    const target = stateRef.current.upgrades.find((u) => u.id === upgradeId);
    if (!target) return;
    if (isPausedRef.current) return;
    if (stateRef.current.clout < getUpgradeCost(target)) return;
    soundFx.buyUpgrade();
    dispatch({ type: 'BUY_UPGRADE', upgradeId });
  }, []);

  const resolveQTE = useCallback((choiceIndex: number | 'timeout') => {
    const active = stateRef.current.activeEvent;
    if (!active || isPausedRef.current) return;
    if (choiceIndex === 'timeout') {
      soundFx.qteFail();
    } else {
      const option = active.options[choiceIndex];
      if (option?.isCorrect) {
        soundFx.qteSuccess();
      } else {
        soundFx.qteFail();
      }
    }
    dispatch({ type: 'RESOLVE_QTE', choiceIndex });
  }, []);

  const toggleMute = useCallback(() => {
    setMutedOverride((prev) => {
      const next = !(prev ?? !storedSoundOn);
      try {
        window.localStorage.setItem('emc-sound-enabled', next ? '0' : '1');
      } catch {
        // abaikan
      }
      return next;
    });
  }, [storedSoundOn]);

  // Keyboard shortcuts while playing (disabled when QTE modal is open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const current = stateRef.current;
      if (current.status !== 'playing') return;
      if (e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault();
        togglePause();
        return;
      }
      if (current.activeEvent || isPausedRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        nod();
      } else if (e.code === 'KeyN') {
        e.preventDefault();
        sendNoted();
      } else if (e.code === 'KeyT') {
        e.preventDefault();
        sendThumb();
      } else if (e.code === 'KeyC') {
        e.preventDefault();
        toggleCamera();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nod, sendNoted, sendThumb, toggleCamera, togglePause]);

  const rates = useMemo(
    () => computeRates(state.upgrades, state.isCameraOff),
    [state.upgrades, state.isCameraOff]
  );

  const affordableUpgradesCount = useMemo(
    () =>
      state.upgrades.filter((u) => state.clout >= getUpgradeCost(u)).length,
    [state.upgrades, state.clout]
  );

  return {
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
  };
}
