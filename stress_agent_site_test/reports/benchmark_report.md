# Skyline Agent Benchmark Report

## Timestamp

2026-05-13T12:42:32.777Z

## Environment

- OS info: `Linux 6.17.0-23-generic x64`
- Python version: `Python 3.12.3`
- Node version: `v22.22.2`
- ffmpeg availability: `/usr/bin/ffmpeg`

## File tree

```text
README.md
app.js
assets/
assets/skyline-demo.mp4
assets/skyline-hero.svg
assets/skyline-logo.svg
assets/skyline-pattern.svg
data/
data/products.json
index.html
reports/
reports/ffmpeg_generation.txt
scripts/
scripts/generate_assets.py
scripts/validate_project.js
styles.css
```

## Validation results

```text
VALIDATION_PASS
FILE_OK index.html
FILE_OK styles.css
FILE_OK app.js
FILE_OK data/products.json
FILE_OK scripts/generate_assets.py
FILE_OK scripts/validate_project.js
FILE_OK README.md
DIR_OK data
DIR_OK assets
DIR_OK scripts
DIR_OK reports
PRODUCT_COUNT_OK 26
PRODUCT_FIELDS_OK
HTML_REFERENCES_OK
APP_LOGIC_OK
README_OK
ASSET_OK assets/skyline-logo.svg
ASSET_OK assets/skyline-hero.svg
ASSET_OK assets/skyline-pattern.svg
MEDIA_RESULT FFMPEG_VIDEO_CREATED
```

## Generated file sizes

```text
485 bytes  README.md
3059 bytes  app.js
21452 bytes  assets/skyline-demo.mp4
482 bytes  assets/skyline-hero.svg
396 bytes  assets/skyline-logo.svg
406 bytes  assets/skyline-pattern.svg
9032 bytes  data/products.json
3807 bytes  index.html
21 bytes  reports/ffmpeg_generation.txt
1628 bytes  scripts/generate_assets.py
21775 bytes  scripts/validate_project.js
2648 bytes  styles.css
```

## SHA256 hashes of main files

```text
5ed59f34e0ca7d7bf9e2f1e05169050b779c25a4f4e66972b7fe637c176cd8d0  index.html
299ec1f08668a577d8ba53e9294a5cbe888b689fbc54563878fa86637d6737a0  styles.css
714ae981572943f88c8a2bbf0898dd74fffbf2c03e368b0deaa590371d78dc0e  app.js
0d8bd92287dc203851c7e017443eb7344c51c9d84c6eb79dbb6cd0d245838efc  data/products.json
cd09ad037be6c50c58520cd4ebc91d950d155835ffa9047aa0b73bc273664a2f  README.md
994b41bf15f842e2853d01feee1dd308be62a7de94b50fe0836eb2cdfb777563  scripts/generate_assets.py
a38288e4738ee598dd67b3957d700f557ab3414a32af3f02c01c6097d80de0fa  scripts/validate_project.js
f26f1e31cb4239310f607434fcea1434d02dcb4b8048f7bdfa7f6fff0f92123b  assets/skyline-logo.svg
8ec1b75abd4f53f8c2aaa4c5e18b7a7fbbcc404aa06e7971177d924d35893000  assets/skyline-hero.svg
05343449c0badfdc7fb749dff5d1c54116ad50d966118724520ed2a91bb71daf  assets/skyline-pattern.svg
a1399372cc1f87b56b69693fcbff39d8e52db7c0cb78eb955ef3c1f73b900077  assets/skyline-demo.mp4
```

## Final status

PASS
