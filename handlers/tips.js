const { FOOTER_MENU } = require('../utils/messages');

async function sendTips(sock, from) {
  const text = `💡 *Tips-SAPA: Tips Hidup Sehat & Cegah Diabetes*

1. Kurangi minuman manis, ganti dengan air putih atau teh tawar.
2. Perbanyak sayur dan buah, kurangi porsi nasi/karbohidrat olahan.
3. Aktif bergerak minimal 30 menit sehari (jalan kaki, bersepeda, dsb).
4. Jaga berat badan ideal dan lingkar pinggang.
5. Tidur cukup 7-8 jam dan kelola stres dengan baik.
6. Rutin cek kadar gula darah/HbA1c setiap 6 bulan.

Semangat menjaga kesehatan ya! 💪${FOOTER_MENU}`;

  await sock.sendMessage(from, { text });
}

module.exports = { sendTips };