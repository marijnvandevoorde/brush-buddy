#!/bin/sh
# Make a keyed hero loop seamlessly when the Flow clip ends in another pose:
# cross-fade its last <fade> seconds into its start. Run it AFTER key-hero-clip.sh;
# cross-fading the raw green/magenta clip instead leaves a half-keyed, tinted ghost.
# Premultiplied, or the hidden colour of transparent pixels fades in as a ghost.
#
#   scripts/loop-hero-clip.sh <name> [fade-seconds]   (default 0.23: 0.5 s of a 2.2x clip)
#   -> heroes/<name>.webm, shorter by the fade
set -eu
[ $# -ge 1 ] || { sed -n '2,7p' "$0" >&2; exit 2; }
name=$1 fade=${2:-0.23}
cd "$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
src=heroes/$name.webm tmp=heroes/$name.loop.webm
len=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
offset=$(echo "$len - 2 * $fade" | bc -l)

ffmpeg -y -v error -c:v libvpx-vp9 -i "$src" -an -filter_complex "\
[0:v]format=gbrap,premultiply=inplace=1,split[a][b];\
[a]trim=start=$fade,setpts=PTS-STARTPTS[tail];\
[b]trim=end=$fade,setpts=PTS-STARTPTS[head];\
[tail][head]xfade=transition=fade:duration=$fade:offset=$offset,unpremultiply=inplace=1,format=yuva420p" \
  -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 32 -row-mt 1 -auto-alt-ref 0 "$tmp"
mv "$tmp" "$src"
echo "$src: looped, $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src") s"
