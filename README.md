# ⛏️ MineCards Trivia

O **MineCards Trivia** é um jogo interativo de flashcards baseado no universo de Minecraft. O objetivo é testar os conhecimentos do usuário sobre o jogo enquanto ele acumula pontos de XP (Acertos) ou lida com penalidades (Erros), tudo isso envelopado em uma interface visual nostálgica que simula a HUD e os elementos gráficos clássicos do Minecraft.

---

## 🎮 Como Jogar

1. **Escolha um Card:** Clique em qualquer um dos blocos/cards na tela para virá-lo e revelar a resposta.
2. **Foco de Voto:** Ao clicar no card, ele receberá um destaque visual amarelo indicando que está selecionado.
3. **Controle o Placar:** * Se você acertou a pergunta, clique no botão **🟩 ACERTEI** no inventário inferior para ganhar **+10 de XP**.
   * Se você errou, clique no botão **💥 ERREI** para registrar o erro na barra de status.
4. **Próxima Pergunta:** O foco do card é limpo automaticamente após computar o ponto, permitindo que você escolha o próximo desafio!

---

## 🚀 Funcionalidades e Efeitos Visuais

* **Efeito 3D de Flip:** Os cards rotacionam de forma suave em 180 graus usando CSS 3D (`preserve-3d` e `backface-visibility`).
* **Texturas Temáticas:** O lado da pergunta simula uma textura de pedra (*Stone*), enquanto o lado da resposta simula tábuas de madeira (*Oak Planks*).
* **Feedback de Dano:** Errar uma pergunta faz o card tremer rapidamente na horizontal, simulando a animação de quando o jogador toma dano no Minecraft.
* **Feedback de Acerto:** Acertar faz o card aumentar levemente de tamanho de forma rápida, dando um feedback tátil positivo.
* **Grade de Pixel:** O plano de fundo possui um efeito sutil que lembra os pixels característicos do jogo original.

---

## 🛠️ Tecnologias Utilizadas

Este é um projeto estático construído puramente com tecnologias web nativas:

* **HTML5:** Estruturação dos cards, cabeçalho da HUD e botões de controle.
* **CSS3:** Animações personalizados de piscar (`@keyframes`), efeito de rotação 3D, estilização baseada na paleta de cores clássica do Minecraft e responsividade com `Grid Layout`.
* **JavaScript (Vanilla):** Manipulação da DOM para controle de estado do placar (XP e erros) e gatilhos de animação de feedback.

---

## 📂 Estrutura de Arquivos

```text
├── index.html      # Estrutura principal da página e conteúdo das perguntas
├── style.css       # Estilização completa e efeitos de animação com tema Minecraft
└── script.js       # Lógica do jogo (virar cards e computar pontuação)
