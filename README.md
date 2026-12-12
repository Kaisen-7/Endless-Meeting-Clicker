# Endless Meeting Clicker — Simulator Rapat Tanpa Akhir

Game *clicker* sekaligus *survival* satir dengan antarmuka parodi Google Meet mode gelap. Bertahanlah selama mungkin di rapat online tanpa akhir dengan menjaga **Kewarasan (Sanity)** agar tidak habis, menekan **Kecurigaan Bos (Suspicion)** agar tidak dipecat HRD, dan mengumpulkan **Poin Pencitraan (Clout)** untuk membeli *upgrade* pasif.

## Mekanik Utama

- **Kewarasan & Mode Rebahan:** Saat kamera ON, Kewarasan turun `-1.5/detik` dan Kecurigaan naik `+1/detik`. Matikan kamera (*Mode Rebahan*) untuk memulihkan Kewarasan `+4/detik`, namun Kecurigaan Bos melonjak `+6/detik`.
- **Aksi Kontrol Rapat:**
  - **Angguk-angguk** (`Spasi`): `+2 Poin Pencitraan`, `-1 Kecurigaan` (tanpa *cooldown*).
  - **Ketik "Noted Pak"** (`N`): `+10 Poin Pencitraan`, `-5 Kecurigaan`, otomatis mengirim pesan ke *Chat Rapat* (*cooldown* 4 detik).
  - **Reaksi Jempol 👍** (`T`): `-8 Kecurigaan` dengan animasi reaksi melayang (*cooldown* 6 detik).
  - **Toggle Kamera ON/OFF** (`C`): Beralih ke Mode Rebahan.
- **Gangguan Mendadak (QTE):** Muncul tiap 20–35 detik (Bos memanggil nama, mic lupa di-mute, salah *share screen*, hingga evaluasi mendadak).
- **Toko Upgrade Pasif:** Mulai dari *Kopi Susu Gula Aren*, *Video Loop Mengangguk*, *Kacamata Anti-Ngantuk*, *Bot Chat "Siap Pak"*, *Background Blur Estetik*, hingga *AI Avatar Executive* dengan *cost scaling* `Math.floor(baseCost * 1.15^count)`.
- **Rekor Lokal:** Durasi bertahan terlama disimpan di `localStorage`.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling & Animasi:** Tailwind CSS v4 + Framer Motion + `lucide-react`
- **State & Audio:** React `useReducer` + Web Audio API

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser untuk memulai rapat.

## Verifikasi Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```
