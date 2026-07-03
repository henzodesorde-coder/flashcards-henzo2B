// Variáveis para guardar os pontos do placar
let acertos = 0;
let erros = 0;
let cardSelecionado = null;

// Função para virar os cards individualmente
function virarCard(elementoCard) {
    elementoCard.classList.toggle('virado');
    
    // Remove o destaque visual de qualquer card selecionado anteriormente
    document.querySelectorAll('.flashcard').forEach(card => {
        card.classList.remove('focado-para-voto');
    });

    // Define este card como o "alvo" dos botões de acerto/erro
    cardSelecionado = elementoCard;
    cardSelecionado.classList.add('focado-para-voto');
}

// Função para computar as respostas dos botões inferiores
function marcarResposta(tipo) {
    if (!cardSelecionado) {
        alert("Primeiro, clique em um card para selecioná-lo!");
        return;
    }

    if (tipo === 'certo') {
        acertos += 10; // Ganha 10 de XP
        document.getElementById('xp-pontos').innerText = acertos;
        
        // Efeito visual rápido de acerto (pisca verde)
        cardSelecionado.style.transform = "scale(1.05)";
        setTimeout(() => cardSelecionado.style.transform = "scale(1)", 200);
        
    } else if (tipo === 'errado') {
        erros += 1; // Aumenta contador de erros
        document.getElementById('fome-pontos').innerText = erros;

        // Efeito visual rápido de tremer (Dano do Minecraft)
        cardSelecionado.style.transform = "translateX(10px)";
        setTimeout(() => cardSelecionado.style.transform = "translateX(-10px)", 100);
        setTimeout(() => cardSelecionado.style.transform = "translateX(0)", 200);
    }

    // Retira o foco do card processado para indicar que a pontuação dele foi computada
    cardSelecionado.classList.remove('focado-para-voto');
    cardSelecionado = null;
}