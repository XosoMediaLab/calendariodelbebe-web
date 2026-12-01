// Clics en los enlaces a Ko-fi (issue 99). Código propio, sin nada externo ni cookies: al pulsar
// un enlace marcado con data-contador, pide a GoatCounter (el mismo del píxel de visitas) una
// imagen con el nombre fijo del enlace y la ruta de la página, nada más. El enlace se abre en
// otra pestaña y funciona igual aunque esto falle.
(function () {
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[data-contador]") : null;
    var pixel = document.querySelector("img.contador");
    if (!a || !pixel) return;
    try {
      var img = new Image();
      img.referrerPolicy = "no-referrer";
      img.src = pixel.src.split("/count?")[0] + "/count?e=true&p=" +
        encodeURIComponent(a.getAttribute("data-contador")) + "&t=" + encodeURIComponent(location.pathname);
    } catch (err) { /* sin contador: el enlace sigue */ }
  });
})();
