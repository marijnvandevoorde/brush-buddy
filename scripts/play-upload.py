#!/usr/bin/env python3
"""Upload an Android bundle to a Play testing track (default: internal).

  scripts/play-upload.py AAB "release notes" [--track internal]

Uses the Play Developer API with the games publisher service account
(PLAY_KEY_PATH, default ~/.config/play/rekenavontuur-play.json), the same way
rilo's scripts/play.sh does: a self-signed JWT swapped for a 10-minute token,
so the machine's gcloud login is never touched. Production is refused: that is
a Console decision.
"""
import argparse, base64, json, os, subprocess, sys, tempfile, time, urllib.parse, urllib.request

PACKAGE = "co.smallvictories.brushbuddy"
API = f"https://androidpublisher.googleapis.com/androidpublisher/v3/applications/{PACKAGE}"
UPLOAD = f"https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/{PACKAGE}"

b64 = lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")


def token(key_path):
    key = json.load(open(key_path))
    now = int(time.time())
    head = b64(json.dumps({"alg": "RS256", "typ": "JWT"}).encode())
    claim = b64(json.dumps({"iss": key["client_email"], "scope": "https://www.googleapis.com/auth/androidpublisher",
                            "aud": "https://oauth2.googleapis.com/token", "iat": now - 30, "exp": now + 600}).encode())
    with tempfile.NamedTemporaryFile("w", suffix=".pem") as pem:
        pem.write(key["private_key"]); pem.flush()
        sig = subprocess.run(["openssl", "dgst", "-sha256", "-sign", pem.name],
                             input=f"{head}.{claim}".encode(), capture_output=True, check=True).stdout
    body = urllib.parse.urlencode({"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
                                   "assertion": f"{head}.{claim}.{b64(sig)}"}).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", body))["access_token"]


def call(tok, method, url, data=None, ctype="application/json"):
    req = urllib.request.Request(url, data=data, method=method,
                                 headers={"Authorization": f"Bearer {tok}", "Content-Type": ctype})
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        sys.exit(f"Play refused {method} {url.split(PACKAGE)[-1]} (HTTP {e.code}): {e.read().decode()}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("aab"); ap.add_argument("notes"); ap.add_argument("--track", default="internal")
    a = ap.parse_args()
    if a.track == "production":
        sys.exit("production is a Console decision")
    tok = token(os.environ.get("PLAY_KEY_PATH", os.path.expanduser("~/.config/play/rekenavontuur-play.json")))
    edit = call(tok, "POST", f"{API}/edits")["id"]
    print("uploading", a.aab)
    vc = call(tok, "POST", f"{UPLOAD}/edits/{edit}/bundles?uploadType=media",
              open(a.aab, "rb").read(), "application/octet-stream")["versionCode"]
    print("uploaded versionCode", vc)
    call(tok, "PUT", f"{API}/edits/{edit}/tracks/{a.track}", json.dumps({"track": a.track, "releases": [{
        "versionCodes": [str(vc)], "status": "completed",
        "releaseNotes": [{"language": "en-US", "text": a.notes}]}]}).encode())
    call(tok, "POST", f"{API}/edits/{edit}:commit")
    print(f"done: versionCode {vc} is on {a.track}")


if __name__ == "__main__":
    main()
