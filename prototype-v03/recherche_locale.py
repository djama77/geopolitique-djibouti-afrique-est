"""Recherche locale V3 sur les articles collectés par le prototype 0.3."""
from datetime import date
from email.utils import parsedate_to_datetime

def search_articles(connection, query="", pays="", theme="", source="", debut="", fin=""):
    """Retourne les résultats et les dates non interprétables, sans appel réseau."""
    def parse(value):
        try:
            return date.fromisoformat(value[:10])
        except (ValueError, TypeError):
            try:
                return parsedate_to_datetime(value).date()
            except (ValueError, TypeError, OverflowError, AttributeError):
                return None
    start = parse(debut) if debut else None
    end = parse(fin) if fin else None
    if (debut and not start) or (fin and not end) or (start and end and start > end):
        raise ValueError("Période invalide (format AAAA-MM-JJ)")
    rows = connection.execute("SELECT * FROM articles").fetchall()
    results, unknown = [], 0
    for row in rows:
        item = dict(row)
        haystack = " ".join(str(item.get(k) or "") for k in ("titre", "resume", "event")).casefold()
        if query.casefold() not in haystack:
            continue
        if any(v and v.casefold() != str(item.get(k) or "").casefold()
               for k, v in (("pays", pays), ("theme", theme), ("source", source))):
            continue
        published = parse(item.get("date"))
        if not published:
            unknown += 1
            if start or end:
                continue
        elif (start and published < start) or (end and published > end):
            continue
        results.append(item)
    results.sort(key=lambda x: (parse(x.get("date")) or date.min, x.get("titre") or ""), reverse=True)
    return {"results": results, "dates_non_interpretables": unknown,
            "portee": "Corpus local uniquement ; aucune recherche web en direct."}
