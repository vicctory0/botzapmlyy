
import { menuPrincipal } from '../menus/menu.js'
import { criarSticker } from './sticker.js';
import { criarGifSticker } from './gif.js';
import { converterAudio } from './audio.js';
import { iniciarQuiz } from './quiz.js';




export async function executarComando(sock, msg, comando, usuario, cargo) {
    const jid = msg.key.remoteJid

    switch (comando) {



case 'quiz_geral':
    await iniciarQuiz(sock, msg, 'geral');
    break;

case 'quiz':
    await sock.sendMessage(jid, {
        text: `
╭━━━〔 🎀 QUIZ DA MILADY 〕━━━╮
┃
┃ Vamos testar seus conhecimentos!
┃
┃ Escolha uma categoria:
┃
┃ ♡ !quiz_geral
┃ ♡ !quiz_animais
┃ ♡ !quiz_anime
┃
╰━━━━━━━━━━━━━━━━━━━━╯
`
    });
    break;

case 'audio':
    if (
        !msg.message?.audioMessage &&
        !msg.message?.videoMessage &&
        !msg.message?.documentMessage
    ) {
        await sock.sendMessage(jid, {
            text: '🌸 Envie um vídeo com a legenda *!audio* para converter em MP3!'
        });
        break;
    }

    await converterAudio(sock, msg);
    break;

case 'gif':
    if (!msg.message?.videoMessage || !msg.message.videoMessage.gifPlayback) {
        await sock.sendMessage(jid, {
            text: '🌸 Envie um GIF como animação com a legenda *!gif* para criar sua figurinha!'
        });
        break;
    }

    await criarGifSticker(sock, msg);
    break;

case 'sticker':
    if (!msg.message?.imageMessage) {
        await sock.sendMessage(jid, {
            text: '🌸 Envie uma imagem com a legenda *!sticker* para criar sua figurinha!'
        });
        break;
    }

    await criarSticker(sock, msg);
    break;

        case 'menu':
            await sock.sendMessage(jid, {
                text: menuPrincipal()
            })
            break

        case 'ping':
            await sock.sendMessage(jid, {
                text: 'Milady está online!'
            })
            break

        case 'info':
            await sock.sendMessage(jid, {
                text: `
╭━━━〔 🎀
          MILADY BOT 〕━━━╮
┃
┃ ♡ _Olá! Seja bem-vindo(a)!_
┃ _Conheça um pouquinho sobre mim._
┃
┃ ୨୧ *INFORMAÇÕES GERAIS*
┃
┃ ♡ Nome: Milady
┃ ♡ Versão: 1.0
┃ ♡ Prefixo: !
┃ ♡ Categoria: Assistente virtual
┃ ♡ Status: Online
┃
┃ ୨୧ *MINHAS FUNCIONALIDADES*
┃
┃ ♡ Atendimento automático.
┃ ♡ Cadastro de clientes.
┃ ♡ Organização de encomendas.
┃ ♡ Criação de figurinhas.
┃ ♡ Quizzes e jogos.
┃ ♡ Downloads de mídia compatível.
┃
┃ ୨୧ *DESENVOLVIMENTO*
┃
┃ ♡ Criadores: Mily e Vicctory
┃ ♡ Projeto: Milady
╰━━━━━━━━━━━━━━━━━━━━╯
`
            });
            break;

        case 'dono':
            await sock.sendMessage(jid, {
                text: `
╭━━━〔 🎀
          SOBRE A CRIADORA 〕━━━╮
┃
┃ ♡ _Olá! Que bom ter você por aqui!_
┃
┃ ୨୧ *INFORMAÇÕES DA ARTISTA*
┃
┃ ♡ Nome: Mily
┃ ♡ Cargo: Criadora
┃ ♡ Projeto: Milady Bot
┃
┃ ୨୧ *CONTATO*
┃
┃ ♡ Instagram: @sweetmeowberry
┃ ♡ TikTok: Em breve!
┃
┃ ୨୧ *SOBRE*
┃
┃ A Milady foi criada para auxiliar
┃ nos atendimentos, organizar pedidos
┃ e facilitar o contato com os clientes.
┃
╰━━━━━━━━━━━━━━━━━━━━━━━━╯
`
            });
            break;

        default:
            return false;
    }

    return true;
}

