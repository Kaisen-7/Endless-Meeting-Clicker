import type { MeetingEvent } from '@/types/meeting';

export const MEETING_EVENTS: MeetingEvent[] = [
  {
    id: 'boss-calls-name',
    title: 'Pak Bos Memanggil Namamu!',
    prompt:
      '"Halo? Menurut kamu gimana proyeksi Q4 kita kalau dilihat dari sudut pandang eksekusi tim?"',
    durationSec: 4,
    category: 'boss',
    failSuspicionPenalty: 25,
    options: [
      {
        label: 'Maaf pak, jaringan putus-putus',
        isCorrect: true,
        outcomeText: 'Bos percaya sinyalmu jelek. Selamat (+8 Clout)!',
      },
      {
        label: 'Setuju banget dengan poin tadi, Pak',
        isCorrect: true,
        outcomeText: 'Bos mengangguk puas karena egonya terpenuhi (+8 Clout)!',
      },
      {
        label: 'Jujur saya nggak nyimak dari tadi, Pak',
        isCorrect: false,
        outcomeText: 'Bos melotot tajam ke arah webcam-mu! (+25 Kecurigaan)',
      },
    ],
  },
  {
    id: 'unmuted-sigh',
    title: 'MIC LUPA DI-MUTE!',
    prompt:
      'Kamu baru saja menghela napas panjang penuh keputusasaan dan indikator mic-mu menyala hijau!',
    durationSec: 3.5,
    category: 'mic',
    failSuspicionPenalty: 25,
    options: [
      {
        label: 'Klik MUTE Sekarang!',
        isCorrect: true,
        outcomeText: 'Mic dimatikan dalam sepersekian detik! Nyaris ketahuan!',
      },
      {
        label: 'Bilang "itu tadi kipas angin, Pak"',
        isCorrect: false,
        outcomeText: 'Semua orang dengar suara helaan napasmu yang berat (+25 Kecurigaan).',
      },
    ],
  },
  {
    id: 'wrong-share-screen',
    title: 'SALAH SHARE SCREEN!',
    prompt:
      'Alih-alih slide KPI, layar yang tampil justru keranjang belanja Shopee isi bantal leher & promo 12.12!',
    durationSec: 3.5,
    category: 'screen',
    failSuspicionPenalty: 25,
    options: [
      {
        label: 'Stop Sharing Segera!',
        isCorrect: true,
        outcomeText: 'Share screen ditutup sebelum Bos sempat baca total checkout-mu!',
      },
      {
        label: 'Jelaskan itu studi kasus e-commerce',
        isCorrect: false,
        outcomeText: 'Bos nggak beli alasanmu soal bantal leher (+25 Kecurigaan).',
      },
    ],
  },
  {
    id: 'boss-asks-slide',
    title: 'Pak Bos Minta Share Deck!',
    prompt:
      '"Coba kamu share screen deck revisi yang kemarin malam ya, biar kita bedah bareng-bareng!"',
    durationSec: 4,
    category: 'screen',
    failSuspicionPenalty: 22,
    options: [
      {
        label: 'Bentar Pak, laptop lagi freeze',
        isCorrect: true,
        outcomeText: 'Alasan klasik IT selalu ampuh. Kamu aman untuk sementara!',
      },
      {
        label: 'Kirim file PDF versi minggu lalu',
        isCorrect: false,
        outcomeText: 'Bos sadar tanggal filenya masih bulan kemarin (+22 Kecurigaan)!',
      },
      {
        label: 'Otw buka filenya Pak, loading...',
        isCorrect: true,
        outcomeText: 'Bos akhirnya lanjut ke agenda lain karena kelamaan menunggu.',
      },
    ],
  },
  {
    id: 'cat-or-ojol',
    title: 'Paket COD Datang!',
    prompt:
      'Terdengar teriakan "PAKET!!" dari pagar depan padahal pintu kamarmu terbuka dan mic aktif!',
    durationSec: 4,
    category: 'mic',
    failSuspicionPenalty: 22,
    options: [
      {
        label: 'Mute + matikan kamera 2 detik',
        isCorrect: true,
        outcomeText: 'Kamu bergerak secepat ninja. Rapat tetap kondusif!',
      },
      {
        label: 'Teriak "Taruh di teras aja bang!"',
        isCorrect: false,
        outcomeText: 'Suaramu menggema di seluruh ruang rapat (+22 Kecurigaan)!',
      },
    ],
  },
  {
    id: 'coworker-throws-under-bus',
    title: 'Budi Lempar Tanggung Jawab!',
    prompt:
      'Budi berkata: "Untuk bagian teknis yang telat kemarin, mungkin teman kita ini bisa jelaskan progresnya."',
    durationSec: 4.5,
    category: 'coworker',
    failSuspicionPenalty: 25,
    options: [
      {
        label: 'Kita lagi sync lintas divisi, Pak',
        isCorrect: true,
        outcomeText: 'Buzzword-mu sukses membingungkan Bos dan Budi (+10 Clout)!',
      },
      {
        label: 'Budi juga belum kirim datanya, Pak',
        isCorrect: false,
        outcomeText: 'Bos kesal melihat kalian saling menyalahkan di rapat (+25 Kecurigaan).',
      },
      {
        label: 'Aman Pak, tinggal finalisasi minor',
        isCorrect: true,
        outcomeText: 'Kalimat sakti "tinggal minor" menyelamatkan nyawamu lagi.',
      },
    ],
  },
  {
    id: 'camera-freeze-test',
    title: 'Bos Curiga Video Kamu Freeze!',
    prompt:
      '"Eh kok kamera kamu diam terus dari tadi? Coba gerak atau lambaikan tangan dong."',
    durationSec: 3.5,
    category: 'boss',
    failSuspicionPenalty: 25,
    options: [
      {
        label: 'Lambaikan tangan sambil senyum paksa',
        isCorrect: true,
        outcomeText: 'Bukti kehidupan terverifikasi. Bos puas!',
      },
      {
        label: 'Biarkan saja, pura-pura lag',
        isCorrect: false,
        outcomeText: 'Bos melihat kursor mouse kamu gerak di pantulan kacamata (+25 Kecurigaan)!',
      },
    ],
  },
  {
    id: 'hrd-icebreaker',
    title: 'HRD Minta Ice Breaking!',
    prompt:
      'HRD muncul: "Sebelum lanjut, yuk sebutkan 1 kata yang menggambarkan semangat hari ini!"',
    durationSec: 4.5,
    category: 'coworker',
    failSuspicionPenalty: 20,
    options: [
      {
        label: 'SINERGI! (Penuh Semangat)',
        isCorrect: true,
        outcomeText: 'HRD langsung terharu mendengar kata keramat itu (+10 Clout)!',
      },
      {
        label: 'Lelah.',
        isCorrect: false,
        outcomeText: 'HRD langsung mencatat namamu di daftar evaluasi mental (+20 Kecurigaan).',
      },
      {
        label: 'KOLABORATIF!',
        isCorrect: true,
        outcomeText: 'Jawaban aman khas karyawan teladan. Semua bertepuk tangan.',
      },
    ],
  },
  {
    id: 'chat-wrong-window',
    title: 'Salah Ketik di Chat Rapat!',
    prompt:
      'Kamu hampir mengirim "bos ngoceh mulu kapan kelarnya" ke chat publik rapat, bukan ke DM teman!',
    durationSec: 3.5,
    category: 'screen',
    failSuspicionPenalty: 28,
    options: [
      {
        label: 'Hapus Draft & Ketik "Siap Pak!"',
        isCorrect: true,
        outcomeText: 'Refleks jarimu menyelamatkan karier korporatmu!',
      },
      {
        label: 'Panik dan langsung tekan Enter',
        isCorrect: false,
        outcomeText: 'Chat terkirim ke 40 peserta. Hening mencekam (+28 Kecurigaan)!',
      },
    ],
  },
  {
    id: 'boss-pop-quiz',
    title: 'Evaluasi Mendadak Pak Bos!',
    prompt:
      '"Dari skala 1 sampai 10, seberapa yakin kita bisa kejar target akhir bulan tanpa lembur?"',
    durationSec: 4,
    category: 'boss',
    failSuspicionPenalty: 22,
    options: [
      {
        label: '11 Pak, optimis bersama tim!',
        isCorrect: true,
        outcomeText: 'Bos tersenyum lebar. Kamu baru saja menjilat dengan elegan (+12 Clout)!',
      },
      {
        label: 'Minus 5 Pak, nggak realistis',
        isCorrect: false,
        outcomeText: 'Bos langsung mencatat namamu untuk meeting 1-on-1 (+22 Kecurigaan).',
      },
    ],
  },
];
