export const BOSS_BUZZWORDS: string[] = [
  'Kita perlu sinergi lintas divisi untuk mengejar target Q4 yang lebih agile.',
  'Izin share screen ya teman-teman, apakah layar saya sudah terlihat?',
  'Mari kita lihat gambaran besarnya dari sudut pandang helikopter view.',
  'Tolong pastikan semua deliverable sudah aligned dengan ekspektasi stakeholder.',
  'Ini bukan soal kerja keras, tapi soal ownership dan mindset kolaboratif.',
  'Bisa kita park dulu isu ini di parking lot biar rapat tetap on track?',
  'Kita harus berani keluar dari zona nyaman untuk menciptakan terobosan eksponensial.',
  'Nanti detail teknisnya kita bahas offline di grup WhatsApp setelah call ini.',
  'Saya apresiasi effort tim, tapi angkanya masih perlu kita push lebih agresif.',
  'Jangan lupa update tracker di spreadsheet sebelum jam 5 sore ini ya.',
  'Sebentar, suara saya terdengar jelas atau putus-putus di sana?',
  'Kita butuh quick win minggu ini supaya KPI departemen tetap hijau.',
  'Ayo kita brainstorm tanpa batasan, tidak ada ide yang salah di ruangan ini.',
  'Coba kita double-click lagi kenapa konversinya sempat turun dua persen.',
  'Intinya kita harus pivot cepat mengikuti dinamika market yang disruptif.',
  'Tolong yang mic-nya masih bocor suara motor bisa dibantu mute dulu ya.',
  'Ini akan jadi fondasi strategis untuk roadmap tahun depan yang lebih solid.',
  'Sebelum kita tutup, apakah ada satu atau dua pertanyaan singkat? (Lanjut 40 menit lagi)',
  'Mari kita jaga momentum positif ini dengan weekly sync yang lebih intens.',
  'Saya mau dengar suara dari temen-temen yang dari tadi belum berpendapat.',
  'Fokus kita sekarang adalah efisiensi maksimal dengan sumber daya yang ada.',
  'Silakan catat action items-nya ya, nanti saya minta notulen dalam 10 menit.',
  'Kalau kita tidak berinovasi hari ini, kompetitor akan menyalip di tikungan.',
  'Terima kasih waktunya, ini baru pemanasan sebelum rapat evaluasi utama.',
  'Kita semua satu perahu di sini, jadi mari mendayung ke arah visi yang sama.',
];

export const AMBIENT_CHATS: { sender: string; text: string }[] = [
  { sender: 'Rina (Produk)', text: 'Maaf pak sinyal saya merah, izin off cam sebentar ya' },
  { sender: 'Budi (Tech)', text: 'Sudah terlihat jelas pak layarnya 👍' },
  { sender: 'HRD Dina', text: 'Jangan lupa isi link absensi rapat di kolom chat ya guys~' },
  { sender: 'Sari (Finance)', text: 'Noted pak, nanti kami sesuaikan di budget Q4.' },
  { sender: 'Budi (Tech)', text: 'Setuju banget dengan poin barusan pak!' },
  { sender: 'Rina (Produk)', text: 'Halo? Suara saya masuk nggak ya? *kresek-kresek*' },
  { sender: 'Andi (Design)', text: 'Izin ke toilet sebentar ya pak 🙏' },
  { sender: 'HRD Dina', text: 'Semangat pagi semuanya! Keep the positive vibes ✨' },
  { sender: 'Sari (Finance)', text: 'Wah insight-nya daging banget pak hari ini.' },
  { sender: 'Andi (Design)', text: 'Slide-nya mantap pak, sangat visioner.' },
  { sender: 'Budi (Tech)', text: 'Siap gerak cepat setelah meeting ini pak!' },
  { sender: 'Rina (Produk)', text: 'Brb restart router, patah-patah parah 🙏' },
];

export const BOT_CHAT_MESSAGES: string[] = [
  'Siap Pak, laksanakan!',
  'Noted Pak, sangat setuju!',
  'Siap Pak, langsung kami follow up!',
  'Mantap Pak, siap eksekusi!',
  'Betul sekali Pak, sejalan dengan visi tim!',
];

export function glitchBuzzword(text: string, sanity: number): string {
  if (sanity >= 25) return text;

  const words = text.split(' ');
  const severity = Math.min(1, (25 - sanity) / 25); // 0 -> 1
  const distorted = words.map((word, index) => {
    const hash = (word.length * 17 + index * 31) % 100;
    if (severity > 0.65 && hash < 55) {
      return index % 3 === 0 ? 'sinergi...' : 'bla';
    }
    if (hash < severity * 65) {
      if (index % 4 === 0) return 'bla bla bla...';
      if (index % 4 === 1) return 'sinergi...';
      if (index % 4 === 2) return '...';
      return 'K-KPI??';
    }
    if (sanity < 12 && hash > 80) {
      return word.toUpperCase() + '?!';
    }
    return word;
  });

  return distorted.join(' ');
}
