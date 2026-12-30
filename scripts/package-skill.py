#!/usr/bin/env python3
"""Build a reproducible offline Agent Skill ZIP for Propagand.ai — The 350K Method."""
import argparse
import hashlib
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
# Explicit allowlist: never collect credentials, workspace files or Git metadata.
FILES = (
    ("skills/propagand-ai/SKILL.md", "propagand-ai/SKILL.md"),
    ("LICENSE", "propagand-ai/LICENSE"),
)


def build(output: Path) -> str:
    payload = {}
    for source, name in FILES:
        path = ROOT / source
        if not path.is_file() or path.is_symlink() or not path.resolve().is_relative_to(ROOT):
            raise ValueError(f"Missing or unsafe source: {source}")
        payload[name] = path.read_bytes()
    if not payload["propagand-ai/SKILL.md"].startswith(b"---"):
        raise ValueError("Skill manifest is missing frontmatter")
    output.parent.mkdir(parents=True, exist_ok=True)
    # Exclusive creation prevents accidental replacement of an existing package.
    with ZipFile(output, "x", compression=ZIP_STORED) as archive:
        for name, data in payload.items():
            entry = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3  # identical file modes across platforms
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data)
    with ZipFile(output) as archive:
        if archive.testzip() is not None or archive.namelist() != list(payload):
            raise ValueError("ZIP integrity or manifest check failed")
        for name, data in payload.items():
            if archive.read(name) != data:
                raise ValueError(f"ZIP content mismatch: {name}")
    return hashlib.sha256(output.read_bytes()).hexdigest()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Path to a new ZIP file")
    args = parser.parse_args()
    digest = build(args.output)
    print(f"{digest}  {args.output.name}")


if __name__ == "__main__":
    main()
