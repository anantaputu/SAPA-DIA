const FOOTER_MENU = '\n\nKetik MENU untuk kembali ke menu utama, atau ketik SELESAI jika sudah cukup.';

const WELCOME = `Hallo! Selamat datang di SAPA-DIA! Aku siap bantu kamu untuk menjaga kadar gula darah tetap aman dan hidup lebih sehat!

Sobat Sapa bisa pilih opsi di bawah ini sesuai yang Sobat Sapa butuhkan, ya!`;

const MAIN_MENU = `1️⃣ Cek hasil HbA1c
2️⃣ Hitung Resiko Diabetes Mandiri
3️⃣ Tips-SAPA
4️⃣ SAPA-Sehat
5️⃣ SAPA-Konsul

Balas dengan angka 1-5 ya!`;

const CLOSING_MESSAGE = `Terima kasih sudah menggunakan layanan SAPA-DIA! 🙏
Semoga informasi ini bermanfaat untuk menjaga kesehatan gula darahmu dan keluarga.

Kapan pun kamu butuh bantuan atau ingin cek informasi lagi, cukup ketik HALO atau MENU ya. Salam sehat selalu! 💙`;

const KONSUL_CLOSING = `Sama-sama Pak/Bu! Semoga penjelasan dari kami membantu ya. Sesi konsultasi ini kami akhiri dulu.
Jika ada pertanyaan lain di kemudian hari, jangan ragu untuk buka menu SAPA Konsul lagi. Tetap semangat jaga pola hidup sehatnya ya! 💙`;

function isMenuCommand(text) {
  return ['menu', 'halo', 'hallo', 'hai', 'hi'].includes(text.trim().toLowerCase());
}

function isDoneCommand(text) {
  return ['selesai', 'trimakasih', 'terimakasih', 'terima kasih'].includes(text.trim().toLowerCase());
}

module.exports = {
  FOOTER_MENU,
  WELCOME,
  MAIN_MENU,
  CLOSING_MESSAGE,
  KONSUL_CLOSING,
  isMenuCommand,
  isDoneCommand
};