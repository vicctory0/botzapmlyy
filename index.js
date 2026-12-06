
import makeWASocket, {
    DisconnectReason,
    useMultiFileAuthState
} from '@whiskeysockets/baileys';

import qrcode from 'qrcode-terminal';
import { executarComando } from './sistemas/commands.js';
import { responderQuiz } from './sistemas/quiz.js';

async function conectarWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState(
        'auth_info_baileys'
    );

    const sock = makeWASocket({
        auth: state
    });

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            console.log('\nEscaneie o QR Code pelo WhatsApp:\n');
            qrcode.generate(qr, { small: true });
        }

        if (connection === 'open') {
            console.log('\nMILADY conectada com sucesso! 🌸');
        }

        if (connection === 'close') {
            const motivo = lastDisconnect?.error?.output?.statusCode;

            if (motivo !== DisconnectReason.loggedOut) {
                console.log('Conexão perdida. Tentando reconectar...');
                setTimeout(conectarWhatsApp, 3000);
            } else {
                console.log('Sessão encerrada. Conecte novamente.');
            }
        }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async ({ messages, type }) => {
        if (type !== 'notify') return;

        for (const msg of messages) {
            if (!msg.message || msg.key.fromMe) continue;

            const jid = msg.key.remoteJid;

            if (
                jid === 'status@broadcast' ||
                jid.endsWith('@g.us')
            ) continue;

            const texto =
                msg.message.conversation ||
                msg.message.extendedTextMessage?.text ||
                msg.message.imageMessage?.caption ||
                msg.message.videoMessage?.caption ||
                msg.message.documentMessage?.caption ||
                '';

            const respondeuQuiz = await responderQuiz(sock, msg, texto);

            if (respondeuQuiz) continue;

            if (!texto.trim() || !texto.trim().startsWith('!')) {
                await sock.sendMessage(jid, {
                    text: '🌸 Olá! Sou a Milady!\nPara conhecer os comandos disponíveis nesta conversa, digite *!menu*.'
                });
                continue;
            }

            const [comando] = texto.slice(1).trim().toLowerCase().split(/\s+/);

            if (!comando) continue;

            const usuario = msg.pushName || 'Usuário';

            const reconhecido = await executarComando(
                sock,
                msg,
                comando,
                usuario,
                'Membro'
            );

            if (!reconhecido) {
                await sock.sendMessage(jid, {
                    text: '🌸 Não reconheci esse comando!\nDigite *!menu* para consultar os comandos disponíveis.'
                });
            }
        }
    });
}

conectarWhatsApp().catch(console.error);

