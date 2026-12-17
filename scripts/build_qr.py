"""Generate a QR code for every product, plus a printable sheet.

Each QR code points at this site's product page (not straight at Atomy),
so if Atomy changes a link we fix products.json and printed codes keep working.

Usage: python scripts/build_qr.py
"""
import html
import json
from pathlib import Path

import segno

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
QR_DIR = SITE / "qr"


def main() -> None:
    data = json.loads((SITE / "products.json").read_text(encoding="utf-8"))
    base = data["settings"]["siteUrl"].rstrip("/")
    QR_DIR.mkdir(exist_ok=True)

    cards = []
    for p in data["products"]:
        url = f"{base}/p/?id={p['id']}"
        qr = segno.make(url, error="m")
        qr.save(QR_DIR / f"{p['id']}.svg", scale=8, border=2)
        qr.save(QR_DIR / f"{p['id']}.png", scale=12, border=2)
        name_en = html.escape(p["name"].get("en", p["id"]))
        name_ko = html.escape(p["name"].get("ko", ""))
        cards.append(
            f'<figure><img src="{p["id"]}.svg" alt="QR code for {name_en}">'
            f"<figcaption><b>{name_ko}</b><br>{name_en}</figcaption></figure>"
        )
        print(f"{p['id']}: {url}")

    # Sign-up QR code: always points at /join/, whose sponsor number lives in join.json.
    join_url = f"{base}/join/"
    jq = segno.make(join_url, error="m")
    jq.save(QR_DIR / "join.svg", scale=8, border=2)
    jq.save(QR_DIR / "join.png", scale=12, border=2)
    cards.insert(0, '<figure><img src="join.svg" alt="Sign-up QR code"><figcaption><b>회원가입</b><br>Sign up</figcaption></figure>')
    print(f"join: {join_url}")

    (QR_DIR / "index.html").write_text(
        """<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Printable QR codes</title>
<style>
body{font-family:-apple-system,system-ui,sans-serif;margin:24px}
.sheet{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px}
figure{margin:0;text-align:center;break-inside:avoid;border:1px dashed #ccc;padding:12px;border-radius:8px}
img{width:100%;max-width:180px}
@media print{h1,p{display:none}figure{border-color:#eee}}
</style></head><body>
<h1>Product QR codes</h1><p>Print this page, or right-click a code to save it. PNG files are in this folder too.</p>
<div class="sheet">""" + "\n".join(cards) + "</div></body></html>",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
