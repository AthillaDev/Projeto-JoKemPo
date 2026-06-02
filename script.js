// Um array é uma lista ordenada de valores
const opcoes = ['pedra', 'papel', 'tesoura'];

// Emojis correspondentes a cada opção
const emojis = {
    pedra: '✊',
    papel: '✋',
    tesoura: '✌️'
};

// Isso é um OBJETO (dicionário) com regras de vencedor
const vence = {
    pedra:   'tesoura',
    papel:   'pedra',
    tesoura: 'papel'
};

// Pontuação dos jogadores
let pontosJogador = 0;
let pontosPC = 0;

// ✨ Função para tocar sons no estilo Vibrante/Energético (Videogame Moderno)
function tocarSom(tipo) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const gainNode = audioContext.createGain();
    gainNode.connect(audioContext.destination);
    
    if (tipo === 'ganhou') {
        // 🎉 SOM DE VITÓRIA: Ascensão rápida em dois tons (satisfatório!)
        // Tom 1: Meio-agudo
        const osc1 = audioContext.createOscillator();
        osc1.type = 'square';
        osc1.frequency.value = 550;
        osc1.connect(gainNode);
        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
        osc1.start(audioContext.currentTime);
        osc1.stop(audioContext.currentTime + 0.2);
        
        // Tom 2: Agudo (toca junto e soa mais agudo)
        const osc2 = audioContext.createOscillator();
        osc2.type = 'square';
        osc2.frequency.value = 800;
        osc2.connect(gainNode);
        osc2.start(audioContext.currentTime + 0.1); // Começa 0.1s depois
        osc2.stop(audioContext.currentTime + 0.3);
        
    } else if (tipo === 'perdeu') {
        // 😢 SOM DE DERROTA: Vibração dissonante (som áspero tipo "fail")
        const oscillator = audioContext.createOscillator();
        oscillator.type = 'triangle'; // Som mais áspero que square
        oscillator.frequency.value = 400;
        oscillator.connect(gainNode);
        
        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
        
        // Faz a frequência descer criando um efeito vibratório
        oscillator.frequency.setTargetAtTime(300, audioContext.currentTime, 0.05);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.35);
        
    } else if (tipo === 'empate') {
        // 🤝 SOM DE EMPATE: "Whoosh" agudo (som fluido e moderno)
        const oscillator = audioContext.createOscillator();
        oscillator.type = 'sine'; // Som sinusoidal = fluido
        oscillator.frequency.value = 600; // Começa agudo
        oscillator.connect(gainNode);
        
        gainNode.gain.setValueAtTime(0.12, audioContext.currentTime);
        
        // Desce a frequência criando efeito "whoosh"
        oscillator.frequency.setTargetAtTime(200, audioContext.currentTime, 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }
}

// Função para resetar os pontos
function resetarPontos() {
    pontosJogador = 0;
    pontosPC = 0;
    document.querySelector('.your-score span').textContent = pontosJogador;
    document.querySelector('.machine-score span').textContent = pontosPC;
    document.querySelector('.result').textContent = 'Jogo resetado! Boa sorte! 🍀';
    document.querySelector('.result').className = 'result';
    document.getElementById('pc-emoji').textContent = '❓';
}

// Essa função é chamada quando o jogador clica em Pedra, Papel ou Tesoura
function jogar(escolhaJogador) {

    // 1. Computador sorteia
    const escolhaPC = opcoes[Math.floor(Math.random() * opcoes.length)];

    // 2. Descobre o vencedor
    let resultado;
    if (escolhaJogador === escolhaPC) {
        resultado = 'empate';
    } else if (vence[escolhaJogador] === escolhaPC) {
        resultado = 'jogador';
    } else {
        resultado = 'pc';
    }

    // 3. Atualiza o placar
    if (resultado === 'jogador') pontosJogador++;
    if (resultado === 'pc')      pontosPC++;

    // 4. Mostra na tela
    const mensagens = {
        empate:  'Empate! 🤝',
        jogador: 'Você ganhou! 🎉',
        pc:      'Computador ganhou! 🤖'
    };
    
    // Atualiza mensagem e aplica cor correspondente
    const resultElement = document.querySelector('.result');
    resultElement.textContent = mensagens[resultado];
    resultElement.className = 'result'; // Remove classes anteriores
    
    if (resultado === 'jogador') {
        resultElement.classList.add('ganhou');
        tocarSom('ganhou');
    } else if (resultado === 'pc') {
        resultElement.classList.add('perdeu');
        tocarSom('perdeu');
    } else {
        resultElement.classList.add('empatou');
        tocarSom('empate');
    }
    
    // Mostra a escolha do PC com emoji
    document.getElementById('pc-emoji').textContent = emojis[escolhaPC];
    
    // Atualiza pontuação
    document.querySelector('.your-score span').textContent = pontosJogador;
    document.querySelector('.machine-score span').textContent = pontosPC;
}

// Conectar os botões com a função jogar
document.getElementById('rock').addEventListener('click', () => jogar('pedra')); // Quando clica no botão de PEDRA // Chama a função com 'pedra'
document.getElementById('paper').addEventListener('click', () => jogar('papel')); // Quando clica no botão de PAPEL // Chama a função com 'papel'
document.getElementById('scissors').addEventListener('click', () => jogar('tesoura')); // Quando clica no botão de TESOURA // Chama a função com 'tesoura'

// Conectar o botão de reset
document.getElementById('reset').addEventListener('click', resetarPontos);

// ✨ ACESSIBILIDADE: Suporte a navegação por teclado
document.addEventListener('keydown', (evento) => {
    // 1 = Pedra, 2 = Papel, 3 = Tesoura, 0 = Reset
    if (evento.key === '1') {
        jogar('pedra');
        document.getElementById('rock').focus(); // Visual feedback
    } else if (evento.key === '2') {
        jogar('papel');
        document.getElementById('paper').focus();
    } else if (evento.key === '3') {
        jogar('tesoura');
        document.getElementById('scissors').focus();
    } else if (evento.key === '0') {
        // 0 = Reset
        resetarPontos();
        document.getElementById('reset').focus();
    }
});