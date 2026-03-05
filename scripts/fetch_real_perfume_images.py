#!/usr/bin/env python3
import html
import io
import json
import re
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path
import argparse

import requests
from PIL import Image, ImageChops, ImageFilter
import urllib3


ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "perfumes"
RAW_DIR = OUT_DIR / "raw"
MANIFEST_PATH = OUT_DIR / "sources.json"

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)
HEADERS = {"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"}
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

BLOCKED_DOMAINS = {
    "freepngimg.com",
    "vecteezy.com",
    "freepik.com",
    "pngwing.com",
    "pngpix.com",
    "dreamstime.com",
    "istockphoto.com",
    "shutterstock.com",
    "depositphotos.com",
}
BLOCKED_WORDS = {
    "mockup",
    "template",
    "ai-generated",
    "ai generated",
    "stock photo",
    "render",
    "clipart",
    "vector",
}
STOPWORDS = {
    "pour",
    "for",
    "the",
    "de",
    "eau",
    "parfum",
    "perfume",
    "women",
    "woman",
    "men",
    "man",
    "edp",
    "edt",
    "l",
}


def load_products():
    node_code = """
import { PRODUCTS } from './src/config/site.js';
console.log(JSON.stringify(PRODUCTS.map((p) => ({ id: p.id, brand: p.brand, name: p.name }))));
""".strip()
    result = subprocess.run(
        ["node", "--input-type=module", "-e", node_code],
        cwd=ROOT,
        text=True,
        capture_output=True,
        check=True,
    )
    return json.loads(result.stdout)


def search_bing_image_urls(query):
    url = (
        "https://www.bing.com/images/search?"
        + urllib.parse.urlencode({"q": query, "form": "HDRSC3", "first": 1})
    )
    resp = requests.get(url, headers=HEADERS, timeout=30)
    resp.raise_for_status()
    page = resp.text

    # Each image card stores metadata in attribute m="{...json...}"
    raw_m_blocks = re.findall(r'class="iusc"[^>]*\bm="([^"]+)"', page)
    results = []
    seen = set()
    for raw in raw_m_blocks:
        try:
            data = json.loads(html.unescape(raw))
        except json.JSONDecodeError:
            continue
        murl = data.get("murl")
        if not murl:
            continue
        if "bing.net/th?id=" in murl:
            continue
        if murl in seen:
            continue
        seen.add(murl)
        results.append(
            {
                "murl": murl,
                "cdnurl": (data.get("cdnurl") or ""),
                "turl": (data.get("turl") or ""),
                "title": (data.get("t") or ""),
                "desc": (data.get("desc") or ""),
                "purl": (data.get("purl") or ""),
            }
        )
    return results


def fetch_image_bytes(url):
    if not url:
        return None
    try:
        resp = requests.get(
            url,
            headers=HEADERS,
            timeout=(8, 10),
            allow_redirects=True,
            verify=False,
        )
    except requests.RequestException:
        return None
    if resp.status_code != 200:
        return None
    content_type = resp.headers.get("content-type", "")
    if "image" not in content_type:
        return None
    data = resp.content
    if len(data) < 10_000:
        return None
    return data


def normalize_text(value):
    value = value.lower().strip()
    value = re.sub(r"[^a-z0-9]+", " ", value)
    return re.sub(r"\s+", " ", value).strip()


def tokenize_brand_name(brand, name):
    base = normalize_text(f"{brand} {name}")
    tokens = [t for t in base.split() if len(t) > 1 and t not in STOPWORDS]
    if name:
        compact_name = re.sub(r"[^a-z0-9]+", "", normalize_text(name))
        if compact_name and compact_name not in tokens:
            tokens.append(compact_name)
    return sorted(set(tokens))


def score_candidate_metadata(candidate, brand, name):
    text = normalize_text(
        " ".join(
            [
                candidate.get("murl", ""),
                candidate.get("purl", ""),
                candidate.get("title", ""),
                candidate.get("desc", ""),
            ]
        )
    )
    domain = urllib.parse.urlparse(candidate.get("murl", "")).netloc.lower()
    tokens = tokenize_brand_name(brand, name)
    brand_tokens = [t for t in normalize_text(brand).split() if t and t not in STOPWORDS]
    name_tokens = [t for t in normalize_text(name).split() if t and t not in STOPWORDS]

    brand_hits = sum(1 for t in brand_tokens if t in text)
    name_hits = sum(1 for t in name_tokens if t in text)
    total_hits = sum(1 for t in tokens if t in text)

    score = total_hits * 2200 + brand_hits * 2400 + name_hits * 1800
    if any(bad in text for bad in BLOCKED_WORDS):
        score -= 7000
    if any(domain.endswith(d) for d in BLOCKED_DOMAINS):
        score -= 9000
    if "amazon" in domain or "walmart" in domain or "fragrance" in domain:
        score += 1200

    # Hard filter: avoid clearly unrelated assets.
    if brand_tokens and brand_hits == 0:
        return -10_000
    if name_tokens and name_hits == 0:
        return -10_000
    return score


def pick_best_candidate(candidates, brand, name):
    best = None
    best_score = -1
    checked = 0
    ranked = sorted(
        candidates,
        key=lambda c: score_candidate_metadata(c, brand, name),
        reverse=True,
    )
    for cand in ranked:
        if checked >= 18:
            break
        checked += 1
        meta_score = score_candidate_metadata(cand, brand, name)
        if meta_score < 0:
            continue

        for source_url in [cand.get("murl", ""), cand.get("cdnurl", ""), cand.get("turl", "")]:
            data = fetch_image_bytes(source_url)
            if not data:
                continue
            try:
                img = Image.open(io.BytesIO(data))
                img.load()
            except Exception:
                continue
            w, h = img.size
            if min(w, h) < 180:
                continue
            has_alpha = "A" in img.getbands()
            score = meta_score + min(w, h) + (1200 if h > w else 0) + (700 if has_alpha else 0)
            if source_url == cand.get("turl", ""):
                score -= 500
            if score > best_score:
                best_score = score
                best = {
                    "url": source_url,
                    "bytes": data,
                    "width": w,
                    "height": h,
                    "title": cand.get("title", ""),
                    "page_url": cand.get("purl", ""),
                }
            break
    return best


def auto_remove_plain_bg(img):
    """Lightweight background removal for near-uniform backgrounds."""
    if img.mode != "RGBA":
        img = img.convert("RGBA")
    w, h = img.size
    if w < 8 or h < 8:
        return img

    corners = [
        img.getpixel((0, 0)),
        img.getpixel((w - 1, 0)),
        img.getpixel((0, h - 1)),
        img.getpixel((w - 1, h - 1)),
    ]
    avg = tuple(sum(c[i] for c in corners) // 4 for i in range(4))
    # If background corners are not similar, skip.
    if max(abs(corners[0][i] - corners[-1][i]) for i in range(3)) > 28:
        return img

    px = img.load()
    threshold = 34
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if (
                abs(r - avg[0]) < threshold
                and abs(g - avg[1]) < threshold
                and abs(b - avg[2]) < threshold
            ):
                px[x, y] = (r, g, b, 0)
    return img


def trim_alpha(img):
    if img.mode != "RGBA":
        img = img.convert("RGBA")
    alpha = img.getchannel("A")
    bbox = alpha.getbbox()
    return img.crop(bbox) if bbox else img


def make_background(width, height):
    top = (247, 245, 240)
    bottom = (234, 230, 220)
    bg = Image.new("RGB", (width, height), top)
    px = bg.load()
    for y in range(height):
        t = y / max(height - 1, 1)
        r = int(top[0] + (bottom[0] - top[0]) * t)
        g = int(top[1] + (bottom[1] - top[1]) * t)
        b = int(top[2] + (bottom[2] - top[2]) * t)
        for x in range(width):
            px[x, y] = (r, g, b)
    return bg


def normalize_to_card(raw_bytes, out_path):
    img = Image.open(io.BytesIO(raw_bytes)).convert("RGBA")
    if "A" not in img.getbands() or ImageChops.invert(img.getchannel("A")).getbbox() is None:
        img = auto_remove_plain_bg(img)
    img = trim_alpha(img)

    canvas_w, canvas_h = 900, 1200
    max_w, max_h = 560, 860

    scale = min(max_w / img.width, max_h / img.height, 1.0)
    new_size = (max(1, int(img.width * scale)), max(1, int(img.height * scale)))
    img = img.resize(new_size, Image.Resampling.LANCZOS)

    bg = make_background(canvas_w, canvas_h).convert("RGBA")

    x = (canvas_w - img.width) // 2
    y = int(canvas_h * 0.53 - img.height * 0.5)

    shadow = Image.new("RGBA", bg.size, (0, 0, 0, 0))
    shadow_mask = img.getchannel("A").point(lambda p: int(p * 0.35))
    shadow.paste((15, 15, 18, 220), (x + 10, y + 18), shadow_mask)
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))

    composed = Image.alpha_composite(bg, shadow)
    composed.paste(img, (x, y), img)
    composed.convert("RGB").save(out_path, format="WEBP", quality=90, method=6)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--missing-only",
        action="store_true",
        help="Only fetch products that do not have a local normalized image yet.",
    )
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)

    products = load_products()
    if MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        if not isinstance(manifest, dict) or "items" not in manifest:
            manifest = {"generated_at": int(time.time()), "items": {}}
    else:
        manifest = {"generated_at": int(time.time()), "items": {}}

    total = len(products)
    ok = 0
    failed = []

    for i, p in enumerate(products, start=1):
        pid = p["id"]
        brand = p["brand"]
        name = p["name"]
        out_path = OUT_DIR / f"{pid}.webp"
        if args.missing_only and out_path.exists() and pid in manifest.get("items", {}):
            ok += 1
            print(f"[{i}/{total}] {brand} - {name} -> SKIP")
            continue

        query = (
            f"{brand} {name} perfume bottle "
            "-mockup -template -vector -clipart -ai-generated -stock"
        )
        print(f"[{i}/{total}] {brand} - {name}")

        try:
            candidates = search_bing_image_urls(query)
            best = pick_best_candidate(candidates, brand, name)
            if not best:
                raise RuntimeError("no candidate image")

            raw_path = RAW_DIR / f"{pid}.bin"
            raw_path.write_bytes(best["bytes"])

            normalize_to_card(best["bytes"], out_path)

            manifest["items"][pid] = {
                "brand": brand,
                "name": name,
                "query": query,
                "source_url": best["url"],
                "source_page": best.get("page_url", ""),
                "source_title": best.get("title", ""),
                "raw_file": str(raw_path.relative_to(ROOT)).replace("\\", "/"),
                "image_file": str(out_path.relative_to(ROOT)).replace("\\", "/"),
            }
            ok += 1
        except Exception as exc:
            failed.append({"id": pid, "brand": brand, "name": name, "error": str(exc)})
            print(f"  -> FAILED: {exc}")

        # polite delay to avoid rate-limits
        time.sleep(0.45)

    manifest["generated_at"] = int(time.time())
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"done: {ok}/{total}")
    if failed:
        fail_path = OUT_DIR / "failed.json"
        fail_path.write_text(json.dumps(failed, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"failed list: {fail_path}")

    return 0 if ok == total else 2


if __name__ == "__main__":
    sys.exit(main())
