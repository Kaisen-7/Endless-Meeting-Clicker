export interface UpgradeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  baseCost: number;
  count: number;
  cloutPerSec: number; // Tambahan Poin Pencitraan otomatis
  suspicionPerSec: number; // Negatif berarti mengurangi kecurigaan
  sanityDecayMod: number; // Mengurangi kecepatan turunnya kewarasan (0.0 - 1.0)
  qteBonusSec?: number; // Tambahan waktu reaksi QTE
  autoChatIntervalSec?: number;
  autoChatText?: string;
}

export interface MeetingEventOption {
  label: string;
  isCorrect: boolean;
  outcomeText: string;
}

export interface MeetingEvent {
  id: string;
  title: string;
  prompt: string;
  durationSec: number; // Waktu reaksi dasar (misal: 4 detik)
  category: 'boss' | 'mic' | 'screen' | 'coworker';
  failSuspicionPenalty?: number;
  options: MeetingEventOption[];
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isSelf?: boolean;
  isSystem?: boolean;
}

export interface FloatingReaction {
  id: string;
  emoji: string;
  x: number;
}

export interface FeedbackBanner {
  id: string;
  text: string;
  type: 'success' | 'danger' | 'info';
}

export interface MeetingState {
  status: 'idle' | 'playing' | 'gameover';
  gameOverReason?: 'insane' | 'fired';
  elapsedSeconds: number;
  sanity: number; // 0 - 100 (Kalah jika <= 0)
  suspicion: number; // 0 - 100 (Kalah jika >= 100)
  clout: number; // Mata uang "Poin Pencitraan"
  isCameraOff: boolean; // Mode rebahan: +Sanity/dtk, tapi ++Suspicion/dtk
  activeEvent: MeetingEvent | null;
  activeEventExpiresAt: number | null;
  activeEventDurationSec: number;
  chatLog: ChatMessage[];
  upgrades: UpgradeItem[];
  bestDurationSeconds: number;
  isNewRecord: boolean;
  notedCooldown: number;
  thumbCooldown: number;
  lastNodAt: number;
  currentBuzzword: string;
  isBossSpeaking: boolean;
  floatingReactions: FloatingReaction[];
  lastFeedback: FeedbackBanner | null;
  qteCompleted: number;
  totalNods: number;
  peakClout: number;
}
