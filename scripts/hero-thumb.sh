#!/bin/sh
# Grab one frame of a keyed hero clip, crop it to the mascot and write:
#   heroes/<name>.png           100x150 picker/thumbnail (also the icon source)
#   art/frames/hero-<name>.png  full-res crop, the source for the 1024 iOS app icons
#
#   scripts/hero-thumb.sh <name> [seconds]   (default: the last frame)
#   FRAME_ONLY=1 scripts/hero-thumb.sh <name> [seconds]   keeps the existing thumbnail
set -eu
name=$1 t=${2:-}
src=heroes/$name.webm
[ -n "$t" ] || t=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src" | awk '{printf "%.2f", $1-0.05}')
mkdir -p art/frames
full=art/frames/hero-$name.png
ffmpeg -v error -y -c:v libvpx-vp9 -ss "$t" -i "$src" -frames:v 1 -pix_fmt rgba /tmp/hero-thumb-$$.png
box=$(ffmpeg -v info -i /tmp/hero-thumb-$$.png -vf "alphaextract,bbox=min_val=16" -f null - 2>&1 | sed -n 's/.*crop=\([0-9:]*\).*/\1/p' | tail -1)
ffmpeg -v error -y -i /tmp/hero-thumb-$$.png -vf "crop=$box" "$full"
[ -n "${FRAME_ONLY:-}" ] || ffmpeg -v error -y -i "$full" -vf "scale=100:150:force_original_aspect_ratio=decrease:flags=lanczos,pad=100:150:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba" heroes/$name.png
rm -f /tmp/hero-thumb-$$.png
echo "heroes/$name.png ($box)"
