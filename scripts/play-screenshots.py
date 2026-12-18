#!/usr/bin/env python3
"""Replace the Play listing screenshots and full descriptions.

  scripts/play-screenshots.py            show what Play holds, change nothing
  scripts/play-screenshots.py --upload   replace phone, 7" and 10" screenshots,
                                         and the full description from store/play/listing-<lang>.md

Each listing language gets the shots in its own language where they exist
(<scene>_<lang>.png), else the English ones. --upload sends the change for
review straight away: without managed publishing on, Play refuses to hold it
(changesNotSentForReview). Run it when the release that shows this design goes out.
"""
import json, os, re, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from importlib import import_module
pu = import_module("play-upload")  # token() and call() from scripts/play-upload.py

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = ["ready", "brushing", "finale_dragon", "picker",   # Play takes at most 8 per device type
         "finale_mermaid", "streak", "finale_planet", "theme_ocean"]
TYPES = {"phoneScreenshots": "phone-portrait", "sevenInchScreenshots": "tablet-7-portrait",
         "tenInchScreenshots": "tablet-10-portrait"}


def description(short):
    md = open(f"{ROOT}/store/play/listing-{short}.md").read()
    text = re.search(r"## (?:Full description|Volledige beschrijving).*?\n```\n(.*?)\n```", md, re.S).group(1)
    out = []  # the files are wrapped at 80 columns; Play wants one line per paragraph or bullet
    for para in text.split("\n\n"):
        lines = []
        for l in para.split("\n"):
            if lines and not l.lstrip().startswith(("•", "-")): lines[-1] += " " + l.strip()
            else: lines.append(l.rstrip())
        out.append("\n".join(lines))
    return "\n\n".join(out)


def shot(folder, name, lang):
    p = f"{ROOT}/store/screenshots/android/{folder}/{name}_{lang}.png"
    return p if os.path.exists(p) else f"{ROOT}/store/screenshots/android/{folder}/{name}.png"


def main():
    upload = "--upload" in sys.argv
    tok = pu.token(os.environ.get("PLAY_KEY_PATH", os.path.expanduser("~/.config/play/rekenavontuur-play.json")))
    edit = pu.call(tok, "POST", f"{pu.API}/edits")["id"]
    langs = [l["language"] for l in pu.call(tok, "GET", f"{pu.API}/edits/{edit}/listings").get("listings", [])]
    for lang in langs:
        short = lang.split("-")[0]
        cur = pu.call(tok, "GET", f"{pu.API}/edits/{edit}/listings/{lang}")
        new = description(short)
        print(f"{lang:6} description: {'same' if cur.get('fullDescription') == new else 'differs'} ({len(cur.get('fullDescription',''))} -> {len(new)} chars)")
        if upload and cur.get("fullDescription") != new:
            pu.call(tok, "PATCH", f"{pu.API}/edits/{edit}/listings/{lang}", json.dumps({"fullDescription": new}).encode())
        for kind, folder in TYPES.items():
            have = pu.call(tok, "GET", f"{pu.API}/edits/{edit}/listings/{lang}/{kind}").get("images", [])
            files = [shot(folder, n, short) for n in SHOTS]
            print(f"{lang:6} {kind:22} Play has {len(have):2}; would upload {len(files)} ({'own language' if '_' + short in files[0] else 'English'})")
            if not upload:
                continue
            pu.call(tok, "DELETE", f"{pu.API}/edits/{edit}/listings/{lang}/{kind}")
            for f in files:
                pu.call(tok, "POST", f"{pu.UPLOAD}/edits/{edit}/listings/{lang}/{kind}?uploadType=media",
                        open(f, "rb").read(), "image/png")
    if upload:
        pu.call(tok, "POST", f"{pu.API}/edits/{edit}:commit")
        print("committed: sent for review")
    else:
        pu.call(tok, "DELETE", f"{pu.API}/edits/{edit}")
        print("dry run: nothing changed")


if __name__ == "__main__":
    main()
