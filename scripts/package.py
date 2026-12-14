"""Validate, pack, and re-open the single-plugin distribution. Run at repo root."""
import hashlib
import json
import re
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

import yaml

root = Path("plugins/motionforge")
dest = Path("dist")
dest.mkdir(exist_ok=True)
primary = json.loads((root/"plugin.json").read_text(encoding="utf8"))
assert primary["$schema"] == "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
ui = primary["extensions"]["com.openai"]["interface"]
assert len(ui["shortDescription"]) <= 30
assert (root/ui["logo"]).is_file()
for host in (".codex-plugin", ".claude-plugin"):
    host_meta = json.loads((root/host/"plugin.json").read_text(encoding="utf8"))
    assert all(primary[k] == host_meta[k] for k in ("name","version","description","author"))
for marketplace in (".agents/plugins/marketplace.json",".claude-plugin/marketplace.json"):
    market=json.loads(Path(marketplace).read_text(encoding="utf8"))
    assert market["name"]=="motionforge-local"
    path=market["plugins"][0]["source"]
    assert Path(path if isinstance(path,str) else path["path"])==root
skills=list((root/"skills").glob("*/SKILL.md"))
assert len(skills)==8
for p in skills:
    data=p.read_text(encoding="utf8")
    assert data.startswith("---\n")
    meta=yaml.safe_load(data.split("---\n")[1])
    assert meta["name"]==p.parent.name and isinstance(meta["description"],str) and meta["description"]
for p in root.rglob("*.md"):
    for link in re.findall(r"\]\(([^)]+)\)",p.read_text(encoding="utf8")):
        if "://" not in link:
            target=(p.parent/link).resolve()
            assert target.is_relative_to(root.resolve()) and target.is_file(),(p,link)
files=sorted(p for p in root.rglob("*") if p.is_file())
for p in files:
    assert not p.is_symlink()
    assert not set(p.parts).intersection({"node_modules","__pycache__","out",".cache",".env","recordings"})
    assert p.suffix in {".tsx",".mjs",".py",".md",".svg",".json"} or p.name==".gitignore",p
    if p.suffix==".json":json.loads(p.read_text(encoding="utf8"))
archive=dest/"motionforge.zip"
with ZipFile(archive,"w",ZIP_DEFLATED,compresslevel=9) as z:
    for p in files:z.write(p,p.relative_to(root.parent))
with ZipFile(archive) as z:
    assert not z.testzip()
    assert len(z.namelist())==len(files)
    for p in files:
        assert z.read(p.relative_to(root.parent).as_posix())==p.read_bytes()
digest=hashlib.sha256(archive.read_bytes()).hexdigest()
(dest/"motionforge.zip.sha256").write_text(f"{digest}  motionforge.zip\n")
print(f"Verified {len(files)} files, {len(skills)} skills. SHA-256 {digest}")
