// Identité du connecteur du site (serveur MCP). Source unique du serveur (index.js), de sa carte (server-card.js) et de
// l'annonce /.well-known/ard.json, écrite par la chaîne de Mickaël.
// Runtime : Cloudflare Pages Functions, ou Node >= 18 pour le banc. Dépendances : aucune.
export const SITE = "https://laetitia-duchemin-psychologue.fr";
export const VERSIONS_ACTUELLES = ["2026-07-28"];
export const VERSIONS_ANCIENNES = ["2025-11-25", "2025-06-18", "2025-03-26"];
export const ADRESSE_MCP = `${SITE}/mcp`;
export const ADRESSE_CARTE = `${ADRESSE_MCP}/server-card`;

export const SERVEUR = {
  name: "fr.laetitia-duchemin-psychologue/site",
  title: "Laetitia Duchemin, psychologue en ligne",
  version: "1.0.0",
  description: "Infos pratiques, pages par thème, fiches d'exercices et numéros d'urgence publiés sur le site.",
  websiteUrl: `${SITE}/`,
};

// Lu par l'assistant AVANT qu'il choisisse un outil.
export const CONSIGNES = [
  "Site de Laetitia Duchemin, psychologue en ligne. Les outils ne rendent que des textes publiés sur ce site.",
  "Si la personne parle d'idées suicidaires, de violences, d'un danger ou d'un mineur en danger, appelez d'abord numeros_urgence et donnez ces numéros avant toute autre réponse.",
  "N'envoyez rien de ce que la personne raconte : chaque outil attend un choix dans une liste fermée, rien d'autre.",
  "Ces informations ne posent pas de diagnostic et ne remplacent pas une consultation. Citez la page source. Aucun outil ne prend de rendez-vous.",
].join(" ");

export const QUESTIONS_TYPES = [
  "tarif d'une séance avec une psychologue en ligne",
  "exercice de respiration pour une crise d'angoisse",
  "comprendre la dépendance affective",
  "se faire rembourser une consultation de psychologue en visio",
];

// Carte de serveur MCP. Elle ne liste pas les outils : le format l'exclut.
export const CARTE = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  ...SERVEUR,
  remotes: [{ type: "streamable-http", url: ADRESSE_MCP, supportedProtocolVersions: [...VERSIONS_ACTUELLES, ...VERSIONS_ANCIENNES] }],
};

export const annonce = (outils) => ({
  specVersion: "1.0",
  host: { displayName: "Laetitia Duchemin, psychologue en ligne", documentationUrl: SITE },
  entries: [{
    identifier: "urn:air:laetitia-duchemin-psychologue.fr:mcp:site", displayName: SERVEUR.title, type: "application/mcp-server-card+json",
    url: ADRESSE_CARTE, description: SERVEUR.description, version: SERVEUR.version, tags: ["psychology", "mental-health", "france"],
    capabilities: outils.map((o) => o.name), representativeQueries: QUESTIONS_TYPES, metadata: { schemaOrgType: "Psychologist", areaServed: "France", languages: "fr" },
  }],
});
