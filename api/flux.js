const feeds = [
 {nom:"BBC Afrique",url:"https://feeds.bbci.co.uk/afrique/rss.xml"},
 {nom:"ONU Info Afrique",url:"https://news.un.org/feed/subscribe/fr/news/region/africa/feed/rss.xml"}
];
export default async function handler(req,res) {
 if(req.method!=="GET") return res.status(405).json({error:"Méthode non autorisée"});
 const results=await Promise.all(feeds.map(async f=>{
  try {const r=await fetch(f.url,{signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error("HTTP "+r.status);
  const xml=await r.text();if(xml.length>3000000)throw Error("Flux trop volumineux");
  return {...f,xml};}catch(e){return {nom:f.nom,error:String(e.message)}}
 }));
 res.setHeader("Cache-Control","s-maxage=300");return res.status(200).json(results);
}
