// Comparaison manuelle : ne déduit pas la véracité des titres.
$("event").addEventListener("change", () => {
  const rows = articles.filter(a => a.event && a.event === $("event").value);
  const panel = $("compare");
  const count = new Set(rows.map(a => a.source)).size;
  const note = el("p", count + " éditeur(s) distinct(s) ; indépendance à vérifier manuellement." +
    (count < 3 ? " Seuil indicatif de trois sources non atteint." : ""));
  panel.prepend(note);
  for (const a of rows) {
    const d = el("article");
    d.append(el("h3", a.source), el("small", a.date || "Date inconnue"), el("p", a.titre), link(a.url,"Source originale"));
    panel.append(d);
  }
});
