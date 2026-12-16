/*
 * « Trouver une page », au pied de chaque page : ouvre la page choisie dans la liste, comme un lien.
 * Runtime : navigateur. Dépendances : aucune. Généré par la chaîne de Mickaël : ne pas modifier à la main.
 * Liste fermée, aucun texte à taper. Rien n'est envoyé, compté ni gardé.
 * Quand l'agent IA du navigateur s'en sert (WebMCP), il reçoit l'adresse de la page et les numéros d'urgence, et
 * la page affichée ne change pas.
 */
(function () {
  var SITE = "https://laetitia-duchemin-psychologue.fr";
  // Phrases du site, les mêmes que celles des autres outils (agents/outils.mjs) : le banc vérifie l'égalité.
  var SECOURS = "En cas de détresse ou d'idées suicidaires, appelez le 3114 (24 h/24) ou le 15. Si vous vous sentez en danger, appelez le 17 (police) ou le 112. Par SMS : le 114.";
  var VIOLENCES = "Le 3919 (Violences Femmes Info) est gratuit, anonyme et accessible 24 h/24.";
  var f = document.getElementById("trouver");
  if (!f) return;
  // Retour arrière : le choix d'avant ne reste pas affiché (appareil partagé).
  window.addEventListener("pageshow", function (e) { if (e.persisted) f.elements.page.selectedIndex = 0; });
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var liste = f.elements.page, o = liste.selectedOptions[0];
    var page = o && o.getAttribute("data-page");
    if (e.agentInvoked && typeof e.respondWith === "function") {
      e.respondWith(Promise.resolve((page ? "Page du site pour « " + o.value + " » : " + SITE + page : "Choix attendu dans la liste « Trouver une page ».") + "\n" + SECOURS + "\n" + VIOLENCES + "\nAutres numéros, dont les mineurs et l'étranger : outil numeros_urgence."));
      return;
    }
    if (page) { location.href = page; return; }
    // Rien de choisi : la liste s'ouvre.
    liste.focus();
    try { liste.showPicker(); } catch (x) { /* navigateur ancien : la liste garde le focus */ }
  });
})();
