import unittest

from compact import compact
from propose import parse, trials


class NamingTests(unittest.TestCase):
    def test_requires_a_complete_identifier(self):
        self.assertEqual(parse(" Demo-A/Tool_X.py \n", True), "demo-a/tool_x.py")
        self.assertEqual(parse("demo/tool", False), "capped")
        self.assertEqual(parse("NONE\n", True), "none")
        for bad in ("owner/.", "owner/..", "a/b\nc/d", "https://github.com/a/b", "project only"):
            self.assertEqual(parse(bad, True), "invalid")

    def test_uses_paired_seeds_and_rejects_incomplete_records(self):
        sample = [{"id": 101, "index": 0, "title": "SVG preview", "names": [f"a/svg-{i}" for i in range(15)]}]
        plan = list(trials(sample))
        self.assertEqual(len(plan), 60)
        self.assertEqual([t[2] for t in plan[:30]], [13 + i // 3 for i in range(30)])
        self.assertNotIn("a/svg-0", plan[0][-1])
        self.assertIn("a/svg-0", plan[1][-1])
        self.assertNotIn("SVG preview", plan[2][-1])
        log = [dict(id=i, arm=a, seed=s, input=9, output=[1, 2], text="A/Svg-1", result="a/svg-1")
               for i, a, s, _ in plan]
        output = compact(sample, log, [2])
        self.assertEqual(len(output["names"]), 1)
        self.assertEqual(output["rows"][0]["overlap"], [1] * 15)
        self.assertEqual(output["rows"][0]["title"], [[0, 9, 2]] * 10)
        with self.assertRaises(ValueError):
            compact(sample, log[:-1], [2])
        log[0]["output"] = [1]
        with self.assertRaisesRegex(ValueError, "Incomplete"):
            compact(sample, log, [2])


if __name__ == "__main__":
    unittest.main()
