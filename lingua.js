/* Metodico — escolhe a língua do site a partir do navegador (nada sai do aparelho). */
(function (w) {
  var LINGUAS = ["pt", "pt-br", "es", "en"];
  var CHAVE = "metodico.lingua";

  function escolherLingua(linguasDoNavegador, guardada) {
    if (guardada && LINGUAS.indexOf(guardada) !== -1) return guardada;
    var lista = linguasDoNavegador || [];
    for (var i = 0; i < lista.length; i++) {
      var l = String(lista[i] || "").toLowerCase().replace("_", "-");
      if (l === "pt-br") return "pt-br";
      if (l === "pt" || l.indexOf("pt-") === 0) return "pt";
      if (l === "es" || l.indexOf("es-") === 0) return "es";
      if (l === "en" || l.indexOf("en-") === 0) return "en";
    }
    return "en";
  }

  function lerGuardada() {
    try { return w.localStorage.getItem(CHAVE); } catch (e) { return null; }
  }

  function guardarLingua(lingua) {
    try { w.localStorage.setItem(CHAVE, lingua); } catch (e) { /* sem armazenamento: ignora */ }
  }

  function encaminhar(pagina) {
    var nav = w.navigator || {};
    var linguas = nav.languages && nav.languages.length ? nav.languages : [nav.language || ""];
    var lingua = escolherLingua(linguas, lerGuardada());
    w.location.replace("/" + lingua + "/" + (pagina || ""));
  }

  // Quem escolhe uma língua no seletor fica com ela nas visitas seguintes.
  if (w.document && w.document.addEventListener) {
    w.document.addEventListener("click", function (evento) {
      var alvo = evento.target;
      var link = alvo && alvo.closest ? alvo.closest("a[data-lingua]") : null;
      if (link) guardarLingua(link.getAttribute("data-lingua"));
    });
  }

  w.escolherLingua = escolherLingua;
  w.encaminhar = encaminhar;
  w.guardarLingua = guardarLingua;
})(window);
