const { WELCOME, MAIN_MENU } = require('../utils/messages');

async function sendMainMenu(sock, from, withWelcome = false) {
  const text = withWelcome ? `${WELCOME}\n\n${MAIN_MENU}` : MAIN_MENU;
  await sock.sendMessage(from, { text });
}

async function handleMainMenu(sock, from, text, session) {
  const choice = text.trim();

  switch (choice) {
    case '1':
      session.state = 'HBA1C_NAME';
      session.data = {};
      await sock.sendMessage(from, { text: 'Untuk cek hasil pemeriksaan HbA1c kamu, boleh ketik Nama Lengkap dulu ya!' });
      break;

    case '2':
      session.state = 'RISK_QUIZ';
      session.data = { riskScore: 0, step: 0 };
      await sock.sendMessage(from, { text: 'Yuk, cek seberapa besar risiko kamu terkena diabetes! Cukup jawab 5 pertanyaan singkat ini ya. Balas dengan mengetik angka pilihanmu.' });
      await sock.sendMessage(from, {
        text: `Berapa usia kamu saat ini?
1. Di bawah 35 tahun
2. 35 – 44 tahun
3. 45 – 54 tahun
4. 55 tahun ke atas`
      });
      break;

    case '3':
      session.state = 'MAIN_MENU';
      await require('./tips').sendTips(sock, from);
      break;

    case '4':
      session.state = 'SAPA_SEHAT_CONFIRM';
      await sock.sendMessage(from, {
        text: `Selamat datang di SAPA Sehat! 😊 Biar pola hidup sehatmu makin konsisten, yuk aktifkan pengingat SAPA-Sehat!

Lewat fitur ini, kami akan mengirimkan 1 pesan pengingat setiap minggu yang disesuaikan dengan hasil tes HbA1c kamu, agar pola hidup sehatmu tetap terjaga.

AKTIFKAN PENGINGAT SAPA-SEHAT
1. YA
2. TIDAK`
      });
      break;

    case '5':
      session.state = 'KONSUL_TOPIC';
      await sock.sendMessage(from, {
        text: `Ada yang ingin kamu tanyakan atau konsultasikan seputar gula darah dan pola hidup sehat? Tim Pendamping SAPA-DIA siap bantu menjawab pertanyaanmu! Silakan pilih topik yang mau kamu tanyakan (Balas dengan angka 1-3):
1. Tanya Hasil Tes HbA1c / Risiko Diabetes
2. Informasi Rujukan & Lokasi Puskesmas Terdekat
3. Ketik Pertanyaan Bebas / Lainnya`
      });
      break;

    default:
      await sendMainMenu(sock, from, true);
  }
}

module.exports = { handleMainMenu, sendMainMenu };