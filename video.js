/* Metodico — vídeos das funcionalidades.
   Cada vídeo só é descarregado quando aparece no ecrã, toca sozinho (sem som, em ciclo)
   e pára quando sai. Com «Reduzir movimento», ou se o navegador não deixar tocar
   sozinho (ex.: modo de pouca energia), mostra a capa e um botão para tocar. */
(function () {
  "use strict";
  var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function carregar(video) {
    if (!video.getAttribute("src") && video.dataset.src) video.src = video.dataset.src;
  }

  function mostrarBotao(video) {
    var botao = video.parentNode.querySelector(".tocar");
    if (botao) botao.hidden = false;
  }

  function tocar(video) {
    carregar(video);
    var promessa = video.play();
    if (promessa && promessa.catch) promessa.catch(function () { mostrarBotao(video); });
  }

  function iniciar() {
    var videos = Array.prototype.slice.call(document.querySelectorAll("video[data-src]"));
    videos.forEach(function (video) {
      var botao = video.parentNode.querySelector(".tocar");
      if (botao) {
        botao.addEventListener("click", function () {
          botao.hidden = true;
          video.controls = true;
          tocar(video);
        });
      }
      if (reduzir) mostrarBotao(video);
    });
    if (reduzir) return;

    if (!("IntersectionObserver" in window)) {
      videos.forEach(tocar);
      return;
    }
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        var video = entrada.target;
        if (entrada.isIntersecting) tocar(video);
        else if (!video.paused) video.pause();
      });
    }, { threshold: 0.35 });
    videos.forEach(function (video) { observador.observe(video); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
