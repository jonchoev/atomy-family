"""Check that every product's Atomy link still loads. Exits 1 if any are broken."""
import json
import sys
import urllib.request
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"


def ok(url: str) -> bool:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (link checker)"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status < 400
    except Exception as e:  # noqa: BLE001
        print(f"  error: {e}")
        return False


def main() -> int:
    data = json.loads((SITE / "products.json").read_text(encoding="utf-8"))
    broken = []
    for p in data["products"]:
        if p.get("placeholder"):
            continue
        print(f"Checking {p['id']}: {p['atomyUrl']}")
        if not ok(p["atomyUrl"]):
            broken.append(f"- `{p['id']}`: {p['atomyUrl']}")
    if broken:
        Path("broken.md").write_text("These Atomy product links did not load:\n\n" + "\n".join(broken) + "\n", encoding="utf-8")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
