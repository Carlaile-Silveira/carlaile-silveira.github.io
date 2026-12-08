// # Executa o código assim que o documento HTML termina de carregar
document.addEventListener("DOMContentLoaded", () => {
  // # 1. Atualiza o texto do rodapé com o ano atual automaticamente
  const rodapeElemento = document.getElementById("texto-rodape");
  if (rodapeElemento) {
    const anoAtual = new Date().getFullYear();
    rodapeElemento.textContent = `© ${anoAtual} Carlaile Silveira Vieira Pinto • Portfólio Back-end`;
  }

  // # 2. Configura o botão de copiar e-mail com feedback visual temporário
  const btnCopiar = document.getElementById("btn-copiar-email");
  const emailTexto = "carlaile.mcs@outlook.com";

  if (btnCopiar) {
    let timerFeedback = null;

    const feedbackCopiado = () => {
      btnCopiar.textContent = "E-mail copiado!";
      clearTimeout(timerFeedback);
      timerFeedback = setTimeout(() => {
        btnCopiar.textContent = "Copiar e-mail";
      }, 2000);
    };

    btnCopiar.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailTexto);
          feedbackCopiado();
          return;
        }
        throw new Error("Clipboard API indisponível neste contexto.");
      } catch (erro) {
        // # Fallback para ambientes locais (ex.: abertura direta via file://)
        try {
          const inputTemp = document.createElement("input");
          inputTemp.value = emailTexto;
          inputTemp.setAttribute("readonly", "");
          inputTemp.style.position = "absolute";
          inputTemp.style.left = "-9999px";
          document.body.appendChild(inputTemp);
          inputTemp.select();
          const copiou = document.execCommand("copy");
          document.body.removeChild(inputTemp);

          if (copiou) {
            feedbackCopiado();
            return;
          }
        } catch (erroFallback) {
          console.error("Fallback de cópia também falhou:", erroFallback);
        }

        console.error("Não foi possível copiar o e-mail:", erro);
        btnCopiar.textContent = "Erro ao copiar";
        clearTimeout(timerFeedback);
        timerFeedback = setTimeout(() => {
          btnCopiar.textContent = "Copiar e-mail";
        }, 2000);
      }
    });
  }

  // # 3. Registra no console qual página do portfólio foi carregada
  console.log(`Portfólio carregado: ${document.title}`);
});