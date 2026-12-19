// Pages Function : /mcp, le connecteur du site pour les assistants IA (serveur MCP).
// Runtime : Cloudflare Pages Functions, ou Node >= 18 pour le banc. Dépendances : aucune.
//
// Les mêmes quatre outils que dans le navigateur (agents/outils.mjs), en lecture seule et sans texte libre : seul un choix
// dans une liste fermée est accepté. Les réponses se lisent dans les fichiers publiés du site (liaison ASSETS).
// RIEN N'EST JOURNALISÉ, pas même le nom de l'outil : sur le site d'une psychologue, un thème demandé en dit déjà trop.
import { servirMcp } from "./_protocole.mjs";
import { ADRESSE_MCP, CONSIGNES, SERVEUR, VERSIONS_ACTUELLES, VERSIONS_ANCIENNES } from "./_identite.mjs";
import { OUTILS, appelerOutil } from "../../agents/outils.mjs";

const REPONSE_MAX = 20000; // le budget de 1 500 caractères ne vaut que pour l'agent du navigateur

export function onRequest({ request, env }) {
  const lire = async (chemin) => {
    const r = await env.ASSETS.fetch(new URL(chemin, request.url));
    if (!r.ok) throw new Error("lecture " + r.status);
    return r;
  };
  let accueil;
  const acces = {
    max: REPONSE_MAX,
    accueil: () => (accueil ??= lire("/assistant/accueil.json").then((r) => r.json())),
    exercices: async () => (await lire("/exercices/")).text(),
  };
  return servirMcp(request, {
    adresse: ADRESSE_MCP, serveur: SERVEUR, consignes: CONSIGNES, outils: OUTILS, actuelles: VERSIONS_ACTUELLES, anciennes: VERSIONS_ANCIENNES,
    appeler: (nom, entree) => appelerOutil(nom, entree, acces),
  });
}
