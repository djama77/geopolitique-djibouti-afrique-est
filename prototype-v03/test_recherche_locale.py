import sqlite3
import unittest
from recherche_locale import search_articles

class RechercheTest(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.row_factory = sqlite3.Row
        self.db.execute("CREATE TABLE articles (titre TEXT, resume TEXT, event TEXT, pays TEXT, theme TEXT, source TEXT, date TEXT)")
        self.db.executemany("INSERT INTO articles VALUES (?,?,?,?,?,?,?)", [
            ("Port de Djibouti","","","Djibouti","Ports","A","2026-12-20"),
            ("Énergie","","","Éthiopie","Énergie","B","inconnue")])
    def tearDown(self):
        self.db.close()
    def test_filter(self):
        r = search_articles(self.db, query="djibouti", pays="Djibouti", debut="2026-12-01", fin="2026-12-31")
        self.assertEqual(len(r["results"]), 1)
    def test_unknown(self):
        r = search_articles(self.db, debut="2026-01-01")
        self.assertEqual(r["dates_non_interpretables"], 1)
        self.assertEqual(len(r["results"]), 1)
    def test_invalid(self):
        with self.assertRaises(ValueError):
            search_articles(self.db, debut="2026-12-31", fin="2026-01-01")

if __name__ == "__main__":
    unittest.main()
