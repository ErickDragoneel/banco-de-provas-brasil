/* Bento — mascote interativo do Banco de Provas Brasil (01/01/2027).
   Miniatura de Erick: pele marrom clara a media, cachos pretos bem
   fechados caindo para a frente e oculos pretos retangulares.
   Sem chat com IA, sem coleta de dados e sem armazenamento. */
(function () {
  "use strict";
  if (document.getElementById("bp-bento")) return;

  var dicas = [
    "Dica do Bento: leia o enunciado duas vezes. Na segunda leitura, sublinhe o que a questão realmente pede.",
    "Curiosidade do Bento: revisar um pouquinho em vários dias costuma fixar mais do que estudar tudo de uma vez na véspera.",
    "Dica do Bento: antes de marcar a alternativa, tente responder de cabeça. Depois confira se alguma opção combina com a sua resposta.",
    "Dica do Bento: errou uma questão? Anote o assunto dela. Esse caderninho de erros vira seu melhor roteiro de revisão.",
    "Curiosidade do Bento: dormir bem antes da prova ajuda a memória a organizar o que você estudou.",
    "Dica do Bento: em questão longa, leia primeiro a pergunta final. Assim você já sabe o que procurar no texto."
  ];
  var indiceDica = Math.floor(Math.random() * dicas.length);

  var estilo = document.createElement("style");
  estilo.textContent = [
    "#bp-bento{position:fixed;left:14px;bottom:14px;z-index:9998;font-family:Arial,Helvetica,sans-serif}",
    "#bp-bento-botao{display:flex;align-items:center;gap:7px;border:3px solid #1e40af;background:#fff;color:#1e3a8a;border-radius:999px;padding:5px 13px 5px 6px;cursor:pointer;box-shadow:0 8px 24px rgba(15,23,42,.28);font-weight:900;font-size:15px;line-height:1}",
    "#bp-bento-botao svg{width:46px;height:46px;display:block}",
    "#bp-bento-botao .bp-bento-corpo{animation:bp-bento-balanca 2.8s ease-in-out infinite;transform-origin:50% 90%}",
    "@keyframes bp-bento-balanca{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}",
    "#bp-bento-botao:focus-visible,#bp-bento-painel button:focus-visible,#bp-bento-painel a:focus-visible{outline:4px solid #93c5fd;outline-offset:3px}",
    "#bp-bento-painel{position:absolute;left:0;bottom:72px;width:min(340px,calc(100vw - 28px));max-height:min(70vh,520px);overflow:auto;background:#fff;color:#1f2937;border:3px solid #1e40af;border-radius:20px;box-shadow:0 16px 42px rgba(15,23,42,.32);padding:18px}",
    "#bp-bento-painel[hidden]{display:none}",
    "#bp-bento-painel h2{margin:0 34px 8px 0;font-size:21px;color:#1e40af}",
    "#bp-bento-painel p{margin:0 0 12px;font-size:15px;line-height:1.55}",
    "#bp-bento-dica{background:#fef9c3;border:1px solid #facc15;border-radius:14px;padding:12px}",
    "#bp-bento-fechar{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:50%;background:#e0e7ff;color:#1e3a8a;font-size:20px;font-weight:900;cursor:pointer;line-height:1}",
    "#bp-bento-links{display:grid;gap:9px;margin-top:14px}",
    "#bp-bento-links a,#bp-bento-outra{display:block;text-align:center;text-decoration:none;border-radius:12px;padding:12px 14px;font-weight:900;font-size:15px}",
    "#bp-bento-links a{background:#2563eb;color:#fff}",
    "#bp-bento-links a.bp-bento-whats{background:#16a34a}",
    "#bp-bento-outra{width:100%;border:2px solid #facc15;background:#fffbeb;color:#713f12;cursor:pointer}",
    "@media(max-width:480px){#bp-bento{left:10px}#bp-bento-botao svg{width:42px;height:42px}#bp-bento-painel{bottom:66px}}",
    "@media(prefers-reduced-motion:reduce){#bp-bento-botao .bp-bento-corpo{animation:none}}"
  ].join("");
  document.head.appendChild(estilo);

  var raiz = document.createElement("div");
  raiz.id = "bp-bento";
  raiz.innerHTML =
    '<section id="bp-bento-painel" role="dialog" aria-modal="false" aria-labelledby="bp-bento-titulo" hidden>' +
      '<button type="button" id="bp-bento-fechar" aria-label="Fechar ajuda do Bento">×</button>' +
      '<h2 id="bp-bento-titulo">Oi, eu sou o Bento!</h2>' +
      '<p>Sou o mascote do Banco de Provas Brasil. Não sou um robô de conversa: eu só mostro dicas e os caminhos certos aqui do site.</p>' +
      '<p id="bp-bento-dica" aria-live="polite"></p>' +
      '<button type="button" id="bp-bento-outra">Outra dica do Bento</button>' +
      '<nav id="bp-bento-links" aria-label="Ajuda rápida do Bento">' +
        '<a href="/demonstracao">Ver a demonstração</a>' +
        '<a href="/planos">Ver os planos</a>' +
        '<a class="bp-bento-whats" href="https://wa.me/5583999387744" target="_blank" rel="noopener">Falar no WhatsApp</a>' +
      '</nav>' +
    '</section>' +
    '<button type="button" id="bp-bento-botao" aria-label="Abrir ajuda do Bento, mascote do Banco de Provas" aria-expanded="false" aria-controls="bp-bento-painel">' +
      '<svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">' +
        '<g class="bp-bento-corpo">' +
          '<path d="M28 82 Q30 62 48 62 Q66 62 68 82 Z" fill="#2563eb"/>' +
          '<path d="M38 68 L48 76 L58 68 L58 84 L38 84 Z" fill="#facc15"/>' +
          '<circle cx="48" cy="42" r="24" fill="#9a623d"/>' +
          '<g fill="#111827">' +
            '<circle cx="28" cy="30" r="9"/><circle cx="37" cy="23" r="10"/><circle cx="48" cy="21" r="11"/>' +
            '<circle cx="59" cy="23" r="10"/><circle cx="68" cy="30" r="9"/>' +
            '<circle cx="33" cy="34" r="8"/><circle cx="43" cy="31" r="8"/><circle cx="54" cy="31" r="8"/><circle cx="64" cy="34" r="8"/>' +
          '</g>' +
          '<g fill="none" stroke="#111827" stroke-width="3.4">' +
            '<rect x="29" y="40" width="16" height="13" rx="2.5"/>' +
            '<rect x="51" y="40" width="16" height="13" rx="2.5"/>' +
            '<path d="M45 45 L51 45 M29 44 L24 41 M67 44 L72 41"/>' +
          '</g>' +
          '<circle cx="37" cy="46.5" r="2.1" fill="#111827"/><circle cx="59" cy="46.5" r="2.1" fill="#111827"/>' +
          '<path d="M41 59 Q48 64 55 59" fill="none" stroke="#5b3418" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M31 74 Q20 70 17 59" fill="none" stroke="#9a623d" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M65 74 Q76 68 78 56" fill="none" stroke="#9a623d" stroke-width="7" stroke-linecap="round"/>' +
          '<g transform="rotate(-8 18 52)"><rect x="8" y="42" width="20" height="24" rx="3" fill="#e30613"/><rect x="12" y="46" width="12" height="16" rx="2" fill="#fff7ed"/></g>' +
        '</g>' +
      '</svg><span>Bento</span>' +
    '</button>';
  document.body.appendChild(raiz);

  var botao = document.getElementById("bp-bento-botao");
  var painel = document.getElementById("bp-bento-painel");
  var fechar = document.getElementById("bp-bento-fechar");
  var outra = document.getElementById("bp-bento-outra");
  var dica = document.getElementById("bp-bento-dica");

  function mostrarDica() {
    dica.textContent = dicas[indiceDica % dicas.length];
  }
  function abrir() {
    mostrarDica();
    painel.hidden = false;
    botao.setAttribute("aria-expanded", "true");
    botao.setAttribute("aria-label", "Fechar ajuda do Bento, mascote do Banco de Provas");
    fechar.focus();
  }
  function fecharPainel(devolverFoco) {
    painel.hidden = true;
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir ajuda do Bento, mascote do Banco de Provas");
    if (devolverFoco) botao.focus();
  }
  botao.addEventListener("click", function () {
    if (painel.hidden) abrir(); else fecharPainel(true);
  });
  fechar.addEventListener("click", function () { fecharPainel(true); });
  outra.addEventListener("click", function () {
    indiceDica += 1;
    mostrarDica();
  });
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !painel.hidden) fecharPainel(true);
  });

  /* O aviso de cookies ocupa a parte de baixo da tela: enquanto ele
     estiver visivel, o Bento sobe para nao cobrir nem ser coberto. */
  function ajustarAcimaDosCookies() {
    var aviso = document.getElementById("bp-cookie-aviso");
    var visivel = aviso && aviso.style.display !== "none" && aviso.offsetParent !== null;
    raiz.style.bottom = visivel ? (aviso.offsetHeight + 24) + "px" : "14px";
  }
  ajustarAcimaDosCookies();
  window.addEventListener("resize", ajustarAcimaDosCookies);
  var avisoCookies = document.getElementById("bp-cookie-aviso");
  if (avisoCookies && window.MutationObserver) {
    new MutationObserver(ajustarAcimaDosCookies).observe(avisoCookies, {
      attributes: true, attributeFilter: ["style"]
    });
  }
  document.addEventListener("click", function () {
    window.setTimeout(ajustarAcimaDosCookies, 60);
  });
})();
