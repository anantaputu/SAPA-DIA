async function handleKonsul(sock, from, text, session) {
  if (session.state === 'KONSUL_TOPIC') {
    const choice = text.trim();
    if (!['1', '2', '3'].includes(choice)) {
      await sock.sendMessage(from, { text: 'Balas dengan angka 1-3 ya!' });
      return;
    }
    session.data.topic = choice;
    session.state = 'KONSUL_CHAT';
    await sock.sendMessage(from, {
      text: 'Terima kasih! Pesan kamu sudah diteruskan ke Tim Pendamping SAPA-DIA 🙏. Kakak/Tim pendamping akan membalas pesanmu secepatnya dalam jam operasional (08.00–17.00 WITA). Mohon tunggu sebentar ya!'
    });
    return;
  }

  if (session.state === 'KONSUL_CHAT') {
    // Idealnya pesan di sini diteruskan ke tim manusia (live chat / notifikasi grup admin).
    // Contoh sederhana: sementara cuma dicatat di log.
    console.log(`💬 [KONSUL] Pesan dari ${from}: ${text}`);
    await sock.sendMessage(from, {
      text: 'Pesanmu sudah kami terima dan diteruskan ke tim pendamping ya 🙏. Ketik SELESAI kalau sesi konsultasi sudah cukup.'
    });
  }
}

module.exports = { handleKonsul };