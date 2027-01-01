"""Offline asset integrity and budget validator for Horizon Drift."""
from __future__ import annotations

import hashlib
import json
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSET_DIRS = ["assets", "sounds", "js", "css"]
MAX_FILE_BYTES = 15 * 1024 * 1024  # 15 MB per runtime asset
SHA256_PATTERN = re.compile(r"[0-9a-f]{64}")


def sha256_matches(path: pathlib.Path, expected: object) -> bool:
    if not isinstance(expected, str) or not SHA256_PATTERN.fullmatch(expected):
        return False
    return hashlib.sha256(path.read_bytes()).hexdigest() == expected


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
            if not p.is_file():
                errors.append(f"Manifest asset missing on disk: {entry['path']}")
                continue
            expected_hash = entry.get("sha256")
            if not isinstance(expected_hash, str) or not SHA256_PATTERN.fullmatch(expected_hash):
                errors.append(f"Manifest asset has missing or invalid SHA-256: {entry['path']}")
                continue
            try:
                if not sha256_matches(p, expected_hash):
                    errors.append(f"Manifest asset SHA-256 mismatch: {entry['path']}")
            except OSError as exc:
                errors.append(f"Could not hash manifest asset: {entry['path']} ({exc})")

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
            elif p.suffix.lower() == ".svg":
                try:
                    root = ET.parse(p).getroot()
                    if root.tag.rsplit("}", 1)[-1] != "svg":
                        errors.append(f"SVG root element is not <svg>: {p.relative_to(ROOT)}")
                except (ET.ParseError, OSError) as exc:
                    errors.append(f"Invalid SVG XML: {p.relative_to(ROOT)} ({exc})")

    print(f"Checked {checked} runtime assets across {', '.join(ASSET_DIRS)}.")
    if errors:
        for err in errors:
            print(f"FAIL: {err}", file=sys.stderr)
        return 1
    print("PASS: All runtime assets valid and within budget.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
