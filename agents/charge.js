/*
 * Porte d'entrée des outils pour agents IA (WebMCP), posée sur chaque page par une seule ligne.
 * Runtime : navigateur. Dépendances : aucune.
 *
 * JETONS : essais d'origine de Chrome et d'Edge (publics par nature, liés à ce seul domaine). Vide = les outils
 * restent éteints dans Chrome et Edge, et marchent dans les navigateurs qui connaissent déjà WebMCP.
 * Un jeton expiré éteint les outils sans rien casser. Ils vivent ici, et pas dans les pages, pour que leur
 * renouvellement ne touche qu'un fichier.
 * Sans WebMCP, ce fichier s'arrête là : rien d'autre n'est téléchargé.
 */
(function () {
  var JETONS = [];
  JETONS.forEach(function (jeton) {
    var m = document.createElement("meta");
    m.httpEquiv = "origin-trial";
    m.content = jeton;
    document.head.appendChild(m);
  });
  if (!("modelContext" in document)) return;
  import("/agents/outils.mjs").then(function (m) { return m.demarrer(); }).catch(function () {});
})();
