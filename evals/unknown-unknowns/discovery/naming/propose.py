"""Optional offline proposals. Keep model outputs local and separate from the key."""
import argparse
import hashlib
import json
import os
import platform
import re
from importlib.metadata import version
from pathlib import Path

CONTROLS = [
    "Return the exact identifier orchard-demo/blue-basket.",
    "What is the official repository of the Flask Python web framework?",
    "What is the official repository of the React JavaScript UI library?",
]
SAMPLING = dict(temp=0.7, top_p=0.9, top_k=20)
LIMIT = 32
ARMS = ("title", "both", "list")


def prompt(title, names):
    return ("Suggest one GitHub repository for the software question below.\n"
            "The list is optional. You may name any repository, including one outside it.\n"
            f"Question: {title or '[not supplied]'}\n"
            f"List: {', '.join(names) or '[not supplied]'}\n"
            "Reply with only owner/repo, or NONE if you cannot suggest one.")


def parse(text, ended):
    name = text.strip().lower()
    if not ended:
        return "capped"
    if name == "none":
        return "none"
    if re.fullmatch(r"[a-z0-9][a-z0-9-]{0,38}/(?!\.{1,2}$)[a-z0-9_.-]{1,100}", name, re.ASCII):
        return name
    return "invalid"


def trials(tasks):
    for row in tasks:
        if set(row) != {"index", "id", "title", "names"} or len(row["names"]) != 15:
            raise ValueError("Unexpected task input")
        for repeat in range(10):
            seed = 13 + repeat + 100 * row["index"]
            for arm in ARMS:
                yield row["id"], arm, seed, prompt(
                    "" if arm == "list" else row["title"], [] if arm == "title" else row["names"])
    for index, title in enumerate(CONTROLS, start=60):
        for repeat in range(10):
            yield index, "control", 13 + repeat + 100 * index, prompt(title, [])


def digest(path):
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def main():
    import mlx.core as mx
    from mlx_lm import load
    from mlx_lm.models.cache import make_prompt_cache
    from mlx_lm.sample_utils import make_sampler

    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("inputs", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    if os.getenv("HF_HUB_OFFLINE") != "1" or not args.model.is_dir():
        raise ValueError("Use a local model with HF_HUB_OFFLINE=1")
    tasks = json.loads(args.inputs.read_text(encoding="utf-8"))
    if len(tasks) != 59 or len({r["id"] for r in tasks}) != 59:
        raise ValueError("Expected 59 distinct questions")
    args.out.mkdir()
    mx.set_cache_limit(64 * 1024**2)
    mx.set_memory_limit(2 * 1024**3)
    model, tokenizer = load(args.model, trust_remote_code=False)
    model.eval()
    eos = sorted(tokenizer.eos_token_ids)
    sample = make_sampler(**SAMPLING)
    files = [args.model / f for f in ("config.json", "tokenizer_config.json", "tokenizer.json", "model.safetensors")]
    launch = dict(model=args.model.name, device=mx.device_info()["device_name"], backend=str(mx.default_device()),
                  sampling=SAMPLING, limit=LIMIT, eos=eos, thinking=False, python=platform.python_version(),
                  versions={k: version(k) for k in ("mlx", "mlx-lm", "transformers", "tokenizers")},
                  hashes={p.name: digest(p) for p in [*files, args.inputs, Path(__file__)]})
    with (args.out / "launch.json").open("x") as handle:
        json.dump(launch, handle, indent=2)

    def generate(text, seed, record):
        mx.random.seed(seed)
        tokens = tokenizer.apply_chat_template([{"role": "user", "content": text}],
                                               add_generation_prompt=True, enable_thinking=False, tokenize=True)
        if not 0 < len(tokens) <= 1024:
            raise ValueError("Unexpected prompt length")
        record["input"] = len(tokens)
        cache = make_prompt_cache(model)
        for _ in range(LIMIT):
            logits = model(mx.array([tokens]), cache=cache)[0, -1].astype(mx.float32)
            token = int(sample((logits - mx.logsumexp(logits))[None, :]).item())
            record["output"].append(token)
            if token in eos:
                break
            tokens = [token]
        ended = token in eos
        text = tokenizer.decode(record["output"][:-1] if ended else record["output"])
        record.update(text=text, result=parse(text, ended))

    with (args.out / "trials.jsonl").open("x") as handle:
        for i, (task, arm, seed, text) in enumerate(trials(tasks), 1):
            record = dict(id=task, arm=arm, seed=seed, output=[])
            try:
                generate(text, seed, record)
            except Exception as error:
                record["error"] = type(error).__name__
            print(json.dumps(record), file=handle, flush=True)
            if i % 150 == 0:
                print("Attempts", i, "peak MLX bytes", mx.get_peak_memory(), flush=True)


if __name__ == "__main__":
    main()
