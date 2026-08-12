const { getSession, resetSession, touchSession } = require('../state/sessionManager');
const { sendMainMenu, handleMainMenu } = require('./mainMenu');
const { handleHbA1c } = require('./hba1c');
const { handleRiskCalc } = require('./riskCalc');
const { handleSapaSehat } = require('./sapaSehat');
const { handleKonsul } = require('./konsul');
const { isMenuCommand, isDoneCommand, CLOSING_MESSAGE, KONSUL_CLOSING } = require('../utils/messages');

async function routeMessage(sock, from, text) {
  const session = touchSession(from);

  if (isDoneCommand(text)) {
    const closing = session.state === 'KONSUL_CHAT' ? KONSUL_CLOSING : CLOSING_MESSAGE;
    await sock.sendMessage(from, { text: closing });
    resetSession(from);
    return;
  }

  if (isMenuCommand(text)) {
    resetSession(from);
    await sendMainMenu(sock, from, true);
    return;
  }

  switch (session.state) {
    case 'MAIN_MENU':
      await handleMainMenu(sock, from, text, session);
      break;
    case 'HBA1C_NAME':
    case 'HBA1C_NIK':
      await handleHbA1c(sock, from, text, session);
      break;
    case 'RISK_QUIZ':
      await handleRiskCalc(sock, from, text, session);
      break;
    case 'SAPA_SEHAT_CONFIRM':
      await handleSapaSehat(sock, from, text, session);
      break;
    case 'KONSUL_TOPIC':
    case 'KONSUL_CHAT':
      await handleKonsul(sock, from, text, session);
      break;
    default:
      resetSession(from);
      await sendMainMenu(sock, from, true);
  }
}

module.exports = { routeMessage };