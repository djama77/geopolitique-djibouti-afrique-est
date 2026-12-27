// Analyse géopolitique à la demande. Nécessite OPENAI_API_KEY dans les variables Vercel.
const allowedHosts = new Set(["www.bbc.com","bbc.com","www.bbc.co.uk","feeds.bbci.co.uk","news.un.org","www.rfi.fr","rfi.fr","www.lemonde.fr","lemonde.fr","www.jeuneafrique.com","jeuneafrique.com","www.reuters.com","reuters.com","apnews.com","www.aljazeera.com","aljazeera.com","www.france24.com","france24.com","www.afp.com","afp.com","www.dw.com","dw.com","www.voanews.com","voanews.com","www.theguardian.com","theguardian.com","www.garoweonline.com","garoweonline.com","www.hornreview.org","hornreview.org","addisstandard.com","www.theeastafrican.co.ke","theeastafrican.co.ke"]);\nfor (const domain of (process.env.GDELT_ALLOWED_DOMAINS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean)) allowedHosts.add(domain);
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Méthode non autorisée" });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Service IA non configuré : ajoutez OPENAI_API_KEY dans les variables d’environnement Vercel." });
  const article = req.body && req.body.article;
  if (!article || typeof article.title !== "string" || typeof article.url !== "string") return res.status(400).json({ error: "Article incomplet." });
  let parsed;
  try { parsed = new URL(article.url); } catch { return res.status(400).json({ error: "URL invalide." }); }
  if (parsed.protocol !== "https:" || ![...allowedHosts].some(h => parsed.hostname === h || parsed.hostname.endsWith("." + h))) return res.status(400).json({ error: "Domaine source non autorisé pour l’analyse." });
  const prompt = `Tu es un analyste géopolitique francophone spécialisé dans Djibouti et la Corne de l’Afrique. Produis une SYNTHÈSE structurée, utile et prudente à partir des seuls éléments fournis. N'invente aucun fait, chiffre, acteur, citation ou source. Si les éléments sont insuffisants, dis-le clairement. Distingue faits rapportés, déclarations attribuées, interprétations et hypothèses. Ne prétends pas avoir lu l'article intégral si seul le titre et l'extrait sont fournis. Réponds en HTML simple avec h3, p, ul, li uniquement, sans script ni style. Plan : 1) Résumé exécutif ; 2) Faits et niveau de confirmation ; 3) Intérêt stratégique pour Djibouti ; 4) Acteurs et intérêts ; 5) Répercussions régionales (Éthiopie, Somalie, Érythrée, mer Rouge si pertinent) ; 6) Scénarios à court/moyen terme avec déclencheurs et signaux à surveiller ; 7) Incertitudes et informations à vérifier ; 8) Sources et limites. Indique explicitement quand une rubrique n'est pas documentée. 

Article : ${article.title}
Source : ${article.source || "non précisée"}
Date : ${article.date || "non précisée"}
URL : ${article.url}
Extrait fourni par le flux : ${String(article.description || "").slice(0, 1800)}`;
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": "Bearer " + process.env.OPENAI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4.1-mini", input: prompt, max_output_tokens: 1800 })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "Le fournisseur IA a refusé la requête ou est indisponible." });
    const output = (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n");
    if (!output) return res.status(502).json({ error: "Réponse IA vide." });
    const safe = output
      .replace(/<\s*(script|style|iframe|object|svg)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "")
      .replace(/<[^>]*>/g, tag => {
        const match = tag.match(/^<\s*(\/?)\s*(h3|p|ul|ol|li|strong|em|br)\s*\/?\s*>$/i);
        if (!match) return "";
        return "<" + (match[1] ? "/" : "") + match[2].toLowerCase() + ">";
      });
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ html: safe, generated_at: new Date().toISOString(), model: process.env.OPENAI_MODEL || "gpt-4.1-mini", disclaimer: "Analyse automatisée à vérifier." });
  } catch {
    return res.status(502).json({ error: "Erreur de connexion au service d’analyse." });
  }
};