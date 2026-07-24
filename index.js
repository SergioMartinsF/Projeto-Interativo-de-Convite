// ==========================================================================
// 1. EVENTO DE INICIALIZAÇÃO
// ==========================================================================

// O evento 'DOMContentLoaded' garante que o JavaScript só vai rodar DEPOIS 
// que todo o HTML da página tiver sido totalmente carregado pelo navegador.
document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 2. CAPTURA DOS ELEMENTOS DO HTML (DOM)
  // ==========================================================================

  // Usamos document.getElementById() para buscar e guardar os elementos do HTML em variáveis.
  // Isso nos permite manipular esses elementos mais tarde.
  const btnNao = document.getElementById('btn-nao');
  const btnSim = document.getElementById('btn-sim');
  const areaBotoes = document.getElementById('area-botoes');
  const mensagemSucesso = document.getElementById('mensagem-sucesso');

  // Trava de segurança: Se por algum motivo algum desses elementos não existir no HTML,
  // o código para aqui (return) e evita erros no console do navegador.
  if (!btnNao || !btnSim || !areaBotoes || !mensagemSucesso) return;


  // ==========================================================================
  // 3. FUNÇÃO QUE FAZ O BOTÃO "NÃO" FUGIR
  // ==========================================================================

  function esquivarBotao() {
    // Muda a propriedade 'position' do botão para 'fixed' no CSS.
    // Isso solta o botão do fluxo normal da página e permite posicioná-lo 
    // em qualquer lugar da tela usando coordenadas de X (left) e Y (top).
    btnNao.style.position = 'fixed';

    // Margem de segurança em pixels para o botão não colar totalmente nas bordas da tela
    const padding = 20;

    // Pega a largura e altura exatas do botão "Não" (em pixels)
    const larguraBotao = btnNao.offsetWidth;
    const alturaBotao = btnNao.offsetHeight;

    // Calcula o espaço máximo livre na janela do navegador onde o botão pode ir,
    // descontando o tamanho do próprio botão e a margem de segurança.
    // window.innerWidth = largura total da tela visível
    // window.innerHeight = altura total da tela visível
    const larguraMax = window.innerWidth - larguraBotao - padding;
    const alturaMax = window.innerHeight - alturaBotao - padding;

    // Math.random() gera um número decimal aleatório entre 0 e 1.
    // Multiplicamos pelo limite máximo e usamos Math.floor() para arredondar para número inteiro.
    // Math.max() garante que o valor sorteado nunca seja menor que o nosso padding de segurança.
    const novoX = Math.max(padding, Math.floor(Math.random() * larguraMax));
    const novoY = Math.max(padding, Math.floor(Math.random() * alturaMax));

    // Aplica as novas posições em pixels no CSS do botão "Não"
    btnNao.style.left = `${novoX}px`;
    btnNao.style.top = `${novoY}px`;
  }


  // ==========================================================================
  // 4. ESCUTADORES DE EVENTOS (EVENT LISTENERS)
  // ==========================================================================

  // EVENTO 1: Para Computadores (Mouse)
  // 'mouseenter' dispara a função esquivarBotao no exato momento em que o ponteiro
  // do mouse encosta ou passa por cima da área do botão "Não".
  btnNao.addEventListener('mouseenter', esquivarBotao);


  // EVENTO 2: Para Celulares e Tablets (Touch)
  // 'touchstart' dispara quando o usuário encosta o dedo na tela em cima do botão "Não".
  btnNao.addEventListener('touchstart', (event) => {
    // event.preventDefault() cancela a ação padrão do toque (que seria tentar clicar).
    // Isso impede que o botão registre o clique antes de conseguir fugir no celular!
    event.preventDefault();
    
    // Executa a fuga do botão
    esquivarBotao();
  });


  // EVENTO 3: Clique no Botão "SIM"
  // Quando ela finalmente clica no botão "Sim", executamos essa função:
  btnSim.addEventListener('click', () => {
    // 1. Adiciona a classe '.hidden' (display: none) no container dos botões para esconde-los
    areaBotoes.classList.add('hidden');

    // 2. Remove a classe '.hidden' da mensagem de sucesso para fazê-la aparecer na tela
    mensagemSucesso.classList.remove('hidden');
    
    // 3. Caso o botão "Não" já estivesse posicionado como 'fixed' solto na tela,
    // garantimos que ele também fique totalmente invisível.
    btnNao.style.display = 'none';
  });

});