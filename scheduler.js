const cron = require('node-cron');
const { getActiveSubscribers } = require('./data/subscriberStore');
const { findPatientByNIK } = require('./data/patients');

function messageForStatus(status) {
  if (status === 'normal') {
    return `Selamat hari Minggu! 😊 Hasil tes HbA1c kamu kemarin ada di kategori NORMAL 🟢. Keren banget, pertahankan ya!

💡 Tips Pekan Ini: Mumpung hari libur, yuk luangkan waktu jalan santai 30 menit bareng keluarga. Tetap batasi konsumsi boba atau teh manis kekinian ya, biar kadar gula darahmu awet aman!

Sampai jumpa di jadwal cek HbA1c berkala 6 bulan lagi bareng tim SAPA-DIA!`;
  }

  if (status === 'prediabetes') {
    return `Semangat pagi! 🌞
Hasil HbA1c kamu ada di kategori WASPADA / PREDIABETES.
Ingat, kondisi ini masih sangat bisa dikembalikan ke batas normal kok!

Misi Sehat Pekan Ini: "Rem Manisnya, Naikkan Sehatnya!"
🔸 Tukar Teh Manis/Kopi Saset: Coba ganti dengan air putih dingin atau teh tawar hangat.
🔸 Hati-hati Kemasan Reka-Reka: Minuman botol atau boba kekinian sering kali punya 3-4 sendok makan gula dalam satu gelas (padahal batas aman harianmu cuma 4 sendok makan!).
🔸 Camilan Sore: Kalau haus atau pengen yang segar-segar, pilih buah potong segar (seperti apel, semangka, atau pepaya) dibanding kue manis/es campur.

Yuk, coba tantangan ini selama seminggu ke depan! Tubuhmu pasti bakal kerasa lebih segar.`;
  }

  if (status === 'diabetes') {
    return `Halo, selamat pagi! 🙏 Tim SAPA-DIA hadir menyapa untuk mendampingi kesehatan gula darahmu 💙.

Pengingat Penting Pekan Ini: Sudahkah kamu melakukan kontrol rutin ke Puskesmas atau minum obat dari dokter sesuai jadwal minggu ini? Jangan sampai terlewat ya!

Jika minggu ini ada keluhan seperti badan terasa sangat lemas atau sering haus berlebih, Pilih menu SAPA-Konsul untuk terhubung ke tim SAPA-Dia agar tim kami bisa bantu arahkan rujukan.`;
  }

  // fallback kalau subscriber belum punya data NIK/HbA1c
  return `Selamat hari Minggu! 😊 Ini pengingat mingguan dari SAPA-DIA.

Yuk tetap jaga pola makan sehat, kurangi konsumsi gula berlebih, dan rutin bergerak minggu ini. Kalau kamu belum pernah cek HbA1c, yuk ketik MENU lalu pilih menu 1 untuk cek hasil tesmu!`;
}

function startWeeklyReminder(sock) {
  // Jadwal: setiap Minggu jam 08:00 WITA (Asia/Makassar)
  cron.schedule('0 8 * * 0', async () => {
    console.log('⏰ Menjalankan pengingat mingguan SAPA-Sehat...');
    const subscribers = getActiveSubscribers();

    for (const sub of subscribers) {
      const patient = sub.nik ? findPatientByNIK(sub.nik) : null;
      const status = patient ? patient.status : null;
      const text = messageForStatus(status);

      try {
        await sock.sendMessage(sub.jid, { text });
        console.log(`✅ Pengingat terkirim ke ${sub.jid}`);
      } catch (err) {
        console.error(`❌ Gagal kirim pengingat ke ${sub.jid}:`, err);
      }
    }
  }, {
    timezone: 'Asia/Makassar'
  });

  console.log('📅 Scheduler pengingat mingguan SAPA-Sehat aktif (tiap Minggu 08:00 WITA).');
}

module.exports = { startWeeklyReminder };