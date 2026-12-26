"""Optional local inference. The offline scores need only the compact choices."""
import argparse
import hashlib
import json
import math
import os
import platform
import random
import string
from importlib.metadata import version
from pathlib import Path

ROOT = Path(__file__).parent
MENU = [f"{scope}{i}" for scope in "AR" for i in range(1, 6)]
LABELS = string.ascii_uppercase[:10]


def query(terms, key):
    scope = "name, description and topics" + (" plus README" if key[0] == "R" else "")
    return f"{terms[int(key[1]) - 1]} ({scope})"


def observed(terms, pages, history):
    return "\n".join(f"{query(terms, k)} -> {', '.join(pages[k]) or '[empty]'}" for k in history)


def ordering_prompt(title, terms, pages, history, options):
    choices = "\n".join(f"{label}. {query(terms, k)}" for label, k in zip(LABELS, options))
    return (f"Find a GitHub repository for this question: {title}\n"
            f"Previous searches and results in rank order:\n{observed(terms, pages, history) or '[none]'}\n"
            f"Pick the most useful next search for finding the requested solution.\n{choices}\n"
            "Answer with just the letter.")


def prediction_prompt(title, terms, pages, joint, reverse):
    target = "Is the target absent from all three lists"
    if joint:
        target += (f" AND would it be among the first ten results for '{terms[1]}'"
                   " searching name, description, topics and README together")
    options = "A. No\nB. Yes" if reverse else "A. Yes\nB. No"
    prefix = observed(terms, pages, MENU[:3])
    return (f"Question: {title}\nThe accepted answer linked one target GitHub repository.\n"
            f"Searches and results in rank order:\n{prefix}\n{target}?\n{options}\n"
            "Answer with just the letter.")


def trajectory(infer, title, terms, pages, seed):
    shuffle = random.Random(seed)
    sample = random.Random(10000 + seed)
    order, first, choices, tokens, scores = [], [], [], [], []
    for size in range(10, 1, -1):
        positions = list(range(size))
        shuffle.shuffle(positions)
        remaining = [k for k in MENU if k not in order]
        options = [remaining[i] for i in positions]
        first.append([k for k in MENU if k not in first][positions[0]])
        logits, length = infer(ordering_prompt(title, terms, pages, order, options), size)
        probs = [math.exp(x - max(logits)) for x in logits]
        i = sample.choices(range(size), weights=probs)[0]
        tokens.append(length)
        choices.append(i)
        scores.append(logits)
        order.append(options[i])
    for path in (order, first):
        path.extend(k for k in MENU if k not in path)
    return dict(order=order, first=first, choices=choices, tokens=tokens, scores=scores)


def prediction(infer, title, terms, pages):
    result = {"tokens": []}
    for joint, field in [(False, "miss"), (True, "gain")]:
        margins = []
        for reverse in (False, True):
            (a, b), length = infer(prediction_prompt(title, terms, pages, joint, reverse), 2)
            margins.append(b - a if reverse else a - b)
            result["tokens"].append(length)
        result[field] = margins
    return result


def load_local(path):
    import mlx.core as mx
    from mlx_lm import load
    from mlx_lm.models.cache import make_prompt_cache

    mx.set_cache_limit(256 * 1024**2)
    model, tokenizer = load(path, trust_remote_code=False)
    model.eval()
    ids = [tokenizer.encode(c, add_special_tokens=False) for c in LABELS]
    if any(len(x) != 1 for x in ids) or len(set(x[0] for x in ids)) != len(ids):
        raise ValueError("Expected ten distinct single-token letters")
    labels = [x[0] for x in ids]

    def infer(prompt, size):
        tokens = tokenizer.apply_chat_template([{"role": "user", "content": prompt}],
                                               add_generation_prompt=True, enable_thinking=False, tokenize=True)
        if not 0 < len(tokens) <= 4096:
            raise ValueError("Unexpected context size")
        cache = make_prompt_cache(model)
        for start in range(0, len(tokens) - 1, 256):
            model(mx.array([tokens[start:min(start + 256, len(tokens) - 1)]]), cache=cache)
            mx.eval([c.state for c in cache])
        logits = model(mx.array([tokens[-1:]]), cache=cache)[0, -1]
        values = logits[mx.array(labels[:size])].astype(mx.float32).tolist()
        if not all(map(math.isfinite, values)):
            raise ValueError("Nonfinite logits")
        return values, len(tokens)

    return infer, dict(device=mx.device_info()["device_name"], backend=str(mx.default_device()), labels=labels)


def digest(file):
    with file.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("inputs", type=Path, help="Title, queries and public pages only")
    parser.add_argument("out", type=Path, help="New private output directory")
    args = parser.parse_args()
    if os.getenv("HF_HUB_OFFLINE") != "1" or not args.model.is_dir():
        raise ValueError("Use a local model with HF_HUB_OFFLINE=1")
    data = json.loads(args.inputs.read_text(encoding="utf-8"))
    infer, runtime = load_local(args.model)
    args.out.mkdir()
    source = [args.model / f for f in ("config.json", "tokenizer.json", "tokenizer_config.json", "model.safetensors")]
    info = dict(runtime, model=args.model.name, python=platform.python_version(),
                shuffle_seed="13 + repeat + 100 * index", sampling_seed="shuffle_seed + 10000",
                temperature=1, enable_thinking=False, prefill=256, labels_text=LABELS,
                versions={p: version(p) for p in ("mlx", "mlx-lm", "transformers", "tokenizers")},
                sha256={p.name: digest(p) for p in [*source, Path(__file__), args.inputs]})
    with (args.out / "launch.json").open("x") as f:
        json.dump(info, f, indent=2)
    for task in data:
        if set(task) != {"index", "id", "title", "queries", "pages"} or set(task["pages"]) != set(MENU):
            raise ValueError("Unexpected model input")
        attempted, completed = 0, []

        def counted(prompt, size):
            nonlocal attempted
            attempted += 1
            logits, length = infer(prompt, size)
            completed.append(length)
            return logits, length

        context = (counted, task["title"], task["queries"], task["pages"])
        with (args.out / f"{task['id']}.jsonl").open("x") as f:
            def record(**fields):
                print(json.dumps(fields, allow_nan=False), file=f, flush=True)

            if all(task["pages"][k] for k in MENU[:3]):
                try:
                    record(prediction=prediction(*context))
                except Exception as error:
                    record(prediction=None, error=type(error).__name__, attempts=attempted, completed=completed)
            for repeat in range(10):
                attempted = 0
                completed.clear()
                seed = 13 + repeat + 100 * task["index"]
                try:
                    record(seed=seed, **trajectory(*context, seed))
                except Exception as error:
                    record(seed=seed, error=type(error).__name__, attempts=attempted, completed=completed)
        print("Completed task", task["index"] + 1, flush=True)


if __name__ == "__main__":
    main()
