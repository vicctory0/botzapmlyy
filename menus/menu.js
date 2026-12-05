export function menuPrincipal(nome, usuario, cargo) {
    return `
╔═ ❄️ ═══ ❄️ MILADY ❄️ ═══ ❄️ ═╗
║
║ ❄️ Nome: MILADY
║ 👤 Usuário: ${usuario}
║ ⌨️ Prefixo: [ ! ]
║ 🕒 Hora: ${new Date().toLocaleTimeString('pt-BR', {
        timeZone: 'America/Sao_Paulo'
    })}
║ 👑 Cargo: ${cargo}
║
╚══════════════════════════╝

       ❄️ MENU PRINCIPAL ❄️

║ 👑 !dono
║ 📖 !menudono
║ 🛡️ !menuadm
║ 🎭 !brincadeiras
║ 🎮 !menupi
║ 📡 !ping
║ ℹ️ !info
║ ⭐ !menuvip

╚═ ❄️ ═══ MILADY ❄️ ═══ ❄️ ═╝
`;
}

