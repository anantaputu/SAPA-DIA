const fs = require('fs');
const path = require('path');

const FILE_PATH = path.join(__dirname, 'subscribers.json');

function loadSubscribers() {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, '[]');
  }
  const raw = fs.readFileSync(FILE_PATH, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveSubscribers(subscribers) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(subscribers, null, 2));
}

function addSubscriber(jid, nik) {
  const subscribers = loadSubscribers();
  const existing = subscribers.find(s => s.jid === jid);

  if (existing) {
    existing.nik = nik;
    existing.active = true;
  } else {
    subscribers.push({ jid, nik, active: true });
  }

  saveSubscribers(subscribers);
}

function removeSubscriber(jid) {
  const subscribers = loadSubscribers();
  const existing = subscribers.find(s => s.jid === jid);
  if (existing) {
    existing.active = false;
    saveSubscribers(subscribers);
  }
}

function getActiveSubscribers() {
  return loadSubscribers().filter(s => s.active);
}

module.exports = { addSubscriber, removeSubscriber, getActiveSubscribers };