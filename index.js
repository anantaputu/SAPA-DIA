const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion
} = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const pino = require('pino');
const qrcode = require('qrcode-terminal');

const { routeMessage } = require('./handlers/router');
const { startTimeoutChecker } = require('./state/sessionManager');
const { startWeeklyReminder } = require('./scheduler');

const logger = pino({ level: 'silent' });

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info');
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    auth: state,
    version,
    logger
  });

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('📱 Scan QR code ini pakai WhatsApp (Linked Devices → Link a Device):');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'close') {
      const statusCode = lastDisconnect?.error instanceof Boom
        ? lastDisconnect.error.output.statusCode
        : null;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;

      console.log('❌ Koneksi terputus.', shouldReconnect ? 'Mencoba reconnect...' : 'Logout, hapus folder auth_info lalu scan ulang.');
      if (shouldReconnect) startBot();
    } else if (connection === 'open') {
      console.log('✅ Bot SAPA-DIA berhasil tersambung ke WhatsApp!');
      startTimeoutChecker(sock);
      startWeeklyReminder(sock);
    }
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;

    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    if (from.endsWith('@g.us')) return;

    const text = (
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      msg.message.imageMessage?.caption ||
      ''
    ).trim();

    if (!text) return;

    console.log(`📩 ${from}: ${text}`);

    try {
      await routeMessage(sock, from, text);
    } catch (err) {
      console.error('Error saat memproses pesan:', err);
      await sock.sendMessage(from, { text: '⚠️ Terjadi error, coba lagi ya. Ketik MENU untuk kembali ke menu utama.' });
    }
  });

  return sock;
}

startBot().catch(err => console.error('Gagal start bot:', err));