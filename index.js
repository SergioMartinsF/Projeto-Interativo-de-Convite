document.addEventListener('DOMContentLoaded', () => {
  // Captura dos elementos do DOM
  const btnNao = document.getElementById('btn-nao');
  const btnSim = document.getElementById('btn-sim');
  const areaBotoes = document.getElementById('area-botoes');
  const mensagemSucesso = document.getElementById('mensagem-sucesso');

  if (!btnNao || !btnSim || !areaBotoes || !mensagemSucesso) return;

  /**
   * Calcula limites seguros da tela e move o botão "Não"
   */
  function esquivarBotao() {
    // Define posição fixa para que ele navegue livremente pela viewport
    btnNao.style.position = 'fixed';

    const padding = 20; // Margem de segurança das bordas
    const larguraBotao = btnNao.offsetWidth;
    const alturaBotao = btnNao.offsetHeight;

    // Dimensões da janela visível
    const larguraMax = window.innerWidth - larguraBotao - padding;
    const alturaMax = window.innerHeight - alturaBotao - padding;

    // Gera coordenadas aleatórias dentro dos limites
    const novoX = Math.max(padding, Math.floor(Math.random() * larguraMax));
    const novoY = Math.max(padding, Math.floor(Math.random() * alturaMax));

    btnNao.style.left = `${novoX}px`;
    btnNao.style.top = `${novoY}px`;
  }

  // Evento no desktop (Passar o mouse)
  btnNao.addEventListener('mouseenter', esquivarBotao);

  // Evento para dispositivos móveis/Touch (Tocar na tela)
  btnNao.addEventListener('touchstart', (event) => {
    event.preventDefault(); // Impede o disparo de um "click" após o toque
    esquivarBotao();
  });

  // Evento ao clicar no botão "Sim"
  btnSim.addEventListener('click', () => {
    // Esconde os botões e exibe o bloco de sucesso
    areaBotoes.classList.add('hidden');
    mensagemSucesso.classList.remove('hidden');
    
    // Se o botão NÃO estivesse solto na tela, esconde ele também
    btnNao.style.display = 'none';
  });
});