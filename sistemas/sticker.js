
import { downloadMediaMessage } from '@whiskeysockets/baileys';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const executar = promisify(execFile);

export async function criarSticker(sock, msg) {
    const jid = msg.key.remoteJid;
    const pasta = await fs.mkdtemp(
        path.join(os.tmpdir(), 'milady-')
    );

    const entrada = path.join(pasta, 'imagem');
    const saida = path.join(pasta, 'figurinha.webp');

    try {
        const imagem = await downloadMediaMessage(
            msg,
            'buffer',
            {},
            {
                logger: console,
                reuploadRequest: sock.updateMediaMessage
            }
        );

        await fs.writeFile(entrada, imagem);

        await executar('ffmpeg', [
            '-y',
            '-i', entrada,
            '-vframes', '1',
            '-vf',
            'scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000',
            '-c:v', 'libwebp',
            '-quality', '80',
            saida
        ]);

        const figurinha = await fs.readFile(saida);

        await sock.sendMessage(jid, {
            sticker: figurinha
        }, {
            quoted: msg
        });

    } catch (erro) {
        console.error('Erro ao criar figurinha:', erro);

        await sock.sendMessage(jid, {
            text: '🌸 Não consegui transformar essa imagem em figurinha. Tente enviar outra imagem!'
        }, {
            quoted: msg
        });

    } finally {
        await fs.rm(pasta, {
            recursive: true,
            force: true
        });
    }
}

