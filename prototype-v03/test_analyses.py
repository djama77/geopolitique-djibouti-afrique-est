import sqlite3
import unittest
import analyses

class AnalyseTest(unittest.TestCase):
    def setUp(self):
        self.c=sqlite3.connect(":memory:")
        self.c.row_factory=sqlite3.Row
        analyses.init(self.c)
    def tearDown(self):
        self.c.close()
    def test_roundtrip(self):
        analyses.save(self.c, {"type":"scenario","titre":"Continuité","contenu":{"Horizon":"Un an"},"sources":["https://example.org/article"],"statut":"brouillon"})
        self.assertEqual(analyses.read(self.c)[0]["contenu"]["Horizon"],"Un an")
    def test_missing_sources(self):
        with self.assertRaises(ValueError):
            analyses.save(self.c, {"type":"acteur","titre":"A","contenu":{"Identité":"A"},"sources":[]})
    def test_invalid_url(self):
        with self.assertRaises(ValueError):
            analyses.save(self.c, {"type":"acteur","titre":"A","contenu":{"Identité":"A"},"sources":["file:///tmp/a"]})
if __name__=="__main__":
    unittest.main()
