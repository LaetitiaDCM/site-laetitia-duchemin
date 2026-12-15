/* Bulle WhatsApp : s'affiche à gauche du bouton « Une question ? » (assistant/), sans le modifier.
   Lien : questions pratiques et rendez-vous, pas de suivi par message. */
(function () {
  var NUM = "33759560600";
  var MSG = "Bonjour, j'ai une question pratique (rendez-vous, organisation).";
  var ICONE = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
  var bulle;
  function lanceur() { return document.querySelector(".assistant-lanceur"); }
  function creer() {
    var l = lanceur();
    if (!l || bulle) return;
    var a = document.createElement("a");
    a.className = "bulle-whatsapp";
    a.href = "https://wa.me/" + NUM + "?text=" + encodeURIComponent(MSG);
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Écrire sur WhatsApp");
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + ICONE + '"/></svg>';
    var s = document.createElement("style");
    s.textContent =
      ".bulle-whatsapp{position:fixed;z-index:860;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:99px;text-decoration:none;cursor:pointer}" +
      ".bulle-whatsapp svg{width:28px;height:28px;fill:currentColor;flex:none}" +
      ".bulle-whatsapp:hover{filter:brightness(1.1)}" +
      ".bulle-whatsapp:focus-visible{outline:3px solid #b8860b;outline-offset:2px}" +
      ".bulle-whatsapp[hidden]{display:none}" +
      /* effacée au-dessus d'une vidéo, de la roue ou d'un bouton de rendez-vous ; réapparaît au focus clavier */
      ".bulle-whatsapp{transition:opacity .2s}" +
      ".bulle-whatsapp.bulle-efface:not(:focus-visible){opacity:0;pointer-events:none}" +
      "@media (prefers-reduced-motion:reduce){.bulle-whatsapp{transition:none}}" +
      "@media print{.bulle-whatsapp{display:none!important}}";
    document.head.appendChild(s);
    /* placée juste avant « Une question ? » dans le DOM : au clavier, elle vient avant, comme à l'écran (à sa gauche) */
    l.parentNode.insertBefore(a, l);
    bulle = a;
    placer();
    new MutationObserver(placer).observe(l, { attributes: true, attributeFilter: ["aria-expanded", "class", "style"] });
    window.addEventListener("resize", placer);
    window.addEventListener("scroll", effacer, { passive: true });
    window.addEventListener("load", effacer);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placer);
  }
  function placer() {
    var l = lanceur();
    if (!l || !bulle) return;
    var cs = getComputedStyle(l);
    var ouvert = l.getAttribute("aria-expanded") === "true";
    bulle.hidden = ouvert || cs.display === "none";
    bulle.style.background = cs.backgroundColor;
    bulle.style.color = cs.color;
    bulle.style.boxShadow = cs.boxShadow;
    bulle.style.bottom = cs.bottom;
    bulle.style.right = parseFloat(cs.right) + l.getBoundingClientRect().width + 12 + "px";
    effacer();
  }
  /* La bulle ne doit couvrir ni les commandes d'une vidéo, ni les curseurs de la roue « Image de moi », ni un bouton
     de rendez-vous : sur téléphone, il arrive à sa hauteur dès le premier écran de certaines pages */
  function effacer() {
    if (!bulle) return;
    var b = bulle.getBoundingClientRect();
    var gene = [].some.call(document.querySelectorAll("video, .rw-rows, a[href^='https://rdv.deiz.fr/']"), function (z) {
      var r = z.getBoundingClientRect();
      return r.width > 0 && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top;
    });
    bulle.classList.toggle("bulle-efface", gene);
  }
  function demarrer() {
    creer();
    if (!bulle) {
      var o = new MutationObserver(function () { if (lanceur()) { o.disconnect(); creer(); } });
      o.observe(document.body, { childList: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
