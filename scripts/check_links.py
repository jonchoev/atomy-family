"""Check that every product's Atomy link still loads. Exits 1 if any are broken."""
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"


def ok(url: str) -> bool:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (link checker)"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status < 400
    except urllib.error.HTTPError as e:
        # Atomy blocks some automated visitors with 403/429; only "page gone" counts as broken.
        print(f"  HTTP {e.code}")
        return e.code not in (404, 410)
    except Exception as e:  # noqa: BLE001
        print(f"  error: {e}")
        return False


def main() -> int:
    data = json.loads((SITE / "products.json").read_text(encoding="utf-8"))
    broken = []
    for p in data["products"]:
        if p.get("placeholder"):
            continue
        for country, url in p.get("links", {}).items():
            print(f"Checking {p['id']} ({country}): {url}")
            if not ok(url):
                broken.append(f"- `{p['id']}` ({country}): {url}")
    if broken:
        Path("broken.md").write_text("These Atomy product links did not load:\n\n" + "\n".join(broken) + "\n", encoding="utf-8")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
