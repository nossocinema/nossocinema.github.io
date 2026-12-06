
(function () {
  "use strict";

  function iniciarInterface() {

    const cinema = document.getElementById("cinema");
    const sala = document.getElementById("salaPrivada");
    const player = document.getElementById("player");
    const mensagens = document.getElementById("mensagensCinema");

    if (!cinema || !sala || !player || !mensagens) {
      return;
    }

    if (document.getElementById("interfaceCinema")) {
      return;
    }

    const estilo = document.createElement("style");

    estilo.id = "interfaceCinema";

    estilo.textContent = `

      body.cinemaAberto {
        margin: 0;
        padding: 0;
        overflow: hidden;
        overscroll-behavior: none;
      }

      body.cinemaAberto > h1,
      body.cinemaAberto > .subtitulo {
        display: none;
      }

      body.cinemaAberto #cinema {
        position: fixed;
        top: var(--cinema-top, 0px);
        left: 0;
        right: 0;
        height: var(--cinema-altura, 100dvh);
        display: flex !important;
        flex-direction: column;
        overflow: hidden;
        padding-top: env(safe-area-inset-top, 0px);
        padding-bottom: env(safe-area-inset-bottom, 0px);
        background: #141011;
      }

      #cinema[hidden] {
        display: none !important;
      }

      #cabecalhoCinema {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 15px;
        flex-shrink: 0;
        border-bottom: 1px solid #392d30;
      }

      .marcaCinema {
        font-size: 14px;
        letter-spacing: 2px;
      }

      #menuCinema {
        border: none;
        background: transparent;
        margin: 0;
        padding: 6px 10px;
        font-size: 22px;
      }

      #opcoesCinema {
        display: none;
        position: absolute;
        right: 12px;
        top: 52px;
        z-index: 50;
        width: 220px;
        padding: 10px;
        background: #21191e;
        border: 1px solid #655047;
        border-radius: 12px;
        box-shadow: 0 8px 30px #0008;
      }

      #opcoesCinema.aberto {
        display: block;
      }

      #opcoesCinema button {
        width: 100%;
        margin: 4px 0;
        padding: 12px;
        font-size: 13px;
      }

      #boasVindas {
        font-size: 13px;
        margin: 8px 0 12px;
      }

      #areaFilmeCinema {
        flex-shrink: 0;
        background: #000;
        position: relative;
        width: 100%;
        height: min(56.25vw, 34vh, 360px);
        overflow: hidden;
      }

      #areaFilmeCinema #player {
        width: 100%;
        height: 100%;
        max-width: none;
        margin: 0;
        border-radius: 0;
        object-fit: contain;
        background: #000;
      }

      #filmeVazioCinema {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: #0c090b;
        color: #bca17c;
      }

      #filmeVazioCinema span {
        font-size: 35px;
      }

      #filmeVazioCinema p {
        font-size: 12px;
        color: #bca9a9;
        margin: 10px;
      }

      #escolherFilmeCinema {
        padding: 9px 15px;
        font-size: 12px;
        margin: 5px;
      }

      #informacoesCinema {
        flex-shrink: 0;
        padding: 6px 12px;
        border-bottom: 1px solid #392d30;
      }

      #tituloFilme {
        margin: 3px 0;
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      #status,
      #sessaoStatus {
        margin: 3px 0;
        font-size: 10px;
        line-height: 1.4;
        color: #bca9a9;
        overflow-wrap: anywhere;
      }

      #reconectar {
        font-size: 11px;
        padding: 6px 10px;
        margin: 4px;
      }

      #cinema #salaPrivada {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        width: 100%;
        max-width: none;
        margin: 0;
        padding: 0;
        border: none;
        border-radius: 0;
        background: transparent;
        overflow: hidden;
      }

      #salaPrivada > h2 {
        display: none;
      }

      #salaPrivada .presencaCinema {
        flex-shrink: 0;
        gap: 20px;
        margin: 8px 0 3px;
      }

      #salaPrivada .pessoaCinema {
        font-size: 11px;
      }

      #estadoSala,
      #avisoSync {
        flex-shrink: 0;
        font-size: 10px;
        margin: 2px 12px;
        line-height: 1.4;
      }

      #avisoSync:empty {
        display: none;
      }

      #reentrarSala,
      #acompanharFilme {
        flex-shrink: 0;
        align-self: center;
        font-size: 11px;
        padding: 6px 10px;
        margin: 4px;
      }

      #cinema #chatCinema {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        margin: 6px 0 0;
        padding: 0;
        border-top: 1px solid #392d30;
        overflow: hidden;
      }

      #chatCinema > h2 {
        flex-shrink: 0;
        text-align: left;
        font-size: 13px;
        letter-spacing: 1px;
        margin: 10px 15px;
        color: #bca17c;
      }

      #cinema #mensagensCinema {
        flex: 1;
        min-height: 0;
        height: auto;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        background: transparent;
        border-radius: 0;
        padding: 12px 14px;
        scrollbar-width: thin;
      }

      #mensagensCinema .mensagemCinema {
        display: flex;
        align-items: flex-end;
        gap: 8px;
        margin: 0 0 15px;
        white-space: normal;
      }

      #mensagensCinema .mensagemCinema.propria {
        flex-direction: row-reverse;
      }

      .avatarCinema {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 33px;
        height: 33px;
        border-radius: 50%;
        background: #392b33;
        border: 1px solid #806c58;
        color: #e6d4b5;
        font-size: 13px;
        overflow: hidden;
      }

      .propria .avatarCinema {
        background: #594039;
      }

      .conteudoMensagemCinema {
        min-width: 0;
        max-width: 78%;
        text-align: left;
      }

      .cabecalhoMensagemCinema {
        display: flex;
        align-items: center;
        gap: 7px;
        margin-bottom: 4px;
        font-size: 10px;
        color: #bca17c;
      }

      .propria .cabecalhoMensagemCinema {
        justify-content: flex-end;
      }

      .horaMensagemCinema {
        color: #a18f90;
        font-size: 9px;
      }

      .balaoMensagemCinema {
        display: block;
        padding: 9px 12px;
        border-radius: 12px 12px 12px 3px;
        background: #292126;
        color: #e6d4b5;
        font-size: 14px;
        line-height: 1.5;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      .propria .balaoMensagemCinema {
        background: #493630;
        border-radius: 12px 12px 3px 12px;
      }

      #cinema #formChatCinema {
        display: flex;
        align-items: center;
        flex-shrink: 0;
        gap: 8px;
        padding: 10px 12px;
        margin: 0;
        background: #1c1619;
        border-top: 1px solid #392d30;
      }

      #formChatCinema #textoChatCinema {
        min-width: 0;
        flex: 1;
        padding: 11px 15px;
        font-size: 16px;
        border-radius: 25px;
        border: 1px solid #493a36;
        background: #292126;
      }

      #formChatCinema #enviarChatCinema {
        flex-shrink: 0;
        width: 42px;
        height: 42px;
        border: none;
        border-radius: 50%;
        background: #bca17c;
        color: #141011;
        padding: 0;
        margin: 0;
        font-size: 21px;
      }

      #cinema > .rodape {
        display: none;
      }

      body.tecladoCinema #areaFilmeCinema {
        height: min(45vw, 25vh, 180px);
      }

      body.tecladoCinema #informacoesCinema,
      body.tecladoCinema #chatCinema > h2 {
        display: none;
      }

    `;

    document.head.appendChild(estilo);

    const cabecalho = document.createElement("header");

    cabecalho.id = "cabecalhoCinema";

    cabecalho.innerHTML = `
      <span class="marcaCinema">
        ☾ NOSSO CINEMA
      </span>

      <button
        id="menuCinema"
        type="button"
        aria-label="Menu"
        aria-expanded="false">
        ⋯
      </button>
    `;

    const opcoes = document.createElement("div");

    opcoes.id = "opcoesCinema";

    opcoes.append(
      document.getElementById("boasVindas"),
      document.getElementById("selecionar"),
      document.getElementById("sair")
    );

    const areaFilme = document.createElement("div");

    areaFilme.id = "areaFilmeCinema";

    const filmeVazio = document.createElement("div");

    filmeVazio.id = "filmeVazioCinema";

    filmeVazio.innerHTML = `
      <span>☾</span>

      <p>O mundo lá fora pode esperar.</p>

      <button
        id="escolherFilmeCinema"
        type="button">
        Selecionar filme
      </button>
    `;

    areaFilme.append(player, filmeVazio);

    const informacoes = document.createElement("div");

    informacoes.id = "informacoesCinema";

    informacoes.append(
      document.getElementById("tituloFilme"),
      document.getElementById("status"),
      document.getElementById("sessaoStatus"),
      document.getElementById("reconectar")
    );

    cinema.querySelectorAll(":scope > br")
      .forEach(elemento => elemento.remove());

    cinema.prepend(
      cabecalho,
      opcoes,
      areaFilme,
      informacoes
    );

    const menu = document.getElementById("menuCinema");

    function fecharMenu() {

      opcoes.classList.remove("aberto");

      menu.setAttribute(
        "aria-expanded",
        "false"
      );
    }

    menu.addEventListener("click", function () {

      const aberto =
        opcoes.classList.toggle("aberto");

      menu.setAttribute(
        "aria-expanded",
        String(aberto)
      );
    });

    document.addEventListener("click", function (evento) {

      if (
        !opcoes.contains(evento.target) &&
        !menu.contains(evento.target)
      ) {
        fecharMenu();
      }
    });

    opcoes.addEventListener("click", function (evento) {

      if (evento.target.closest("button")) {
        fecharMenu();
      }
    });

    const escolher =
      document.getElementById("escolherFilmeCinema");

    const selecionar =
      document.getElementById("selecionar");

    escolher.addEventListener("click", function () {

      if (!selecionar.disabled) {
        selecionar.click();
      }
    });

    function atualizarFilme() {

      filmeVazio.style.display =
        player.getAttribute("src") &&
        player.style.display !== "none"
          ? "none"
          : "flex";

      escolher.disabled = selecionar.disabled;
    }

    const observadorFilme =
      new MutationObserver(atualizarFilme);

    observadorFilme.observe(player, {
      attributes: true,
      attributeFilter: ["src", "style"]
    });

    observadorFilme.observe(selecionar, {
      attributes: true,
      attributeFilter: ["disabled"]
    });

    function normalizar(nome) {

      return String(nome || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
    }

    function decorarMensagem(linha) {

      if (
        !linha.classList.contains("mensagemCinema") ||
        linha.dataset.decorada
      ) {
        return;
      }

      const autor =
        linha.querySelector(".autorCinema");

      if (!autor) return;

      const nome =
        autor.textContent
          .replace(/:\s*$/, "")
          .trim();

      const texto =
        autor.nextElementSibling?.textContent || "";

      const minhaMensagem =
        normalizar(nome) === normalizar(nomeUsuario);

      linha.dataset.decorada = "sim";

      linha.classList.toggle(
        "propria",
        minhaMensagem
      );

      const avatar = document.createElement("div");

      avatar.className = "avatarCinema";

      avatar.textContent =
        nome.charAt(0).toUpperCase() || "♡";

      const conteudo = document.createElement("div");

      conteudo.className =
        "conteudoMensagemCinema";

      const cabecalhoMensagem =
        document.createElement("div");

      cabecalhoMensagem.className =
        "cabecalhoMensagemCinema";

      const nomeElemento =
        document.createElement("strong");

      nomeElemento.textContent = nome;

      const hora = document.createElement("span");

      hora.className = "horaMensagemCinema";

      hora.textContent =
        new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit"
        });

      const balao = document.createElement("div");

      balao.className = "balaoMensagemCinema";

      balao.textContent = texto;

      cabecalhoMensagem.append(
        nomeElemento,
        hora
      );

      conteudo.append(
        cabecalhoMensagem,
        balao
      );

      linha.replaceChildren(
        avatar,
        conteudo
      );
    }

    const observadorChat =
      new MutationObserver(function (alteracoes) {

        for (const alteracao of alteracoes) {

          for (const elemento of alteracao.addedNodes) {

            if (elemento.nodeType === 1) {
              decorarMensagem(elemento);
            }
          }
        }

        mensagens.scrollTop =
          mensagens.scrollHeight;
      });

    observadorChat.observe(mensagens, {
      childList: true
    });

    Array.from(mensagens.children)
      .forEach(decorarMensagem);

    const enviar =
      document.getElementById("enviarChatCinema");

    enviar.textContent = "➤";

    enviar.setAttribute(
      "aria-label",
      "Enviar mensagem"
    );

    document.getElementById("textoChatCinema")
      .placeholder = "Escreva uma mensagem...";

    function ajustarTela() {

      const viewport = window.visualViewport;

      const altura = viewport
        ? viewport.height
        : window.innerHeight;

      document.documentElement.style.setProperty(
        "--cinema-altura",
        altura + "px"
      );

      document.documentElement.style.setProperty(
        "--cinema-top",
        (viewport?.offsetTop || 0) + "px"
      );

      document.body.classList.toggle(
        "tecladoCinema",
        Boolean(
          document.body.classList.contains("cinemaAberto") &&
          document.activeElement?.id === "textoChatCinema" &&
          window.innerHeight - altura > 100
        )
      );
    }

    function atualizarInterface() {

      const aberto =
        cinema.style.display !== "none" &&
        Boolean(acesso);

      document.body.classList.toggle(
        "cinemaAberto",
        aberto
      );

      if (!aberto) {
        fecharMenu();
      }

      atualizarFilme();
      ajustarTela();
    }

    const observadorCinema =
      new MutationObserver(atualizarInterface);

    observadorCinema.observe(cinema, {
      attributes: true,
      attributeFilter: ["style"]
    });

    window.addEventListener(
      "resize",
      ajustarTela
    );

    if (window.visualViewport) {

      window.visualViewport.addEventListener(
        "resize",
        ajustarTela
      );

      window.visualViewport.addEventListener(
        "scroll",
        ajustarTela
      );
    }

    document.addEventListener(
      "focusin",
      ajustarTela
    );

    document.addEventListener(
      "focusout",
      ajustarTela
    );

    atualizarInterface();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      iniciarInterface,
      { once: true }
    );

  } else {

    iniciarInterface();
  }

})();
