import hashlib
import pathlib
import tempfile
import unittest

from scripts.validate_assets import sha256_matches


class AssetHashTests(unittest.TestCase):
    def test_accepts_matching_manifest_hash(self):
        with tempfile.TemporaryDirectory() as directory:
            path = pathlib.Path(directory) / "asset.bin"
            path.write_bytes(b"horizon drift")
            digest = hashlib.sha256(path.read_bytes()).hexdigest()

            self.assertTrue(sha256_matches(path, digest))

    def test_rejects_mismatched_or_malformed_manifest_hash(self):
        with tempfile.TemporaryDirectory() as directory:
            path = pathlib.Path(directory) / "asset.bin"
            path.write_bytes(b"horizon drift")

            self.assertFalse(sha256_matches(path, "0" * 64))
            self.assertFalse(sha256_matches(path, "not-a-sha256"))
            self.assertFalse(sha256_matches(path, None))


if __name__ == "__main__":
    unittest.main()
