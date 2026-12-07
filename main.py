import os
import shutil
import sys
from pathlib import Path


def main() -> int:
    here = Path(__file__).resolve().parent
    source = here / "keyframes.jpg"

    output_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output")
    output_dir.mkdir(parents=True, exist_ok=True)

    destination = output_dir / "entry.png"
    shutil.copyfile(source, destination)

    print(destination)
    return 0


if __name__ == "__main__":
    sys.exit(main())
