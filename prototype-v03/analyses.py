"""Notes analytiques validées manuellement ; aucune conclusion automatique."""
import json
def init(c):
    c.execute("CREATE TABLE IF NOT EXISTS analyses (id INTEGER PRIMARY KEY, type TEXT NOT NULL, titre TEXT NOT NULL, contenu TEXT NOT NULL, sources TEXT NOT NULL, statut TEXT NOT NULL, date TEXT DEFAULT CURRENT_TIMESTAMP)")
def save(c, d):
    typ = d.get("type")
    if typ not in ("comparaison", "acteur", "relation", "scenario"):
        raise ValueError("Type invalide")
    titre = str(d.get("titre", "")).strip()
    contenu = d.get("contenu")
    sources = d.get("sources")
    statut = d.get("statut", "brouillon")
    if not titre or len(titre)>200 or not isinstance(contenu, dict) or not contenu or not isinstance(sources, list) or not sources or len(sources)>50 or statut not in ("brouillon","valide"):
        raise ValueError("Titre, contenu et références requis")
    for url in sources:
        from urllib.parse import urlparse
        if not isinstance(url,str) or urlparse(url).scheme not in ("http","https") or not urlparse(url).netloc:
            raise ValueError("Lien source invalide")
    if len(json.dumps(contenu,ensure_ascii=False))>12000:
        raise ValueError("Contenu trop long")
    c.execute("INSERT INTO analyses(type,titre,contenu,sources,statut) VALUES (?,?,?,?,?)",
              (typ,titre,json.dumps(contenu,ensure_ascii=False),json.dumps(sources),statut))
def read(c):
    out=[]
    for row in c.execute("SELECT * FROM analyses ORDER BY id DESC"):
        d=dict(row)
        d["contenu"]=json.loads(d["contenu"])
        d["sources"]=json.loads(d["sources"])
        out.append(d)
    return out
