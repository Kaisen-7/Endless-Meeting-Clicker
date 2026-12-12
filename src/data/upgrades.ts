import type { UpgradeItem } from '@/types/meeting';

export function getUpgradeCost(upgrade: UpgradeItem): number {
  return Math.floor(upgrade.baseCost * Math.pow(1.15, upgrade.count));
}

export const INITIAL_UPGRADES: UpgradeItem[] = [
  {
    id: 'kopi-susu',
    name: 'Kopi Susu Gula Aren',
    description:
      'Kafein darurat pengganjal mata. Memperlambat turunnya Kewarasan sebesar 15% per gelas.',
    icon: 'coffee',
    baseCost: 25,
    count: 0,
    cloutPerSec: 0,
    suspicionPerSec: 0,
    sanityDecayMod: 0.15,
  },
  {
    id: 'video-loop',
    name: 'Video Loop Mengangguk',
    description:
      'Rekaman 4 detik kamu manggut-manggut serius. -1 Kecurigaan/dtk & +2 Poin/dtk.',
    icon: 'video',
    baseCost: 75,
    count: 0,
    cloutPerSec: 2,
    suspicionPerSec: -1,
    sanityDecayMod: 0,
  },
  {
    id: 'kacamata',
    name: 'Kacamata Anti-Ngantuk',
    description:
      'Lensa pintar yang bikin matamu tampak fokus. +5 Poin/dtk & waktu reaksi QTE +1 detik.',
    icon: 'glasses',
    baseCost: 150,
    count: 0,
    cloutPerSec: 5,
    suspicionPerSec: 0,
    sanityDecayMod: 0,
    qteBonusSec: 1,
  },
  {
    id: 'bot-chat',
    name: 'Bot Chat "Siap Pak"',
    description:
      'Auto-reply korporat otomatis. +12 Poin/dtk, -0.5 Kecurigaan/dtk, dan kirim chat tiap 10 detik.',
    icon: 'bot',
    baseCost: 300,
    count: 0,
    cloutPerSec: 12,
    suspicionPerSec: -0.5,
    sanityDecayMod: 0,
    autoChatIntervalSec: 10,
    autoChatText: 'Siap Pak, laksanakan!',
  },
  {
    id: 'blur-bg',
    name: 'Background Blur Estetik',
    description:
      'Menyembunyikan kamar kos berantakan & kasur di belakangmu. +18 Poin/dtk, -2 Curiga/dtk, -10% drain Sanity.',
    icon: 'sparkles',
    baseCost: 500,
    count: 0,
    cloutPerSec: 18,
    suspicionPerSec: -2,
    sanityDecayMod: 0.1,
  },
  {
    id: 'ai-avatar',
    name: 'AI Avatar Executive',
    description:
      'Kloning digitalmu ikut rapat pakai kemeja rapi. +35 Poin/dtk, -3.5 Curiga/dtk, -12% drain Sanity.',
    icon: 'cpu',
    baseCost: 900,
    count: 0,
    cloutPerSec: 35,
    suspicionPerSec: -3.5,
    sanityDecayMod: 0.12,
  },
];
