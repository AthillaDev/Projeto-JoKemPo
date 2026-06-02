# 🎮 JoKemPo - Jogo Interativo de Pedra, Papel e Tesoura

Um jogo interativo e moderno do clássico **Pedra, Papel e Tesoura** contra o computador, desenvolvido com **HTML5**, **CSS3** e **JavaScript puro**.

## 🌟 Features Principais

✅ **Interface Moderna** - Design com gradientes e efeitos glass-effect
✅ **Animações Suaves** - Transições elegantes e feedback visual
✅ **Sons Personalizados** - Feedback sonoro diferenciado para cada resultado
✅ **Placar em Tempo Real** - Acompanhe sua pontuação vs computador
✅ **Efeitos Visuais**
   - Botões com glow effect ao passar o mouse
   - Escala ao clicar (press feedback)
   - Animação de entrada suave nos resultados
   - Pulse animation para vitórias
   - Shake animation para derrotas

✅ **Acessibilidade** - WCAG 2.1 compliant
   - ARIA labels em todos os botões
   - Navegação completa por teclado
   - Focus indicators visíveis
   - Roles semânticos HTML
   - Suporte a leitores de tela

## 🎮 Como Jogar

### Pelo Mouse/Touchscreen
1. Clique em um dos 3 botões (Pedra, Papel ou Tesoura)
2. Veja o resultado aparecer na tela
3. Acompanhe sua pontuação no placar
4. Clique em "Resetar Pontos" para recomeçar

### Pelo Teclado (Accessibility)
- **Tecla 1** → Jogar Pedra
- **Tecla 2** → Jogar Papel
- **Tecla 3** → Jogar Tesoura
- **Tecla 0** → Resetar Pontos
- **Tab** → Navegar entre botões
- **Enter** → Ativar botão focado

## 🎨 Paleta de Cores

### Botões (Gradientes Neon)
- 🔵 **Pedra**: Ciano → Azul (`#00D9FF` → `#0099FF`)
- 🔴 **Papel**: Rosa → Rosa claro (`#FF006E` → `#FF69B4`)
- 🟡 **Tesoura**: Amarelo → Laranja (`#FFBE0B` → `#FFA500`)

### Background
- Gradiente radial com Ciano e Roxo
- Fundo principal: `#0f172a` (azul escuro)

### Resultados
- ✅ **Vitória**: Verde com animação pulse
- ❌ **Derrota**: Rosa com animação shake
- 🤝 **Empate**: Laranja

## 📱 Responsividade

O jogo se adapta perfeitamente para:
- 🖥️ Desktop (1920px+)
- 💻 Tablet (768px - 1024px)
- 📱 Mobile (até 600px)

Media queries automáticas ajustam:
- Tamanho dos botões
- Espaçamento
- Tipografia

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|-----------|-----|
| **HTML5** | Estrutura semântica |
| **CSS3** | Gradientes, animações, media queries |
| **JavaScript ES6+** | Lógica do jogo |
| **Web Audio API** | Efeitos sonoros |

## 📂 Estrutura do Projeto

```
Projeto JoKemPo/
├── index.html          # Estrutura HTML com ARIA labels
├── style.css           # Estilos com animações e responsividade
├── script.js           # Lógica do jogo + suporte a teclado
└── README.md          # Este arquivo
```

## 🎯 Regras do Jogo

- ✊ **Pedra** vence Tesoura
- ✋ **Papel** vence Pedra
- ✌️ **Tesoura** vence Papel

## ✨ Detalhes de Implementação

### ARIA Labels (Acessibilidade)
```html
<button id="rock" aria-label="Jogar Pedra">✊</button>
```

### Navegação por Teclado
```javascript
if (evento.key === '1') jogar('pedra');
if (evento.key === '2') jogar('papel');
if (evento.key === '3') jogar('tesoura');
if (evento.key === '0') resetarPontos();
```

### Animações CSS
```css
@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}
```

## 🚀 Como Usar

1. **Abra no navegador**
   ```
   Abra o arquivo index.html em qualquer navegador moderno
   ```

2. **Jogue!**
   - Use mouse ou teclado (teclas 1, 2, 3)
   - Divirta-se competindo com o computador

3. **Customize**
   - Altere cores em `style.css`
   - Modifique sons em `script.js`

## ♿ Acessibilidade (WCAG 2.1)

✅ **Perceivable**
- Contraste de cores adequado
- Textos alternativos (ARIA labels)
- Não depende só de cores

✅ **Operable**
- Teclado totalmente funcional
- Focus indicators visíveis (outline amarelo)
- Sem traps de teclado

✅ **Understandable**
- Mensagens claras e simples
- Roles semânticas HTML
- Feedback imediato

✅ **Robust**
- HTML5 semântico
- Compatível com leitores de tela
- Suporte a navegadores modernos

## 🎓 Aprendizados

Este projeto demonstra:
- 🎯 DOM manipulation com eventos
- 🎨 CSS3 (gradientes, animações, transforms)
- 🎵 Web Audio API
- ♿ Boas práticas de acessibilidade
- 📱 Design responsivo
- 🎮 Lógica de jogo simples

## 📝 Notas

- Sons funcionam com `AudioContext` (alguns navegadores antigos podem não suportar)
- Jogo funciona offline (sem dependências externas)
- Código totalmente comentado para fins educacionais

## 👨‍💻 Desenvolvido com ❤️ para DevClub

---

**Pronto para jogar? Abra o arquivo e divirta-se!** 🎮✨
# Projeto-JoKemPo
