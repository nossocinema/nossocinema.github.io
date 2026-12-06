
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



/* NOSSO CINEMA — AJUSTES DA INTERFACE VERTICAL */

(function () {

  "use strict";

  function corrigirInterface() {

    const cinema = document.getElementById("cinema");
    const campo = document.getElementById("textoChatCinema");
    const mensagens = document.getElementById("mensagensCinema");
    const estado = document.getElementById("estadoSala");

    if (!cinema || !campo || !mensagens || !estado) {
      return;
    }

    if (document.getElementById("ajustesCinemaV2")) {
      return;
    }

    const estilo = document.createElement("style");

    estilo.id = "ajustesCinemaV2";

    estilo.textContent = `

      html:has(body.cinemaAberto) {
        overflow: hidden;
        overscroll-behavior: none;
      }

      body.cinemaAberto #cinema {
        top: var(--tela-topo, 0px) !important;
        height: var(--tela-altura, 100dvh) !important;
        max-height: var(--tela-altura, 100dvh);
        padding-top: 0;
        padding-bottom: 0;
      }

      #cabecalhoCinema {
        padding: 4px 14px;
        min-height: 40px;
      }

      .marcaCinema {
        font-size: 12px;
        letter-spacing: 2px;
      }

      #areaFilmeCinema {
        height: min(56.25vw, 32vh, 360px);
      }

      #informacoesCinema {
        padding: 4px 10px;
      }

      #tituloFilme {
        font-size: 11px;
        margin: 2px 0;
      }

      #status,
      #sessaoStatus {
        font-size: 10px;
        margin: 2px 0;
      }

      #salaPrivada .presencaCinema {
        margin: 6px 0 2px;
        gap: 16px;
      }

      #estadoSala {
        font-size: 11px;
        margin: 2px 0 5px;
      }

      #avisoSync {
        font-size: 10px;
        margin: 2px 10px;
      }

      #chatCinema > h2 {
        font-size: 12px;
        margin: 7px 14px;
      }

      #cinema #mensagensCinema {
        display: flex;
        flex-direction: column;
        min-height: 0;
        padding: 10px 12px;
      }

      #mensagensCinema::before {
        content: "";
        flex: 1 0 0px;
      }

      #mensagensCinema .mensagemCinema {
        flex-shrink: 0;
        margin-bottom: 10px;
      }

      #mensagensCinema .mensagemCinema:last-child {
        margin-bottom: 2px;
      }

      #cinema #formChatCinema {
        flex-shrink: 0;
        padding: 7px 10px;
        padding-bottom: max(
          7px,
          env(safe-area-inset-bottom)
        );
      }

      #formChatCinema #textoChatCinema {
        font-size: 16px;
        padding: 10px 13px;
      }

      #formChatCinema #enviarChatCinema {
        width: 40px;
        height: 40px;
      }

      /* MODO DE DIGITACAO */

      body.digitandoCinema #cabecalhoCinema {
        min-height: 32px;
        padding: 0 12px;
      }

      body.digitandoCinema #areaFilmeCinema {
        height: min(
          42vw,
          calc(var(--tela-altura) * 0.30),
          150px
        ) !important;
      }

      body.digitandoCinema #informacoesCinema,
      body.digitandoCinema #avisoSync,
      body.digitandoCinema #chatCinema > h2 {
        display: none !important;
      }

      body.digitandoCinema #estadoSala {
        font-size: 10px;
        margin: 2px 0;
      }

      body.digitandoCinema #chatCinema {
        margin-top: 3px;
      }

      body.digitandoCinema #formChatCinema {
        padding: 5px 8px;
      }

      body.digitandoCinema #mensagensCinema {
        padding: 6px 10px;
      }

      body.digitandoCinema #filmeVazioCinema span,
      body.digitandoCinema #filmeVazioCinema p {
        display: none;
      }

      body.digitandoCinema #reentrarSala,
      body.digitandoCinema #acompanharFilme {
        margin: 2px;
        padding: 4px 8px;
      }

    `;

    document.head.appendChild(estilo);

    /* TEXTOS DE PRESENCA */

    function atualizarPresencaTexto() {

      const texto = estado.textContent.trim();

      if (
        texto.includes("Esperando pelo outro coração")
      ) {

        estado.textContent =
          "Esperando pelo parceiro...";

      } else if (
        texto.includes("Estamos juntos")
      ) {

        estado.textContent =
          "Conectados";

      }
    }

    const observadorPresenca =
      new MutationObserver(atualizarPresencaTexto);

    observadorPresenca.observe(estado, {
      childList: true,
      characterData: true,
      subtree: true
    });

    atualizarPresencaTexto();

    /* AJUSTE DA TELA E DO TECLADO */

    let alturaNormal = window.visualViewport
      ? window.visualViewport.height
      : window.innerHeight;

    let quadro = null;

    function rolarMensagens() {

      mensagens.scrollTop =
        mensagens.scrollHeight;
    }

    function ajustarViewport() {

      const aberto =
        document.body.classList.contains(
          "cinemaAberto"
        );

      const viewport = window.visualViewport;

      const altura = viewport
        ? viewport.height
        : window.innerHeight;

      const topo = viewport
        ? viewport.offsetTop
        : 0;

      const focado =
        document.activeElement === campo;

      if (!focado) {

        alturaNormal = altura;

      }

      const digitando = aberto && (
        focado ||
        alturaNormal - altura > 120
      );

      document.documentElement.style.setProperty(
        "--tela-altura",
        Math.floor(altura) + "px"
      );

      document.documentElement.style.setProperty(
        "--tela-topo",
        Math.max(0, topo) + "px"
      );

      document.body.classList.toggle(
        "digitandoCinema",
        digitando
      );

      if (!aberto) return;

      if (quadro !== null) {

        cancelAnimationFrame(quadro);

      }

      quadro = requestAnimationFrame(function () {

        rolarMensagens();

        quadro = null;

      });
    }

    function ajustarDuranteAnimacao() {

      ajustarViewport();

      [50, 150, 300, 500, 800].forEach(
        function (tempo) {

          setTimeout(ajustarViewport, tempo);

        }
      );
    }

    campo.addEventListener(
      "focus",
      ajustarDuranteAnimacao
    );

    campo.addEventListener(
      "blur",
      ajustarDuranteAnimacao
    );

    window.addEventListener(
      "resize",
      ajustarViewport
    );

    if (window.visualViewport) {

      window.visualViewport.addEventListener(
        "resize",
        ajustarViewport
      );

      window.visualViewport.addEventListener(
        "scroll",
        ajustarViewport
      );

    }

    const observadorCinema =
      new MutationObserver(ajustarViewport);

    observadorCinema.observe(cinema, {
      attributes: true,
      attributeFilter: ["style"]
    });

    const observadorMensagens =
      new MutationObserver(function () {

        requestAnimationFrame(rolarMensagens);

      });

    observadorMensagens.observe(mensagens, {
      childList: true
    });

    ajustarViewport();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      corrigirInterface,
      { once: true }
    );

  } else {

    corrigirInterface();

  }

})();


/* NOSSO CINEMA — PURE BLACK */

(function () {

  const estilo = document.createElement("style");

  estilo.id = "paletaPureBlackCinema";

  estilo.textContent = `

    :root {
      color-scheme: dark;
    }

    body,
    body.cinemaAberto #cinema {
      background: #000000 !important;
      color: #eeeeee !important;
    }

    #cabecalhoCinema {
      background: #000000 !important;
      border-color: #202020 !important;
    }

    .marcaCinema,
    #menuCinema {
      color: #eeeeee !important;
    }

    #opcoesCinema {
      background: #101010 !important;
      border-color: #333333 !important;
    }

    #filmeVazioCinema {
      background: #080808 !important;
      color: #888888 !important;
    }

    #filmeVazioCinema p {
      color: #aaaaaa !important;
    }

    #informacoesCinema,
    #cinema #chatCinema {
      border-color: #202020 !important;
    }

    #tituloFilme,
    #boasVindas,
    .pessoaCinema {
      color: #eeeeee !important;
    }

    #status,
    #sessaoStatus,
    #estadoSala,
    #avisoSync {
      color: #999999 !important;
    }

    #cinema #chatCinema > h2 {
      color: #bbbbbb !important;
    }

    #cinema #mensagensCinema {
      background: #000000 !important;
    }

    .cabecalhoMensagemCinema,
    .horaMensagemCinema {
      color: #999999 !important;
    }

    .balaoMensagemCinema {
      background: #141414 !important;
      color: #eeeeee !important;
    }

    .propria .balaoMensagemCinema {
      background: #292929 !important;
    }

    .avatarCinema {
      background: #141414 !important;
      border-color: #333333 !important;
      color: #eeeeee !important;
    }

    .propria .avatarCinema {
      background: #292929 !important;
      border-color: #444444 !important;
    }

    #cinema #formChatCinema {
      background: #080808 !important;
      border-color: #202020 !important;
    }

    #formChatCinema #textoChatCinema {
      background: #141414 !important;
      color: #eeeeee !important;
      border-color: #353535 !important;
      caret-color: #eeeeee !important;
    }

    #formChatCinema #textoChatCinema::placeholder {
      color: #999999 !important;
    }

    #formChatCinema #textoChatCinema:focus {
      outline: 1px solid #666666 !important;
      border-color: #666666 !important;
      box-shadow: none !important;
    }

    #formChatCinema #enviarChatCinema {
      background: #eeeeee !important;
      color: #000000 !important;
    }

    #opcoesCinema button,
    #escolherFilmeCinema,
    #reconectar,
    #reentrarSala,
    #acompanharFilme {
      background: #202020 !important;
      border-color: #353535 !important;
      color: #eeeeee !important;
    }

  `;

  document.head.appendChild(estilo);

})();



/* NOSSO CINEMA — INTERFACE MINIMALISTA */

(function () {

  "use strict";

  function aplicarInterfaceMinimalista() {

    const cinema = document.getElementById("cinema");
    const cabecalho = document.getElementById("cabecalhoCinema");
    const menu = document.getElementById("opcoesCinema");
    const sala = document.getElementById("salaPrivada");
    const estado = document.getElementById("estadoSala");
    const mensagens = document.getElementById("mensagensCinema");
    const informacoes = document.getElementById("informacoesCinema");

    if (
      !cinema || !cabecalho || !menu ||
      !sala || !estado || !mensagens
    ) {
      return;
    }

    if (document.getElementById("interfaceMinimalistaCinema")) {
      return;
    }

    const estilo = document.createElement("style");

    estilo.id = "interfaceMinimalistaCinema";

    estilo.textContent = `

      /* CABECALHO */

      #cabecalhoCinema {
        padding: 9px 14px;
        min-height: 44px;
        background: #000000 !important;
        border-bottom: 1px solid #202020;
      }

      #identidadeCinema {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        min-width: 0;
      }

      #identidadeCinema .marcaCinema {
        font-size: 13px;
        letter-spacing: 2px;
        color: #eeeeee !important;
      }

      #conexaoCabecalhoCinema {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 10px;
        color: #999999;
      }

      #indicadorCabecalhoCinema {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #666666;
        flex-shrink: 0;
      }

      #indicadorCabecalhoCinema.online {
        background: #43b581;
      }

      /* PRESENCA ORIGINAL */

      #cinema #salaPrivada .presencaCinema {
        display: none !important;
      }

      #salaPrivada #estadoSala {
        display: none !important;
      }

      /* CHAT */

      #cinema #chatCinema > h2 {
        display: none !important;
      }

      #cinema #chatCinema {
        flex: 1;
        min-height: 0;
        margin: 0 !important;
        border-top: 1px solid #202020 !important;
      }

      #cinema #mensagensCinema {
        padding: 12px 14px;
        background: #000000 !important;
      }

      #mensagensCinema .mensagemCinema {
        margin-bottom: 14px;
      }

      /* AVATARES */

      #mensagensCinema .avatarCinema {
        position: relative;
        overflow: visible !important;
        width: 35px;
        height: 35px;
        border-radius: 50%;
      }

      #mensagensCinema .avatarCinema::after {
        content: "";
        position: absolute;
        right: -2px;
        bottom: -2px;
        width: 9px;
        height: 9px;
        background: #666666;
        border: 2px solid #000000;
        border-radius: 50%;
      }

      #mensagensCinema .avatarCinema.presenteCinema::after {
        background: #43b581;
      }

      /* MENU */

      #opcoesCinema {
        width: min(260px, 85vw);
        max-height: 65vh;
        overflow-y: auto;
        background: #101010 !important;
        border: 1px solid #292929 !important;
        border-radius: 14px;
        padding: 12px;
      }

      #opcoesCinema #informacoesCinema {
        display: block !important;
        border: none !important;
        padding: 8px 4px;
      }

      #detalhesSessaoCinema {
        margin: 8px 0;
        border-top: 1px solid #292929;
        border-bottom: 1px solid #292929;
        padding: 12px 4px;
        text-align: left;
      }

      #detalhesSessaoCinema summary {
        color: #eeeeee;
        font-size: 13px;
        cursor: pointer;
      }

      #detalhesSessaoCinema #status,
      #detalhesSessaoCinema #sessaoStatus,
      #detalhesSessaoCinema #tituloFilme {
        color: #999999 !important;
        font-size: 11px;
        white-space: normal;
        overflow-wrap: anywhere;
        margin: 8px 0;
      }

      #avisoSync {
        color: #999999 !important;
        font-size: 10px;
      }

      /* CAMPO DE DIGITACAO */

      #cinema #formChatCinema {
        background: #080808 !important;
        border-top: 1px solid #202020 !important;
      }

      #formChatCinema #enviarChatCinema {
        background: #eeeeee !important;
        color: #000000 !important;
      }

      /* TECLADO ABERTO */

      body.digitandoCinema #cabecalhoCinema {
        min-height: 32px;
        padding: 4px 12px;
      }

      body.digitandoCinema #identidadeCinema {
        gap: 2px;
      }

      body.digitandoCinema #identidadeCinema .marcaCinema {
        font-size: 11px;
      }

      body.digitandoCinema #conexaoCabecalhoCinema {
        font-size: 9px;
      }

    `;

    document.head.appendChild(estilo);

    /* ORGANIZAR CABECALHO */

    const marca = cabecalho.querySelector(".marcaCinema");

    const identidade = document.createElement("div");

    identidade.id = "identidadeCinema";

    if (marca) {
      identidade.appendChild(marca);
    } else {
      identidade.textContent = "NOSSO CINEMA";
    }

    const conexao = document.createElement("div");

    conexao.id = "conexaoCabecalhoCinema";

    const indicador = document.createElement("span");

    indicador.id = "indicadorCabecalhoCinema";

    const textoConexao = document.createElement("span");

    conexao.append(indicador, textoConexao);

    identidade.appendChild(conexao);

    cabecalho.prepend(identidade);

    /* INFORMACOES DA SESSAO */

    if (informacoes) {

      const detalhes = document.createElement("details");

      detalhes.id = "detalhesSessaoCinema";

      const titulo = document.createElement("summary");

      titulo.textContent = "Informações da sessão";

      detalhes.appendChild(titulo);

      detalhes.appendChild(informacoes);

      const sair = document.getElementById("sair");

      if (sair && sair.parentElement === menu) {

        menu.insertBefore(detalhes, sair);

      } else {

        menu.appendChild(detalhes);

      }

    }

    /* ATUALIZAR PRESENCA */

    function atualizarPresencaMinimalista() {

      const texto = estado.textContent.trim();

      const normalizado = texto.toLowerCase();

      const ambosConectados =
        normalizado === "conectados" ||
        normalizado === "ambos conectados." ||
        normalizado.includes("estamos juntos");

      const esperando =
        normalizado.includes("esperando pelo");

      const conectadoLocal =
        ambosConectados || esperando;

      if (ambosConectados) {

        textoConexao.textContent = "Conectados";

      } else if (esperando) {

        textoConexao.textContent =
          "Esperando pelo parceiro...";

      } else {

        textoConexao.textContent =
          texto || "Conectando...";

      }

      indicador.classList.toggle(
        "online",
        ambosConectados
      );

      mensagens.querySelectorAll(
        ".mensagemCinema"
      ).forEach(function (mensagem) {

        const avatar = mensagem.querySelector(
          ".avatarCinema"
        );

        if (!avatar) return;

        const propria = mensagem.classList.contains(
          "propria"
        );

        const online = propria
          ? conectadoLocal
          : ambosConectados;

        avatar.classList.toggle(
          "presenteCinema",
          online
        );

        avatar.title = online
          ? "Online"
          : "Offline";

      });

    }

    const observadorEstado = new MutationObserver(
      atualizarPresencaMinimalista
    );

    observadorEstado.observe(estado, {
      childList: true,
      characterData: true,
      subtree: true
    });

    const observadorAvatares = new MutationObserver(
      function () {

        requestAnimationFrame(
          atualizarPresencaMinimalista
        );

      }
    );

    observadorAvatares.observe(mensagens, {
      childList: true,
      subtree: true
    });

    atualizarPresencaMinimalista();

    requestAnimationFrame(function () {

      mensagens.scrollTop = mensagens.scrollHeight;

    });

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      aplicarInterfaceMinimalista,
      { once: true }
    );

  } else {

    aplicarInterfaceMinimalista();

  }

})();



/* NOSSO CINEMA — LIMPEZA DOS AVISOS */

(function () {

  function limparAvisosCinema() {

    const aviso = document.getElementById("avisoSync");

    if (!aviso) return;

    const estilo = document.createElement("style");

    estilo.textContent = `
      #avisoSync.avisoDiscretoCinema {
        display: none !important;
      }
    `;

    document.head.appendChild(estilo);

    function atualizarAviso() {

      const texto = aviso.textContent
        .trim()
        .toLowerCase();

      const avisoNormal =
        texto === "" ||
        texto === "estado do filme compartilhado." ||
        texto === "estado do filme compartilhado";

      aviso.classList.toggle(
        "avisoDiscretoCinema",
        avisoNormal
      );

    }

    const observador = new MutationObserver(
      atualizarAviso
    );

    observador.observe(aviso, {
      childList: true,
      characterData: true,
      subtree: true
    });

    atualizarAviso();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      limparAvisosCinema,
      { once: true }
    );

  } else {

    limparAvisosCinema();

  }

})();

