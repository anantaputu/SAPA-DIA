const { findPatientByNIK } = require('../data/patients');
const { FOOTER_MENU } = require('../utils/messages');

function buildResultMessage(patient) {
  const statusLabel = {
    normal: 'NORMAL (Aman)',
    prediabetes: 'PREDIABETES (Waspada)',
    diabetes: 'RISIKO DIABETES (Perlu Penanganan)'
  }[patient.status];

  let body = `Halo Bapak/Ibu ${patient.nama} 👋 Berikut hasil pemeriksaan HbA1c kamu:
📊 Kadar HbA1c: ${patient.hba1c}%
📌 Status: ${statusLabel}
📅 Tanggal Tes: ${patient.tanggalTes}\n\n`;

  if (patient.status === 'normal') {
    body += 'Keren! Kadar gula darah rata-rata kamu dalam 2–3 bulan terakhir dalam kondisi sangat baik. Tetap pertahankan pola makan sehat dan rutin berolahraga ya!';
  } else if (patient.status === 'prediabetes') {
    body += 'Perhatian: Tubuhmu mulai memberikan sinyal penumpukan gula. Namun tenang, kondisi ini masih bisa dikembalikan ke batas normal dengan memperbaiki pola makan (kurangi manis) dan aktif bergerak.\nPilih menu Tips-SAPA untuk mendapatkan tips menjaga kadar gula darah atau menu SAPA-Konsul untuk langsung konsultasi dengan tim pendamping kami.';
  } else {
    body += 'Catatan Penting: Kadar gula darah rata-rata kamu tergolong tinggi. Jangan panik dulu ya! Kami sangat menyarankan Bapak/Ibu untuk berkonsultasi lebih lanjut ke Puskesmas atau fasilitas kesehatan terdekat.\nPilih menu SAPA-Konsul untuk tersambung langsung ke tim SAPA yang bisa membantu memberikan informasi rujukan Puskesmas terdekat.';
  }

  return body + FOOTER_MENU;
}

async function handleHbA1c(sock, from, text, session) {
  if (session.state === 'HBA1C_NAME') {
    session.data.nama = text.trim();
    session.state = 'HBA1C_NIK';
    await sock.sendMessage(from, { text: 'Oke! Sekarang ketik NIK kamu ya!' });
    return;
  }

  if (session.state === 'HBA1C_NIK') {
    const nik = text.trim();
    const patient = findPatientByNIK(nik);

    if (!patient) {
      await sock.sendMessage(from, {
        text: `Maaf, data dengan NIK tersebut belum kami temukan 🙏 Pastikan NIK yang kamu ketik sudah benar, atau hubungi tim SAPA-DIA lewat menu SAPA-Konsul.${FOOTER_MENU}`
      });
      session.state = 'MAIN_MENU';
      return;
    }

    session.data.nik = nik; // disimpan supaya bisa dipakai fitur SAPA-Sehat
    await sock.sendMessage(from, { text: buildResultMessage(patient) });
    session.state = 'MAIN_MENU';
  }
}

module.exports = { handleHbA1c };