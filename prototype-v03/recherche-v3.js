// Recherche locale : les résultats sont affichés comme texte, jamais comme HTML.
const form = document.getElementById("rechercheV3");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const status = document.getElementById("resultatV3");
  const list = document.getElementById("listeV3");
  list.replaceChildren();
  const params = new URLSearchParams(new FormData(form));
  params.set("query", document.getElementById("q").value);
  params.set("pays", document.getElementById("country").value);
  params.set("theme", document.getElementById("theme").value);
  status.textContent = "Recherche en cours…";
  try {
    const r = await fetch("/api/recherche?" + params);
    const data = await r.json();
    if (!r.ok) throw Error(data.error || "Erreur de recherche");
    status.textContent = data.results.length + " résultat(s) dans le corpus local. Dates non interprétables : " + data.dates_non_interpretables;
    for (const a of data.results) {
      const card = document.createElement("article");
      const title = document.createElement("h3");
      title.textContent = a.titre;
      card.append(title);
      const info = document.createElement("p");
      info.textContent = [a.source,a.date,a.pays,a.theme].join(" · ");
      card.append(info);
      try {
        const u = new URL(a.url);
        if (["https:","http:"].includes(u.protocol)) {
          const link = document.createElement("a");
          link.href = u.href; link.textContent = "Consulter la source";
          link.target = "_blank"; link.rel = "noopener noreferrer"; card.append(link);
        }
      } catch (_) {}
      list.append(card);
    }
  } catch (err) { status.textContent = err.message; }
});
