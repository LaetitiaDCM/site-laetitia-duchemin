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
  var JETONS = [
    "AiX8tWM699eVpyYPzbrwUBMYM9ej3u0EFFNP66G+VaFO+jnd85wXoV9GJ+r/QQCxkVypfL7vugGPB4tl9EdZEg8AAABgeyJvcmlnaW4iOiJodHRwczovL2xhZXRpdGlhLWR1Y2hlbWluLXBzeWNob2xvZ3VlLmZyOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDYzNjQ4MDB9" /* Chrome, jusqu'au 30/03/2027 */,
    "A8tWspuHKGo7y/v4gqfHT6ZwfMfr2pz4Vr55jS9HFLIGq9d7RxEa39Xh3Xj+Cwn9qDlCmeZ3n5IDIRwPE/iFpfEAAABgeyJvcmlnaW4iOiJodHRwczovL2xhZXRpdGlhLWR1Y2hlbWluLXBzeWNob2xvZ3VlLmZyOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDEzMDQ0NjV9" /* Edge, jusqu'au 30/01/2027 */
  ];
  JETONS.forEach(function (jeton) {
    var m = document.createElement("meta");
    m.httpEquiv = "origin-trial";
    m.content = jeton;
    document.head.appendChild(m);
  });
  if (!("modelContext" in document)) return;
  // Le navigateur ne déclare un formulaire annoté qu'une fois WebMCP allumé : la page ayant été lue avant les jetons,
  // l'attribut est reposé ici (mesuré dans Chrome et Edge le 16/12/2026). Hors de la page, sauf si quelqu'un s'en sert :
  // reposé sur place, Chrome note un schéma sans nom et PageSpeed tombe de 100 à 80.
  document.querySelectorAll("form[toolname]").forEach(function (f) {
    var nom = f.getAttribute("toolname"), parent = f.parentNode, suite = f.nextSibling;
    var libre = !f.contains(document.activeElement);
    if (libre) f.remove();
    f.removeAttribute("toolname");
    f.setAttribute("toolname", nom);
    if (libre) parent.insertBefore(f, suite);
  });
  import("/agents/outils.mjs").then(function (m) { return m.demarrer(); }).catch(function () {});
})();
