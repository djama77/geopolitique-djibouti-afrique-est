module.exports = (req, res) => {
  if (req.method !== "GET") return res.status(405).json({ error: "Méthode non autorisée" });
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    aiConfigured: Boolean(process.env.OPENAI_API_KEY),
    rssEnabled: true,
    internationalSearchEnabled: true,
    installablePwa: true
  });
};
