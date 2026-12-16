# brush-buddy: dependency check 2026-12-16 (hub hygiene round, untracked, do not commit)

Dependencies in this repo: AGP, the Gradle wrapper and GitHub Actions (no npm/SPM/CocoaPods deps).

- Gradle wrapper 9.9.3 -> 9.9.4 (released 2026-12-10): **PR #23**
  https://github.com/marijnvandevoorde/brush-buddy/pull/23 (off origin/main, assembleDebug passes
  locally; merge was blocked by auto mode, needs the user's OK). Doesn't touch fifteen-buddies/#22.
- AGP 9.5.3: latest. Actions checkout v7, setup-node v7, setup-java v6, fetch-metadata v3.1.0:
  latest.
- Not a dependency but worth a look: `compileSdk`/`targetSdk` = 36; API 37 is out (rilo
  compiles against 37.1). Play only requires 36 today.
- Dependabot alerts: 0 open, 0 dismissed. CI on private repos is currently billing-blocked.
