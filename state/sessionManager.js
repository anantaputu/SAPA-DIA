const sessions = new Map();

const TIMEOUT_MS = 20 * 60 * 1000; // 20 menit (dalam rentang 15-30 menit sesuai spek)
const CHECK_INTERVAL = 60 * 1000;  // cek tiap 1 menit

function getSession(jid) {
  if (!sessions.has(jid)) {
    sessions.set(jid, {
      state: 'MAIN_MENU',
      data: {},
      lastActivity: Date.now()
    });
  }
  return sessions.get(jid);
}

function resetSession(jid) {
  sessions.set(jid, {
    state: 'MAIN_MENU',
    data: {},
    lastActivity: Date.now()
  });
  return sessions.get(jid);
}

function touchSession(jid) {
  const session = getSession(jid);
  session.lastActivity = Date.now();
  return session;
}

function startTimeoutChecker(sock) {
  setInterval(async () => {
    const now = Date.now();
    for (const [jid, session] of sessions.entries()) {
      if (session.state !== 'MAIN_MENU' && now - session.lastActivity > TIMEOUT_MS) {
        try {
          await sock.sendMessage(jid, {
            text: 'Halo! Karena tidak ada aktivitas selama beberapa saat, sesi percakapan ini kami akhiri ya.\nJika kamu ingin menggunakan layanan SAPA-DIA kembali, cukup ketik MENU. Terima kasih dan sehat selalu! 🙏'
          });
        } catch (err) {
          console.error('Gagal kirim pesan timeout ke', jid, err);
        }
        resetSession(jid);
      }
    }
  }, CHECK_INTERVAL);
}

module.exports = { getSession, resetSession, touchSession, startTimeoutChecker };