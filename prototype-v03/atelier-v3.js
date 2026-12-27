const schemas = {
 comparaison:["Faits corroborés","Déclarations attribuées","Interprétations","Divergences","Éléments non vérifiés","Indépendance des sources et limites"],
 acteur:["Identité","Intérêts déclarés","Hypothèses","Capacités et dépendances","Confiance et limites"],
 relation:["Acteur A","Acteur B","Nature et date de la relation","Preuves","Confiance et limites"],
 scenario:["Question","Horizon","Situation de référence","Hypothèses","Scénario","Déclencheurs","Conséquences","Indicateurs observables","Incertitudes","Révision"]
};
function fields(){
  const t=$("analyseType").value;
  $("champsAnalyse").replaceChildren(...schemas[t].map(k=>{
    const l=el("label",k+" ");const a=el("textarea");a.name=k;a.maxLength=1500;l.append(a);return l;
  }));
}
async function listAnalyses(){
 const data=await api("/api/analyses");
 $("analysesList").replaceChildren(...data.map(a=>{
   const d=el("article");d.append(el("h3",a.type+" : "+a.titre),el("small",a.statut+" · "+a.date));
   for(const [k,v] of Object.entries(a.contenu)) if(v) d.append(el("p",k+" : "+v));
   for(const u of a.sources){const p=el("p");p.append(link(u,u));d.append(p)}return d;
 }));
}
$("analyseType").onchange=fields;fields();
$("analyseForm").onsubmit=async e=>{
 e.preventDefault();const f=new FormData(e.target);const contenu={};
 for(const k of schemas[f.get("type")]) if(f.get(k)?.trim()) contenu[k]=f.get(k).trim();
 const payload={type:f.get("type"),titre:f.get("titre"),statut:f.get("statut"),sources:f.get("sources").split(/\n/).map(x=>x.trim()).filter(Boolean),contenu};
 try{await api("/api/analyses",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});e.target.reset();fields();await listAnalyses();$("analyseStatus").textContent="Analyse enregistrée."}catch(err){$("analyseStatus").textContent=err.message}
};
listAnalyses().catch(e=>$("analyseStatus").textContent=e.message);
