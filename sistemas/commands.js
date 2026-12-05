import { menuPrincipal } from '../menus/menu.js';

export async function executarComando(sock, msg, comando, usuario, cargo) {
    switch (comando) {

        case 'menu':
            await sock.sendMessage(msg.key.remoteJid, {
                text: menuPrincipal(usuario, usuario, cargo)
            });
            break;

        case 'ping':
            await sock.sendMessage(msg.key.remoteJid, {
                text: '🌸 Pong! Milady está online!'
            });
            break;

        case 'info':
            await sock.sendMessage(msg.key.remoteJid, {
                text: `
╔══ 🌸 MILADY 🌸 ══╗
║
║ 🤖 Bot: Milady
║ 📦 Projeto: BOTZAP
║ 💻 Linguagem: JavaScript
║ 🔌 Conexão: Baileys
║
╚══════════════════╝
`
            });
            break;

        default:
            return false;
    }

    return true;
}
