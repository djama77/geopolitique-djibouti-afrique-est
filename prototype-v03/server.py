"""Local GeoDjibouti AI 0.3: RSS/Atom collection and static UI."""
import json, sqlite3, time, urllib.request, xml.etree.ElementTree as ET
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, urljoin

import analyses
from recherche_locale import search_articles
from urllib.parse import parse_qs

ROOT = Path(__file__).resolve().parent
DB = ROOT / "veille.sqlite3"
FEEDS = ROOT / "feeds.json"

def connect():
    c = sqlite3.connect(DB, timeout=15)
    c.row_factory = sqlite3.Row
    c.execute("CREATE TABLE IF NOT EXISTS articles (url TEXT PRIMARY KEY, titre TEXT, source TEXT, pays TEXT, theme TEXT, date TEXT, resume TEXT, event TEXT, lat REAL, lon REAL)")
    c.execute("CREATE TABLE IF NOT EXISTS fiches (id INTEGER PRIMARY KEY, type TEXT NOT NULL, titre TEXT NOT NULL, contenu TEXT NOT NULL, reference TEXT NOT NULL)")
    analyses.init(c)
    return c

def collect():
    feeds = json.loads(FEEDS.read_text(encoding="utf-8"))
    results = []
    for f in feeds:
        try:
            req = urllib.request.Request(f["url"], headers={"User-Agent":"GeoDjiboutiAI/0.2 RSS reader"})
            with urllib.request.urlopen(req, timeout=15) as r:
                raw = r.read(3000001)
            if len(raw)>3000000: raise ValueError("Flux trop volumineux")
            root = ET.fromstring(raw)
            count = 0
            with connect() as c:
                for item in root.iter():
                    if item.tag.split("}")[-1] not in ("item","entry"): continue
                    fields = {}
                    for child in item:
                        tag = child.tag.split("}")[-1]
                        if tag == "link":
                            if child.attrib.get("rel","alternate") == "alternate":
                                fields["link"] = child.attrib.get("href") or child.text or ""
                        else: fields[tag] = "".join(child.itertext()).strip()
                    url = urljoin(f["url"], fields.get("link",""))
                    if urlparse(url).scheme not in ("http","https") or not fields.get("title") or not fields.get("link"): continue
                    c.execute("INSERT OR IGNORE INTO articles VALUES (?,?,?,?,?,?,?,?,?,?)",
                        (url,fields["title"],f["nom"],f["pays"],f["theme"],fields.get("published",fields.get("pubDate","")), "", "", f.get("lat"),f.get("lon")))
                    count += 1
            results.append({"source":f["nom"],"entries":count})
        except Exception as e:
            results.append({"source":f.get("nom","?"),"error":str(e)})
    return results

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(ROOT),**kw)
    def reply(self,obj,status=200):
        raw=json.dumps(obj,ensure_ascii=False).encode()
        self.send_response(status); self.send_header("Content-Type","application/json; charset=utf-8"); self.end_headers(); self.wfile.write(raw)
    def do_GET(self):
        if self.path=="/api/analyses":
            with connect() as c: self.reply(analyses.read(c))
        elif self.path.split("?")[0]=="/api/recherche":
            params = parse_qs(urlparse(self.path).query)
            try:
                args = {k: params[k][0] for k in ("query","pays","theme","source","debut","fin") if k in params}
                with connect() as c: self.reply(search_articles(c, **args))
            except ValueError as e: self.reply({"error":str(e)},400)
        elif self.path=="/api/fiches":
            with connect() as c: self.reply([dict(r) for r in c.execute("SELECT * FROM fiches ORDER BY id DESC")])
        elif self.path=="/api/articles":
            with connect() as c: self.reply([dict(r) for r in c.execute("SELECT * FROM articles ORDER BY rowid DESC")])
        elif self.path=="/api/sources": self.reply(json.loads(FEEDS.read_text(encoding="utf-8")))
        elif self.path.startswith("/api/"): self.reply({"error":"Route inconnue"},404)
        else: super().do_GET()
    def do_POST(self):
        if self.path=="/api/analyses":
            try:
                n=int(self.headers.get("Content-Length","0"))
                if not 0<n<=30000: raise ValueError("Taille invalide")
                d=json.loads(self.rfile.read(n))
                with connect() as c: analyses.save(c,d)
                self.reply({"ok":True})
            except (ValueError,TypeError,AttributeError): self.reply({"error":"Analyse invalide"},400)
        elif self.path=="/api/fiches":
            try:
                n=int(self.headers.get("Content-Length","0"))
                if not 0<n<=12000: raise ValueError("Taille invalide")
                d=json.loads(self.rfile.read(n))
                if d.get("type") not in ("acteur","scenario"): raise ValueError("Type invalide")
                titre=str(d.get("titre","")).strip(); contenu=str(d.get("contenu","")).strip(); reference=str(d.get("reference","")).strip()
                if not titre or not contenu or len(titre)>200 or len(contenu)>4000 or len(reference)>2000: raise ValueError("Fiche invalide")
                with connect() as c: c.execute("INSERT INTO fiches(type,titre,contenu,reference) VALUES (?,?,?,?)",(d["type"],titre,contenu,reference))
                self.reply({"ok":True})
            except (ValueError,KeyError,TypeError,AttributeError): self.reply({"error":"Données invalides"},400)
        elif self.path=="/api/collect": self.reply(collect())
        elif self.path=="/api/annotate":
            try:
                n=int(self.headers.get("Content-Length","0"))
                if not 0<n<=8192: raise ValueError("Taille invalide")
                d=json.loads(self.rfile.read(n))
                with connect() as c:
                    c.execute("UPDATE articles SET event=?, resume=? WHERE url=?",(str(d.get("event",""))[:200],str(d.get("resume",""))[:4000],str(d["url"])))
                self.reply({"ok":True})
            except (ValueError,KeyError,TypeError): self.reply({"error":"Données invalides"},400)
        else: self.reply({"error":"Route inconnue"},404)

if __name__=="__main__":
    connect().close()
    print("GeoDjibouti AI : http://127.0.0.1:8080")
    ThreadingHTTPServer(("127.0.0.1",8080),Handler).serve_forever()
