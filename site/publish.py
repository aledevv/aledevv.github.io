"""Builds the site and puts it in the root of the repository, where GitHub Pages reads it.

Run it after every change, then commit and push to main.
"""
import shutil
import subprocess
from pathlib import Path

SITE = Path(__file__).resolve().parent
ROOT = SITE.parent
OUT = SITE / "out"
KEEP = {".git", "site", "files", "images"}  # never replaced by the build

shutil.rmtree(OUT, ignore_errors=True)
for attempt in range(2):  # the fonts are downloaded, and that can fail once
    if subprocess.run("npx next build", shell=True, cwd=SITE).returncode == 0:
        break
else:
    raise SystemExit("The build failed, nothing was changed.")

for item in OUT.iterdir():
    target = ROOT / item.name
    if item.name in KEEP:
        raise SystemExit(f"{item.name} would replace a folder of the repository.")
    if target.is_dir():
        shutil.rmtree(target)
    if item.is_dir():
        shutil.copytree(item, target)
    else:
        shutil.copy2(item, target)

(ROOT / ".nojekyll").touch()  # or Pages would skip the _next folder
(ROOT / "files").mkdir(exist_ok=True)
shutil.copy2(OUT / "Alessandro_De_Vidi_CV.pdf", ROOT / "files" / "cv_eng.pdf")  # the CV link of the old site
print("Ready: commit and push to main.")
