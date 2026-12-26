"""Offline controls for the optional selector. No model libraries required."""
import copy
import unittest

from compact import compact
from model import MENU, ordering_prompt, prediction, trajectory

TERMS = ["table plot", "plot lines", "chart axes", "axis labels", "plot points"]
PAGES = {key: ["example/" + key.lower()] for key in MENU}
TITLE = "How can I plot these points?"


def logits(prompt, size):
    return list(range(size)), len(prompt)


class MenuTest(unittest.TestCase):
    def test_binary_prompts_hide_future_pages_and_balance_letter_bias(self):
        def biased(prompt, size):
            self.assertEqual(size, 2)
            return ([5, 3] if "A. Yes" in prompt else [4, 3]), len(prompt)

        result = prediction(biased, TITLE, TERMS, PAGES)
        self.assertEqual(result["gain"], [2, -1])
        prefix = {key: PAGES[key] for key in MENU[:3]}
        self.assertEqual(result, prediction(biased, TITLE, TERMS[:3], prefix))
        options = [key for key in MENU if key != "A1"]
        prompt = ordering_prompt(TITLE, TERMS, {"A1": PAGES["A1"]}, ["A1"], options)
        self.assertIn(PAGES["A1"][0], prompt)
        self.assertNotIn(PAGES["A2"][0], prompt)

    def test_converter_replays_random_choices_and_rejects_duplicate_starts(self):
        task = dict(title=TITLE, queries=TERMS, pages=PAGES, index=0)
        rows = [dict(prediction=prediction(logits, TITLE, TERMS, PAGES))]
        for seed in range(13, 23):
            rows.append(dict(seed=seed, **trajectory(logits, TITLE, TERMS, PAGES, seed)))
        orders, pred = compact(task, copy.deepcopy(rows))
        self.assertEqual(len(orders), 10)
        self.assertEqual(pred, rows[0]["prediction"])
        for r in rows[1:]:
            self.assertCountEqual(r["order"], MENU)
            self.assertCountEqual(r["first"], MENU)
        swapped = copy.deepcopy(rows)
        swapped[1]["seed"] = swapped[2]["seed"]
        with self.assertRaisesRegex(ValueError, "trajectory"):
            compact(task, swapped)
        changed = copy.deepcopy(rows)
        changed[2]["order"].reverse()
        with self.assertRaisesRegex(ValueError, "Order"):
            compact(task, changed)

    def test_partial_error_retains_counts_and_is_never_an_empty_search(self):
        task = dict(title=TITLE, queries=TERMS, pages=PAGES, index=1)
        rows = [dict(prediction=None, error="NoResult", attempts=2, completed=[10])]
        rows += [dict(seed=seed, error="NoResult", attempts=1, completed=[]) for seed in range(113, 123)]
        orders, pred = compact(task, rows)
        self.assertEqual(pred["attempts"], 2)
        self.assertEqual(pred["completed"], [10])
        self.assertEqual(orders[0]["seed"], 113)


if __name__ == "__main__":
    unittest.main()
