# Simulator Rapat Tanpa Akhir (Endless Meeting Clicker) — Spesifikasi Teknis

## 1. Konsep Game
Game *clicker* sekaligus *survival* satir dengan antarmuka parodi Google Meet / Zoom. Pemain harus bertahan selama mungkin di dalam rapat tanpa akhir dengan cara menjaga **Kewarasan (Sanity)** agar tidak habis dan menekan **Kecurigaan Bos (Suspicion)** agar tidak dipecat, sambil mengumpulkan **Poin Pencitraan (Clout)** untuk membeli *upgrade* pasif.

## 2. Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling & Animasi:** Tailwind CSS + Framer Motion + `lucide-react`
- **State Management:** React `useReducer` atau Zustand
- **Persistence:** `localStorage` (untuk rekor durasi rapat terlama)
- **Audio (Opsional):** Efek suara notifikasi chat, bunyi klik mic, dan alarm QTE

---

## 3. Struktur Folder
```text
src/
├── app/
│   └── page.tsx              # Wrapper antarmuka video call fullscreen
├── components/
│   ├── MeetingGrid.tsx       # Kotak kamera peserta (Bos, Rekan Kerja, Kamu)
│   ├── ControlBar.tsx        # Bar bawah (tombol klik utama: Angguk, Jempol, Cam Off)
│   ├── QTEModal.tsx          # Pop-up gangguan mendadak (Timer 3-4 detik)
│   ├── SidePanel.tsx         # Tab "Chat Rapat" & Tab "Toko Upgrade"
│   ├── StatusHeader.tsx      # Durasi rapat, bar Kewarasan, bar Kecurigaan, Poin
│   └── GameOverModal.tsx     # Surat peringatan HRD / Notifikasi banting laptop
├── data/
│   ├── upgrades.ts           # Daftar item pasif di toko
│   ├── events.ts             # Daftar gangguan mendadak (QTE)
│   └── buzzwords.ts          # Teks omongan bos yang muncul bergantian
├── types/
│   └── meeting.ts            # Definisi tipe TypeScript
└── hooks/
    └── useMeetingGame.ts     # Game loop, auto-clicker upgrades, spawner QTE
```

---

## 4. Data Model (`src/types/meeting.ts`)
```typescript
export interface UpgradeItem {
  id: string;
  name: string;
  description: string;
  baseCost: number;
  count: number;
  cloutPerSec: number;      // Tambahan Poin Pencitraan otomatis
  suspicionPerSec: number;  // Negatif berarti mengurangi kecurigaan
  sanityDecayMod: number;   // Mengurangi kecepatan turunnya kewarasan (0.0 - 1.0)
}

export interface MeetingEvent {
  id: string;
  title: string;
  prompt: string;
  durationSec: number;      // Waktu reaksi (misal: 4 detik)
  options: {
    label: string;
    isCorrect: boolean;
    outcomeText: string;
  }[];
}

export interface MeetingState {
  status: 'idle' | 'playing' | 'gameover';
  gameOverReason?: 'insane' | 'fired';
  elapsedSeconds: number;
  sanity: number;           // 0 - 100 (Kalah jika <= 0)
  suspicion: number;        // 0 - 100 (Kalah jika >= 100)
  clout: number;            // Mata uang "Poin Pencitraan"
  isCameraOff: boolean;     // Mode rebahan: +Sanity/dtk, tapi ++Suspicion/dtk
  activeEvent: MeetingEvent | null;
  chatLog: { sender: string; text: string; time: string }[];
  upgrades: UpgradeItem[];
}
```

---

## 5. Mekanik Inti & Balancing
- **Passive Decay (Per Detik):**
  - Saat Kamera ON: `sanity` turun `-1.5/detik`, `suspicion` naik `+1/detik`.
  - Saat Kamera OFF (Mode Rebahan): `sanity` pulih `+4/detik`, tapi `suspicion` melonjak `+6/detik`.
- **Tombol Aksi Utama (`ControlBar`):**
  - **Angguk-angguk:** `+2 Poin Pencitraan`, `-1 Kecurigaan` (tanpa cooldown, bisa di-spam).
  - **Ketik "Noted Pak":** `+10 Poin Pencitraan`, `-5 Kecurigaan` (Cooldown 4 detik, otomatis mengirim pesan ke *Chat Rapat*).
  - **Reaksi Jempol 👍:** `-8 Kecurigaan` (Cooldown 6 detik, memunculkan animasi jempol melayang di layar).
  - **Toggle Kamera OFF:** Mengaktifkan/mematikan mode rebahan.
- **Gangguan Mendadak (*Quick Time Events* tiap 20–35 detik):**
  - *Bos memanggil namamu:* Pilih **"Maaf pak, jaringan putus-putus"** atau **"Setuju dengan poin tadi"** sebelum bar waktu habis. Gagal: `+25 Kecurigaan`.
  - *Mic lupa di-mute saat menghela napas:* Klik tombol **MUTE** segera.
  - *Salah Share Screen (terbuka tab belanja online):* Klik **Stop Sharing** sebelum ketahuan.
- **Cost Scaling Upgrade:** `Math.floor(baseCost * Math.pow(1.15, count))`

### Contoh Daftar Upgrade (`src/data/upgrades.ts`)
| Nama Upgrade | Harga Awal | Efek Pasif |
| :--- | :---: | :--- |
| **Kopi Susu Gula Aren** | 25 Poin | Memperlambat turunnya Kewarasan sebesar 15% |
| **Video Loop Mengangguk** | 75 Poin | Otomatis `-1 Kecurigaan/detik` & `+2 Poin/detik` |
| **Kacamata Anti-Ngantuk** | 150 Poin | `+5 Poin/detik` & durasi QTE bertambah +1 detik |
| **Bot Chat "Siap Pak"** | 300 Poin | Otomatis `+12 Poin/detik` dan kirim chat tiap 10 detik |

---

## 6. Desain UI/UX
- **Estetika:** 100% parodi Google Meet / Zoom mode gelap (`#202124` background utama, `#3c4043` tile kamera peserta).
- **Detail Imersif:**
  - Kotak kamera Bos memiliki *border* biru menyala saat dia "berbicara", lengkap dengan *live subtitle* di bawah layar berisi kalimat klise kantor (*"Kita perlu sinergi lintas divisi untuk Q4..."*, *"Izin share screen ya, apakah sudah terlihat?"*).
  - Kotak kamera rekan kerja lain diberi status kocak (misal: *"Rina (Reconnecting...)"*, *"Budi (Lagi Makan)"*).
  - Saat `sanity < 25`, teks *subtitle* bos mulai berubah jadi acak/glitch (*"Sinergi... bla bla bla..."*).

---

## 7. Checklist Eksekusi
1. Inisialisasi proyek Next.js + Tailwind CSS + Framer Motion + Lucide Icons.
2. Buat data statis di `src/data/upgrades.ts`, `src/data/events.ts` (minimal 8 skenario QTE), dan `src/data/buzzwords.ts` (minimal 20 kalimat rapat).
3. Bangun *hook* `src/hooks/useMeetingGame.ts` yang menangani: *passive decay*, *mode kamera off*, perhitungan *cost scaling* upgrade, cooldown tombol aksi, dan *random event trigger*.
4. Susun tampilan antarmuka video call (`MeetingGrid`, `ControlBar`, `SidePanel`, `QTEModal`, `StatusHeader`) agar terasa autentik dan responsif.
5. Tambahkan `GameOverModal` berbentuk surat peringatan HRD (*"Anda Dipecat"*) atau notifikasi *"Anda Keluar dari Rapat Sambil Membanting Laptop"*, lengkap dengan rekor durasi rapat terlama di `localStorage`.