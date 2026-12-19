#!/usr/bin/env bash
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
SRC=/mnt/Disco/Descargas
cd "$ROOT"
mkdir -p public/media/photos public/media/videos public/media/posters

# slug|source|maxdim
PHOTOS='p01|20260813_180632.jpg|1600
p02|20260813_180611.jpg|1600
p03|20260828_112155.jpg|1600
p04|20260828_143539.jpg|1600
p05|20260829_153558.jpg|1600
p06|20260905_152628.jpg|1600
p07|IMG-20260921-WA0049.jpg|1600
p08|20260923_155943.jpg|1600
p09|20261014_160222.jpg|1600
p10|20261113_121214.jpg|1920
p11|20261113_121201.jpg|1600
p12|IMG-20261209-WA0032.jpg|1600
p13|IMG-20261209-WA0029.jpg|1600
p14|IMG-20261209-WA0025.jpg|1600
p15|20261213_163451.jpg|1600
p16|20261213_163446.jpg|1600
p17|IMG-20260808-WA0006.jpg|1400
p18|IMG-20260808-WA0008.jpg|1400
p19|20260921_164020.jpg|1400
p20|20260930_100105.jpg|1400
p21|IMG-20261004-WA0052.jpg|1400
p22|IMG-20261022-WA0001.jpg|1400
p23|20261028_172543.jpg|1400
p24|IMG-20261208-WA0016.jpg|1400
p25|IMG-20261208-WA0015.jpg|1400
p26|IMG-20260808-WA0010.jpg|1400
p27|20261003_080106.jpg|1400
p28|IMG-20260908-WA0029.jpg|1400'

echo "$PHOTOS" | while IFS='|' read -r slug src maxdim; do
  [ -z "$slug" ] && continue
  out="public/media/photos/${slug}.webp"
  magick "$SRC/$src" -auto-orient -resize "${maxdim}x${maxdim}>" -strip -quality 82 "$out"
  printf "%-4s %-30s -> %s\n" "$slug" "$src" "$(du -h "$out" | cut -f1)"
done

# slug|source|start|duration
VIDEOS='v01|20260905_150557.mp4|0|3.4
v02|VID-20261214-WA0022.mp4|0.5|7
v03|VID_20260919_093706_489.mp4|0|1.3
v04|VID-20260901-WA0026.mp4|0.5|8
v05|20260828_143514.mp4|0|3.6
v06|VID-20261111-WA0030.mp4|0.5|8
v07|VID-20261214-WA0030.mp4|0|6.7
v08|VID-20261205-WA0014.mp4|0|1.8
v09|VID-20261208-WA0027.mp4|0.5|8
v10|VID-20260808-WA0003.mp4|0|5.3'

echo "$VIDEOS" | while IFS='|' read -r slug src start dur; do
  [ -z "$slug" ] && continue
  out="public/media/videos/${slug}.mp4"
  poster="public/media/posters/${slug}.webp"
  ffmpeg -nostdin -v error -y -ss "$start" -i "$SRC/$src" -t "$dur" \
    -vf "scale='min(1280,iw)':-2:flags=lanczos,fps=30" \
    -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart -an "$out"
  ffmpeg -nostdin -v error -y -ss 0.2 -i "$out" -frames:v 1 -vf "scale=960:-2" -quality 80 "$poster"
  printf "%-4s %-32s -> mp4 %s / poster %s\n" "$slug" "$src" "$(du -h "$out" | cut -f1)" "$(du -h "$poster" | cut -f1)"
done

echo "--- totals"
du -sh public/media public/media/photos public/media/videos
