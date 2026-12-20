#!/bin/bash
# Collect every character used in the project and subset the OFL Noto fonts to woff2.
cd "$(dirname "$0")/.."
cat src/*.tsx src/*/*.tsx src/data/timeline.json > /tmp/allchars.txt
printf ' ０１２３４５６７８９0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,:;!?%%+-=×→←·…—“”‘’（）《》【】「」，。、？！：；' >> /tmp/allchars.txt
for f in NotoSansSC NotoSerifSC; do
  pyftsubset tools/fonts_full/$f.ttf --text-file=/tmp/allchars.txt --flavor=woff2 --layout-features='*' --output-file=public/fonts/$f-subset.woff2
done
ls -la public/fonts
