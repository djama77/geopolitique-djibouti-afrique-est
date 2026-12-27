const Parser = require('rss-parser');
const parser = new Parser({timeout: 8000});
const feeds = [
 {nom:'BBC Afrique',url:'https://feeds.bbci.co.uk/afrique/rss.xml'},
 {nom:'ONU Info Afrique',url:'https://news.un.org/feed/subscribe/fr/news/region/africa/feed/rss.xml'}
];
module.exports = async (req,res) => {
 if(req.method!=='GET') return res.status(405).json({error:'Méthode non autorisée'});
 const results=await Promise.all(feeds.map(async f=>{
  try {const feed=await parser.parseURL(f.url);return {source:f.nom,articles:(feed.items||[]).slice(0,35).filter(x=>x.link && /^https?:\/\//i.test(x.link)).map(x=>({titre:x.title||'',lien:x.link,date:x.isoDate||x.pubDate||''}))};}
  catch(e){return {source:f.nom,erreur:'Flux indisponible',articles:[]};}
 }));
 res.setHeader('Cache-Control','s-maxage=300, stale-while-revalidate=600');
 return res.status(200).json({collecte:new Date().toISOString(),results});
};