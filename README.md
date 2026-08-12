# WA Bot (Baileys)

## Cara pakai

1. Install dependencies:
   ```
   npm install
   ```

2. Jalankan bot:
   ```
   npm start
   ```

3. Scan QR code yang muncul di terminal pakai WhatsApp:
   Linked Devices → Link a Device.

4. Setelah tersambung, coba chat ke nomor bot:
   - `!ping` → bot balas "pong 🏓"
   - `!menu` → lihat semua command
   - `!jam` → lihat waktu sekarang
   - `!info` → info bot

## Nambah command baru

Tinggal bikin file baru di folder `commands/`, contoh `commands/halo.js`:

```js
module.exports = {
  name: 'halo',
  description: 'Bot bakal say hi',
  async execute(sock, from) {
    await sock.sendMessage(from, { text: 'Halo juga!' });
  }
};
```

Bot bakal otomatis load command baru itu tiap kali direstart, tanpa perlu edit `index.js`.

## Deploy ke VPS pakai PM2

```
pm2 start index.js --name wa-bot
pm2 save
pm2 startup
pm2 logs wa-bot   # buat lihat QR code pertama kali
```

## Penting

- Jangan share/commit folder `auth_info/` — itu sesi login WhatsApp kamu.
- Hindari pakai bot buat broadcast/spam massal ke non-kontak, resiko nomor kena banned.
- Baileys itu unofficial API, update library secara berkala: `npm update @whiskeysockets/baileys`.
