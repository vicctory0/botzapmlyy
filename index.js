import makeWASocket, {
    DisconnectReason,
    useMultiFileAuthState
} from '@whiskeysockets/baileys';

import qrcode from 'qrcode-terminal';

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
            console.log('\nBOTZAP conectado com sucesso! 🚀');
        }

        if (connection === 'close') {
            const motivo = lastDisconnect?.error?.output?.statusCode;

            if (motivo !== DisconnectReason.loggedOut) {
                console.log('Conexão perdida. Tentando reconectar...');
                setTimeout(conectarWhatsApp, 3000);
            } else {
                console.log('Sessão encerrada. Será necessário conectar novamente.');
            }
        }
    });

    sock.ev.on('creds.update', saveCreds);
}

conectarWhatsApp();
