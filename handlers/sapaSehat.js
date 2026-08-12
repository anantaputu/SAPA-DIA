const { FOOTER_MENU } = require('../utils/messages');
const { addSubscriber, removeSubscriber } = require('../data/subscriberStore');

async function handleSapaSehat(sock, from, text, session) {
  const choice = text.trim();

  if (choice === '1') {
    // NIK dipakai buat nentuin kategori pesan mingguan (normal/prediabetes/diabetes)
    const nik = session.data.nik || null;
    addSubscriber(from, nik);

    await sock.sendMessage(from, {
      text: `Terima kasih sudah bergabung di SAPA Sehat! 🎉
Fitur Pengingat Mingguanmu Berhasil Diaktifkan!

Kami akan menyapamu seminggu sekali setiap hari Minggu pagi. Pesan yang dikirimkan bakal disesuaikan khusus dengan kategori hasil tes HbA1c kamu.

Catatan: Jika nanti kamu ingin mematikan pengingat ini, kamu cukup masuk ke menu ini lagi dan pilih Matikan Pengingat.${FOOTER_MENU}`
    });
  } else if (choice === '2') {
    removeSubscriber(from);
    await sock.sendMessage(from, {
      text: `Baik, tidak masalah! 👍
Pengingat Mingguan Belum Diaktifkan.

Kamu tidak akan menerima pesan pengingat mingguan dari kami. Namun, jika suatu saat kamu berubah pikiran dan butuh pendampingan rutin, kamu bisa mengaktifkan fitur ini kapan saja lewat menu SAPA Sehat.${FOOTER_MENU}`
    });
  } else {
    await sock.sendMessage(from, { text: 'Balas dengan angka 1 (YA) atau 2 (TIDAK) ya!' });
    return;
  }

  session.state = 'MAIN_MENU';
}

module.exports = { handleSapaSehat };