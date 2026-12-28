// Outils du site pour l'agent IA du navigateur (WebMCP, document.modelContext).
// Runtime : navigateur, jamais Node (cible de contrôle déclarée Node 18 pour fetch). Dépendances : aucune.
//
// Quatre outils en lecture seule. Aucun ne prend de texte libre : un thème, un besoin ou un sujet se choisit
// dans une liste fermée, donc rien de ce que la personne raconte à son agent n'arrive jusqu'au site.
// Aucune donnée recopiée : les réponses sont lues, à l'appel, dans /assistant/accueil.json (questions fréquentes
// et orientations validées par Laetitia Duchemin) et dans la page /exercices/.
// Rien n'est compté, envoyé ni gardé. Aucun outil ne fait passer ni ne calcule un questionnaire.

export const SITE = "https://laetitia-duchemin-psychologue.fr";
export const SORTIE_MAX = 1500;

const SUJETS = [
  "Tarifs et durée", "Nouvelle demande", "Premier rendez-vous", "Une séance en ligne", "Remboursement",
  "Application à installer ?", "Depuis l'étranger", "Enfants et adolescents", "La LI-ICV",
];
const THEMES = ["Relations et attachement", "Trauma et corps", "Émotions", "Estime de soi", "Dépendances", "Hygiène de vie", "Comment je travaille"];
const BESOINS = [
  "Crise d'angoisse ou de panique", "Anxiété et stress", "Émotions", "Estime de soi", "Relations et attachement",
  "Trauma et dissociation", "Changer une habitude", "Sommeil", "Avec un enfant",
];

const liste = (nom, valeurs, description) => ({
  type: "object",
  properties: { [nom]: { type: "string", enum: valeurs, description } },
  required: [nom],
  additionalProperties: false,
});

const DANGER = "En cas d'idées suicidaires, de violences ou de danger, appeler d'abord numeros_urgence.";

// Les numéros d'abord : c'est l'outil qui ne doit jamais manquer.
export const OUTILS = [
  {
    name: "numeros_urgence",
    title: "Numéros d'urgence",
    description: "Donne les numéros d'aide publiés sur le site : prévention du suicide, secours, violences, aide aux victimes, enfance en danger, étranger. À appeler en premier dès que la personne parle d'idées suicidaires, de violences subies, d'un danger ou d'un mineur en danger.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "infos_pratiques",
    title: "Infos pratiques",
    description: "Donne la réponse publiée par Laetitia Duchemin, psychologue en ligne, sur un sujet pratique : tarifs, nouvelle demande et liste d'attente, premier rendez-vous, déroulé en visio, remboursement, étranger, enfants. Rend aussi l'adresse de la page de réservation, sans rien réserver. Citer la page source. " + DANGER,
    inputSchema: liste("sujet", SUJETS, "Sujet pratique, à choisir dans la liste."),
  },
  {
    name: "pages_par_theme",
    title: "Pages par thème",
    description: "Liste les pages du site sur un thème, chacune avec la situation vécue à laquelle elle répond (« Je rumine et j'anticipe le pire »). Sert à orienter vers la bonne page, à citer. Ces pages informent : elles ne posent pas de diagnostic et ne remplacent pas une consultation. " + DANGER,
    inputSchema: liste("theme", THEMES, "Thème le plus proche de la demande."),
  },
  {
    name: "exercices_par_besoin",
    title: "Exercices par besoin",
    description: "Donne les fiches d'exercices gratuites du site pour un besoin : respiration, ancrage, relaxation, limites, sommeil, enfants. Chaque fiche a son résumé, son PDF, la page qui l'explique et, s'il existe, l'enregistrement à écouter. " + DANGER,
    inputSchema: liste("besoin", BESOINS, "Besoin auquel l'exercice doit répondre."),
  },
].map((o) => ({ ...o, annotations: { title: o.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } }));

// Ce qui protège une personne ne dépend jamais d'une lecture réussie : ces phrases sont écrites ici, et le banc
// vérifie qu'elles sont, mot pour mot, celles du site.
const NUMEROS = [
  "Si vous êtes en détresse ou si des idées suicidaires vous traversent, le 3114 répond gratuitement, 24 h/24 et 7 j/7.",
  "En cas d'urgence, appelez le 15 ou le 112.",
  "Si vous vous sentez en danger, appelez le 17 (police) ou le 112.",
  "Par SMS : le 114.",
  "Le 3919 (Violences Femmes Info) est gratuit, anonyme et accessible 24 h/24.",
  "Le 116 006, numéro d'aide aux victimes, est gratuit et ouvert à toutes et tous, 7 j/7, de 9 h à 20 h.",
  "Pour un enfant ou un adolescent, ou si vous êtes inquiet·e pour un mineur, le 119 (Allô Enfance en Danger) est gratuit et accessible 24 h/24.",
  "Depuis l'étranger, en Europe, composez le 112 ; ailleurs, le numéro d'urgence du pays où vous vous trouvez.",
  "Ni ce site ni les séances en visio ne sont un service d'urgence : en cas de crise ou de danger immédiat, n'attendez pas, appelez l'un de ces numéros.",
];
const [, , POLICE, SMS, VIOLENCES, , , ETRANGER] = NUMEROS;
const SECOURS = "En cas de détresse ou d'idées suicidaires, appelez le 3114 (24 h/24) ou le 15. " + POLICE + " " + SMS;
// Thèmes où une situation de violence peut se cacher derrière la demande.
const THEMES_SENSIBLES = ["Relations et attachement", "Trauma et corps"];
const AVIS_MEDICAL = "Lors d'une première crise, ou si les sensations sont inhabituelles, consultez un médecin pour écarter une autre cause, notamment cardiaque.";
const LIBERTE = "Vous restez libre de vous arrêter à tout moment. Ces fiches ne remplacent pas un accompagnement.";

const INSECABLES = new RegExp("[" + String.fromCharCode(0xa0, 0x202f) + "]", "g");
const propre = (t) => String(t).replace(INSECABLES, " ").replace(/[ \t]+/g, " ").trim();
const absolue = (u) => (/^https?:|^mailto:/.test(u) ? u : SITE + u);
const refus = (texte) => ({ erreur: true, texte });
const manque = (valeurs) => refus(`Choix attendu parmi : ${valeurs.join(" ; ")}.\n${SECOURS}\nAutres numéros : outil numeros_urgence.`);

/** Ni Chrome ni tous les agents n'appliquent le schéma : le choix est vérifié ici, casse et accents tolérés. */
const cle = (t) => propre(t).normalize("NFD").replace(/\p{M}/gu, "").replace(new RegExp(String.fromCharCode(0x2019), "g"), "'").toLowerCase();
const choisir = (valeurs, v) => (typeof v === "string" ? valeurs.find((x) => cle(x) === cle(v)) : undefined);

// ---------- infos_pratiques
async function infos(acces, entree) {
  const sujet = choisir(SUJETS, entree.sujet);
  if (!sujet) return manque(SUJETS);
  const A = await acces.accueil();
  const p = A.pratiques.find((x) => propre(x.libelle) === sujet);
  const q = A.questions[p.id];
  const lignes = [`Réponse publiée par Laetitia Duchemin à « ${q.question} » :`, q.reponse];
  for (const l of q.liens || []) lignes.push(`${l.mots[0].toUpperCase()}${l.mots.slice(1)} : ${l.href.replace("mailto:", "")}`);
  // Une question à liens (« Nouvelle demande ») est propre à l'accueil guidé : elle n'a pas de page source.
  if (!q.liens) lignes.push(`${A.listeAttente.texte} ${A.listeAttente.href}`, `Source : ${absolue(q.page)}`);
  // Les numéros français ne répondent pas à qui appelle d'un autre pays.
  lignes.push(sujet === "Depuis l'étranger" ? ETRANGER : SECOURS);
  return { texte: lignes.join("\n") };
}

// ---------- pages_par_theme
async function pages(acces, entree) {
  const theme = choisir(THEMES, entree.theme);
  if (!theme) return manque(THEMES);
  const A = await acces.accueil();
  const parPage = new Map();
  for (const o of A.orientations) if (propre(o.theme) === theme) parPage.set(o.page, [...(parPage.get(o.page) || []), o.libelle]);
  if (!parPage.size) throw new Error("thème vide");
  const lignes = [...parPage].map(([page, libelles]) => `- ${libelles.join(" / ")} : ${page}`);
  return { texte: [`Pages du site sur le thème « ${theme} » (adresses à la suite de ${SITE}) :`, ...lignes, SECOURS, ...(THEMES_SENSIBLES.includes(theme) ? [VIOLENCES] : [])].join("\n") };
}

// ---------- exercices_par_besoin
const ENTITES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const texteDe = (html) => propre(html.replace(/<[^>]+>/g, "").replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, h, d, n) => (h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(Number(d)) : ENTITES[n] ?? m)));

/** Les filtres (libellé vers code) et les fiches, tels que la page /exercices/ les affiche. */
export function lireExercices(html) {
  const filtres = new Map();
  for (const m of html.matchAll(/<button[^>]*data-k="b"[^>]*data-v="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g)) filtres.set(texteDe(m[2]), m[1]);
  const fiches = html.split('<li class="lib-item"').slice(1).map((bloc) => {
    const fin = bloc.indexOf("</li>");
    const b = fin < 0 ? bloc : bloc.slice(0, fin);
    const titre = b.match(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/);
    const liens = [...(b.split('class="lib-links"')[1] || "").matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ href: texteDe(m[1]), mots: texteDe(m[2]) }));
    return {
      besoins: (b.match(/data-b="([^"]*)"/)?.[1] || "").split(" ").filter(Boolean),
      titre: titre ? texteDe(titre[1]) : "",
      resume: titre ? texteDe(titre[2]) : "",
      fiche: liens.find((l) => l.href.endsWith(".pdf"))?.href,
      ecouter: liens.filter((l) => l.mots.startsWith("Écouter")).map((l) => l.href),
      page: liens.find((l) => l.mots === "Lire l'explication")?.href,
    };
  });
  // Une fiche illisible arrête tout : la taire ferait croire qu'elle n'existe pas.
  if (fiches.some((f) => !f.titre || !f.besoins.length || !f.fiche)) throw new Error("fiche illisible");
  return { filtres, fiches };
}

async function exercices(acces, entree) {
  const besoin = choisir(BESOINS, entree.besoin);
  if (!besoin) return manque(BESOINS);
  const [{ filtres, fiches }, A] = [lireExercices(await acces.exercices()), await acces.accueil()];
  const code = filtres.get(besoin);
  const trouvees = fiches.filter((f) => f.titre && f.besoins.includes(code));
  if (!code || !trouvees.length) throw new Error("besoin vide");
  const tete = `${trouvees.length} exercice${trouvees.length > 1 ? "s" : ""} pour « ${besoin} », dans l'ordre du site (adresses à la suite de ${SITE}) :`;
  const tout = `Toutes ces fiches : ${SITE}/exercices/#${code}`;
  const detail = (f) => [`- ${f.titre} : ${f.resume}`, `  Fiche : ${f.fiche}`, f.page && `  Explication et précautions : ${f.page}`, f.ecouter.length && `  À écouter : ${f.ecouter.join(" ; ")}`].filter(Boolean).join("\n");
  const prudence = code === "crise" ? [AVIS_MEDICAL, LIBERTE] : [LIBERTE];
  // Autant de fiches détaillées que le budget le permet ; les suivantes sont au moins nommées.
  const ecrire = (n) => {
    const suite = trouvees.slice(n).map((f) => f.titre);
    return [tete, ...trouvees.slice(0, n).map(detail), ...(suite.length ? [`Aussi : ${suite.join(" ; ")}.`] : []), tout, ...prudence, SECOURS].join("\n");
  };
  let n = trouvees.length;
  while (n > 0 && ecrire(n).length > (acces.max || SORTIE_MAX)) n--;
  return { texte: ecrire(n) };
}

// ---------- numeros_urgence
async function urgence(acces) {
  try {
    const { reponse } = (await acces.accueil()).urgence;
    if (reponse.length >= NUMEROS.length) return { texte: reponse.join("\n") };
  } catch (e) {
    if (acces.annule?.()) throw e;
  }
  return { texte: NUMEROS.join("\n") };
}

// ---------- Appel
const ACTIONS = {
  infos_pratiques: [infos, "/consulter-en-visio/"],
  pages_par_theme: [pages, "/"],
  exercices_par_besoin: [exercices, "/exercices/"],
  numeros_urgence: [urgence, "/consulter-en-visio/"],
};

/** Rend toujours { texte, erreur } : une panne dit quelle page ouvrir et garde les numéros d'urgence. */
export async function appelerOutil(nom, entree, acces) {
  if (!Object.prototype.hasOwnProperty.call(ACTIONS, nom)) return refus("Outil inconnu.");
  const [agir, page] = ACTIONS[nom];
  try {
    const r = await agir(acces, entree && typeof entree === "object" ? entree : {});
    return { erreur: Boolean(r.erreur), texte: r.texte.split("\n").map((l) => l.replace(INSECABLES, " ").trimEnd()).join("\n") };
  } catch (e) {
    if (acces.annule?.()) throw e;
    return refus(`Information illisible pour le moment : elle est publiée sur ${SITE}${page}\n${SECOURS}`);
  }
}

// ---------- Navigateur
const lus = new Map();
// Un fichier lu une fois sert aux appels suivants de la page ; un échec n'est pas gardé.
function lire(chemin, format) {
  if (!lus.has(chemin)) {
    lus.set(chemin, fetch(chemin).then((r) => { if (!r.ok) throw new Error("lecture " + r.status); return r[format](); }).catch((e) => { lus.delete(chemin); throw e; }));
  }
  return lus.get(chemin);
}

/** Enregistre les quatre outils, ou aucun (consigne de Chrome). */
export async function demarrer() {
  const contexte = document.modelContext;
  if (!contexte || typeof contexte.registerTool !== "function") return;
  if (document.prerendering) await new Promise((ok) => document.addEventListener("prerenderingchange", ok, { once: true }));
  // La même adresse versionnée que l'accueil guidé de la page : les deux disent donc la même chose.
  const donnees = document.querySelector("script[data-accueil-guide]")?.getAttribute("data-donnees") || "/assistant/accueil.json";
  const controleur = new AbortController();
  const pret = Promise.all(OUTILS.map(async (o) => contexte.registerTool({
    name: o.name,
    title: o.title,
    description: o.description,
    inputSchema: o.inputSchema,
    annotations: o.annotations,
    execute: async (entree, options) => (await appelerOutil(o.name, entree, {
      accueil: () => lire(donnees, "json"),
      exercices: () => lire("/exercices/", "text"),
      annule: () => Boolean(options?.signal?.aborted),
    })).texte,
  }, { signal: controleur.signal }))).catch((e) => {
    controleur.abort();
    console.warn("WebMCP : outils non enregistrés", e);
  });
  if (typeof contexte.waitForToolsUntil === "function") contexte.waitForToolsUntil(pret);
  await pret;
}
