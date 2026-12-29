"""Offline asset integrity and budget validator for Horizon Drift."""
from __future__ import annotations

import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSET_DIRS = ["assets", "sounds", "js", "css"]
MAX_FILE_BYTES = 15 * 1024 * 1024  # 15 MB per runtime asset


def main() -> int:
    errors: list[str] = []
    checked = 0

    manifest_path = ROOT / "assets" / "manifest.json"
    if not manifest_path.exists():
        errors.append("Missing assets/manifest.json")
    else:
        data = json.loads(manifest_path.read_text(encoding="utf-8"))
        for entry in data.get("assets", []):
            p = ROOT / entry["path"]
            if not p.exists():
                errors.append(f"Manifest asset missing on disk: {entry['path']}")

    for rel in ASSET_DIRS:
        base = ROOT / rel
        if not base.exists():
            errors.append(f"Missing required directory: {rel}")
            continue
        for p in sorted(base.rglob("*")):
            if not p.is_file():
                continue
            checked += 1
            size = p.stat().st_size
            if size == 0:
                errors.append(f"Zero-byte asset: {p.relative_to(ROOT)}")
            elif size > MAX_FILE_BYTES:
                errors.append(f"Asset exceeds 15MB budget ({size} bytes): {p.relative_to(ROOT)}")

    print(f"Checked {checked} runtime assets across {', '.join(ASSET_DIRS)}.")
    if errors:
        for err in errors:
            print(f"FAIL: {err}", file=sys.stderr)
        return 1
    print("PASS: All runtime assets valid and within budget.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
