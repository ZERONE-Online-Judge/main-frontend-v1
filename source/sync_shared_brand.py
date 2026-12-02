"""Copy the versioned public brand assets into independent service builds."""

import argparse
from pathlib import Path
import shutil


ASSET_DIR = Path("assets/zoj-shared")
SOURCE = Path(__file__).resolve().parents[1] / "dist" / ASSET_DIR
ACTIVE_VERSIONS = ("v5", "v6", "v7", "v8", "v9", "v10", "v11")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repos", nargs="+", type=Path)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--version", choices=ACTIVE_VERSIONS, action="append")
    options = parser.parse_args()

    for repo in options.repos:
        if not (repo / "index.html").is_file() or not (repo / "public").is_dir():
            parser.error(f"Expected a service frontend checkout at {repo}")

    mismatches = []
    for repo in options.repos:
        for version in options.version or ACTIVE_VERSIONS:
            target = repo / "public" / ASSET_DIR / version
            if not options.check:
                target.mkdir(parents=True, exist_ok=True)

            for asset in sorted((SOURCE / version).iterdir()):
                copy = target / asset.name
                if options.check:
                    if not copy.is_file() or copy.read_bytes() != asset.read_bytes():
                        mismatches.append(str(copy))
                else:
                    shutil.copyfile(asset, copy)

    if mismatches:
        parser.exit(1, "Shared brand files differ:\n" + "\n".join(mismatches) + "\n")


if __name__ == "__main__":
    main()
