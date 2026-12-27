"use strict";
const $=id=>document.getElementById(id);
const key="geodjibouti-prototype-v1";
function newId(){return globalThis.crypto?.randomUUID?.() || "local-"+Date.now()+"-"+Math.random().toString(36).slice(2);}
const demo={sources:[{id:"s1",nom:"Source démo A",url:"https://example.org/"},{id:"s2",nom:"Source démo B",url:"https://example.com/"}],pubs:[{id:"p1",titre:"Exemple : coopération portuaire",source:"s1",url:"https://example.org/",pays:"Djibouti",theme:"Commerce",date:"2026-01-01",event:"demo-port",resume:"Publication fictive pour tester la comparaison."},{id:"p2",titre:"Exemple : partenariat régional",source:"s2",url:"https://example.com/",pays:"Djibouti",theme:"Commerce",date:"2026-01-02",event:"demo-port",resume:"Deuxième publication fictive."}]};
let data;try{data=JSON.parse(localStorage.getItem(key))||demo;}catch{data=demo;}
function save(){try{localStorage.setItem(key,JSON.stringify(data));return true;}catch{$("status").textContent="Stockage local indisponible : modifications non conservées.";return false;}}
function el(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;}
function safeUrl(s){try{const u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:null;}catch{return null;}}
function link(url,label){const a=el("a",label);const u=safeUrl(url);if(u){a.href=u;a.target="_blank";a.rel="noopener noreferrer";}return a;}
function options(id,values,all){const s=$(id),old=s.value;s.replaceChildren();if(all)s.append(new Option("Tous",""));values.forEach(v=>s.append(new Option(v,v)));if([...s.options].some(o=>o.value===old))s.value=old;}
function render(){
const countries=[...new Set(data.pubs.map(p=>p.pays))].sort(),themes=[...new Set(data.pubs.map(p=>p.theme))].sort();
options("pays",countries,true);options("theme",themes,true);
$("sourceSelect").replaceChildren(...data.sources.map(s=>new Option(s.nom,s.id)));
options("event",[...new Set(data.pubs.map(p=>p.event))].sort(),false);
$("stats").replaceChildren(...[["Sources",data.sources.length],["Publications",data.pubs.length],["Événements",new Set(data.pubs.map(p=>p.event)).size]].map(([label,n])=>{const d=el("div",label+" : "+n);d.className="stat";return d;}));
$("sourceList").replaceChildren(...data.sources.map(s=>{const d=el("p");d.append(link(s.url,s.nom));return d;}));
filter();compare();
}
function publication(p){const d=el("article");d.className="item";d.append(el("h3",p.titre),el("p",p.pays+" · "+p.theme+" · "+p.date),link(p.url,data.sources.find(s=>s.id===p.source)?.nom||"Source"),el("p",p.resume||"Sans résumé"));return d;}
function filter(){const q=$("q").value.toLowerCase(),pays=$("pays").value,theme=$("theme").value;const list=data.pubs.filter(p=>(!pays||p.pays===pays)&&(!theme||p.theme===theme)&&[p.titre,p.pays,p.theme,p.resume].join(" ").toLowerCase().includes(q)).sort((a,b)=>b.date.localeCompare(a.date));$("results").replaceChildren(...(list.length?list.map(publication):[el("p","Aucun résultat.")]));}
function compare(){const list=data.pubs.filter(p=>p.event===$("event").value);$("comparison").replaceChildren(...(list.length?list.map(publication):[el("p","Aucun événement.")]));}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{["veille","sources","analyse"].forEach(id=>$(id).hidden=id!==b.dataset.view);});
["q","pays","theme"].forEach(id=>$(id).addEventListener("input",filter));$("event").onchange=compare;
$("sourceForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),url=safeUrl(f.get("url"));if(!url){$("status").textContent="URL HTTP(S) invalide.";return;}if(data.sources.some(s=>s.url===url)){$("status").textContent="Source déjà présente.";return;}data.sources.push({id:newId(),nom:f.get("nom").trim(),url});const ok=save();e.target.reset();render();$("status").textContent=ok?"Source enregistrée localement.":"Stockage indisponible.";};
$("pubForm").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),url=safeUrl(f.url);if(!url){$("status").textContent="URL HTTP(S) invalide.";return;}if(data.pubs.some(p=>p.url===url)){$("status").textContent="Publication déjà présente.";return;}data.pubs.push({...f,url,id:newId()});const ok=save();e.target.reset();render();$("status").textContent=ok?"Publication enregistrée localement.":"Stockage indisponible.";};
render();
