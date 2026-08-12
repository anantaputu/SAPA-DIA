const { FOOTER_MENU } = require('../utils/messages');

// Urutan pertanyaan (index 0 = pertanyaan setelah usia, karena usia sudah ditanya duluan di mainMenu.js)
const QUESTIONS = [
  {
    text: `Apakah ada anggota keluarga kandung (Orang tua, kakak, adik, atau kakek/nenek) yang punya riwayat diabetes/gula darah?
1. Tidak ada
2. Ada (Kakek / Nenek / Paman / Bibi)
3. Ada (Orang Tua / Saudara Kandung)`,
    max: 3
  },
  {
    text: `Bagaimana bentuk tubuh atau ukuran pinggangmu saat ini?
1. Ideal / Normal
2. Berat badan berlebih (Agak gemuk)
3. Buncit (Lingkar pinggang > 90 cm untuk Pria, atau > 80 cm untuk Wanita)`,
    max: 3
  },
  {
    text: `Seberapa sering kamu berolahraga atau melakukan aktivitas fisik ringan (seperti jalan cepat/sepeda) minimal 30 menit sehari?
1. Rutin (Hampir setiap hari)
2. Jarang (1–2 kali seminggu)
3. Hampir tidak pernah / Lebih banyak duduk`,
    max: 3
  },
  {
    text: `Dalam sehari, seberapa sering kamu mengonsumsi makanan/minuman manis (seperti teh manis, kopi saset, boba, atau kue)?
1. Jarang (Hanya sesekali)
2. 1 kali sehari
3. Lebih dari 2 kali sehari`,
    max: 3
  }
];

function classifyRisk(score) {
  if (score <= 8) return 'rendah';
  if (score <= 12) return 'sedang';
  return 'tinggi';
}

function resultMessage(level) {
  if (level === 'rendah') {
    return `Keren! Risiko diabetes kamu saat ini RENDAH 🟢. Tetap jaga pola makan dan rutinkan olahraga ya. Sampai jumpa di jadwal pemeriksaan SAPA-DIA berikutnya!${FOOTER_MENU}`;
  }
  if (level === 'sedang') {
    return `Perhatian! Risiko diabetes kamu berada di tingkat SEDANG 🟡. Ada beberapa kebiasaan hidup atau faktor risiko yang perlu diperbaiki. Sangat disarankan untuk melakukan pemeriksaan HbA1c langsung bareng tim SAPA-DIA untuk memastikan kondisi gula darahmu.${FOOTER_MENU}`;
  }
  return `Waspada! Risiko diabetes kamu tergolong TINGGI 🔴. Jangan panik dulu ya, tapi ini sinyal penting dari tubuhmu! Yuk, segera temui tim mahasiswa SAPA-DIA atau datang ke Puskesmas terdekat untuk cek darah HbA1c.${FOOTER_MENU}`;
}

// session.data.step: 0 = baru jawab usia (Q1), 1 = baru jawab Q2 (index 0 di QUESTIONS), dst.
async function handleRiskCalc(sock, from, text, session) {
  const answer = parseInt(text.trim(), 10);
  const isAgeQuestion = session.data.step === 0;
  const validMax = isAgeQuestion ? 4 : 3;

  if (isNaN(answer) || answer < 1 || answer > validMax) {
    await sock.sendMessage(from, { text: 'Balasan tidak valid, coba pilih salah satu angka yang tersedia ya.' });
    return;
  }

  session.data.riskScore = (session.data.riskScore || 0) + answer;
  session.data.step += 1;

  const nextIndex = session.data.step - 1; // index ke QUESTIONS untuk pertanyaan berikutnya

  if (nextIndex < QUESTIONS.length) {
    await sock.sendMessage(from, { text: QUESTIONS[nextIndex].text });
  } else {
    const level = classifyRisk(session.data.riskScore);
    await sock.sendMessage(from, { text: resultMessage(level) });
    session.state = 'MAIN_MENU';
    session.data = {};
  }
}

module.exports = { handleRiskCalc };