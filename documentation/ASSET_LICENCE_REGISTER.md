# Asset License Register

## Policy

The canonical runtime integrity manifest is `assets/manifest.json`. It currently contains brand artwork and audio entries, but does not consistently name a source URL, author, acquisition date, hash or license evidence. This document reports that limitation plainly; entries labeled “verify” are not cleared for commercial distribution.

Every added or replaced asset must have a stable manifest ID, path, category, source URL, creator/rightsholder, exact license and version, attribution text/requirement, acquired date, file hash, dimensions/format, intended use and review status. Retain the license evidence with the source record. Do not change a status to cleared based on a search snippet or library-wide statement alone.

## Current manifest snapshot

| IDs / paths | Manifest owner/license | Status |
|---|---|---|
| `assets/brand/favicon.svg`, `logo.png`, `poster.jpg`, `poster.png` | Akshat Verma / Proprietary | Internal project asset; keep copyright notice |
| `sounds/engines/*.ogg` (seven named loops) | Project-supplied / Verify before commercial distribution | Rights evidence missing from manifest; audit source before wider commercial release |
| `sounds/music/the-last-horizon.mp3` | Akshat Verma / Proprietary | Internal project asset; keep copyright notice |

The asset manifest and package metadata are aligned at 1.25.0. Every manifest asset now has a SHA-256 digest, and `scripts/validate_assets.py` verifies those digests as well as file existence, size/zero-byte budgets and SVG XML validity. Hash checks detect file changes; they do not verify ownership or licensing.

Repository history traces the seven engine loops to commit `0986862` (“Add story campaign and recorded engine audio”). `sounds/engines/README.txt` identifies the user-provided recording as “AudioTranscriberAI_Best Cars Sounds Vol. 16 Valkyrie, F1 GTR, M4 GT3, Jesko, S1 Pikes Peak, S15 2JZ, Huayra R & More!” No source URL, creator, license, acquisition date, or permission evidence was retained. Those audio files remain **unverified for distribution**; a commit or title does not establish rights.

## New assets

No Poly Haven asset is currently recorded in the inspected manifest. Poly Haven says its library assets are CC0 on its [license page](https://polyhaven.com/license); record the exact asset page, ID, author/contributor and download date for each item anyway. Do not add until geometry/material/size and actual visual fit pass.

| Asset ID | Source | License evidence | File/path | Technical review | Status |
|---|---|---|---|---|---|
| — | No new external assets integrated in this change | — | — | — | No new asset |

## Release audit

Before release: compare manifest to all runtime files; confirm source and license evidence; check font licenses/remote dependency behavior; verify audio rights; note any attribution text; check asset hashes and payload budgets. Missing provenance is a release risk to resolve, not a reason to silently relabel an asset.
