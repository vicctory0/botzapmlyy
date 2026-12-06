
import { bancoPerguntas } from './banco-perguntas.js';

const partidas = new Map();

function sortearPerguntas(lista) {
    const embaralhadas = [...lista];

    for (let i = embaralhadas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [embaralhadas[i], embaralhadas[j]] =
            [embaralhadas[j], embaralhadas[i]];
    }

    return embaralhadas.slice(0, 5);
}

function montarPergunta(partida) {
    const [pergunta, opcoes, correta] =
        partida.perguntas[partida.indice];

    return `🎀 *QUIZ DA MILADY*
Pergunta ${partida.indice + 1}/5

${pergunta}

A) ${opcoes[0]}
B) ${opcoes[1]}
C) ${opcoes[2]}
D) ${opcoes[3]}

Responda apenas com A, B, C ou D.`;
}

export async function iniciarQuiz(sock, msg, categoria) {
    const jid = msg.key.remoteJid;
    const lista = bancoPerguntas[categoria];

    if (!lista || lista.length < 5) {
        await sock.sendMessage(jid, {
            text: '🌸 Ainda não há perguntas suficientes para essa categoria!'
        });
        return;
    }

    const partida = {
        perguntas: sortearPerguntas(lista),
        indice: 0,
        acertos: 0
    };

    partidas.set(jid, partida);

    await sock.sendMessage(jid, {
        text: montarPergunta(partida)
    });
}

export async function responderQuiz(sock, msg, resposta) {
    const jid = msg.key.remoteJid;
    const partida = partidas.get(jid);

    if (!partida) return false;

    const alternativa = resposta.trim().toUpperCase();

    if (!['A', 'B', 'C', 'D'].includes(alternativa)) {
        await sock.sendMessage(jid, {
            text: '🌸 Responda apenas com A, B, C ou D!'
        });
        return true;
    }

    const correta = partida.perguntas[partida.indice][2];

    if (alternativa === correta) {
        partida.acertos++;
    }

    partida.indice++;

    if (partida.indice === 5) {
        partidas.delete(jid);

        await sock.sendMessage(jid, {
            text: `🎀 *QUIZ FINALIZADO!*

Você acertou *${partida.acertos}/5* perguntas!

${partida.acertos === 5
    ? '🏆 Perfeito! Você acertou todas!'
    : partida.acertos >= 3
        ? '✨ Muito bem! Ótimo resultado!'
        : '🌸 Continue praticando!'}

Obrigada por jogar com a Milady!`
        });

        return true;
    }

    await sock.sendMessage(jid, {
        text: `${alternativa === correta
            ? '🎉 Resposta correta!'
            : `🌸 Resposta incorreta! A correta era ${correta}.`}

${montarPergunta(partida)}`
    });

    return true;
}

