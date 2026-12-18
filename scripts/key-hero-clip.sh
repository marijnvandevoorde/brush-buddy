#!/bin/sh
# Turn a raw green-screen Veo clip into a transparent hero master (VP9 WebM with alpha).
#
#   scripts/key-hero-clip.sh <raw.mp4> <name> <start-seconds> <end-seconds> [speed] [all]
#   scripts/key-hero-clip.sh art/videos/unicorn.mp4 unicorn 1.0 4.5 2   -> heroes/unicorn.webm
#
# speed (default 1) speeds the cut up; the other heroes are 1.2-1.9 s long.
# all: cap green at max(red, blue) everywhere inside the mascot too. Use it for a
# mascot with no mint/teal (it turns those grey-teal) that picks up green
# reflections (a glossy visor) or a see-through motion swoosh.
#
# Then run scripts/make-hero-clips.sh for the HEVC copy WebKit needs, and pick a
# thumbnail with scripts/hero-thumb.sh.
#
# Raw clips come from veo3ai.io (Veo 3.1 Lite, 9:16, 720p) on a #00FF00 background;
# the prompt is in scripts/video_prompt.md.
#
# A buddy that is green itself (a frog, an Irish dancer) is made on magenta
# #FF00FF instead and keyed with KEY=magenta:
#   KEY=magenta scripts/key-hero-clip.sh art/videos/frog.mp4 frog 0 4.0 2.2
# Magenta spill is red AND blue together, so its despill pulls both down to
# green along the edge; the mascot itself has no pink (the house rule) to lose.
#
# Order matters: chromakey FIRST, despill AFTER. Despill before keying neutralises the
# green so the key fails; without despill the edges keep a green halo. Despill only
# touches a few pixels along the edge (eroded alpha mask): run over the whole frame it
# turns mint/teal colours on the mascot grey. Inside the mascot, green is only capped
# at red where red > blue: that turns green-tinted gold glow (sparkles) back to gold
# and leaves mint (blue > red) alone.
# The free-tier "veo3ai.io" watermark sits bottom-right; it is painted green before
# keying so it disappears with the background. Keep the mascot out of that corner.
set -eu

[ $# -ge 4 ] || { sed -n '2,7p' "$0" >&2; exit 2; }
src=$(cd "$(dirname "$1")" && pwd)/$(basename "$1") name=$2 start=$3 end=$4 speed=${5:-1} spill=${6:-}

inner="if(lt(b(X,Y),r(X,Y)),min(g(X,Y),r(X,Y)),g(X,Y))"
[ "$spill" = all ] && inner="min(g(X,Y),max(r(X,Y),b(X,Y)))"

key=0x00FF00
keyed="geq=r='r(X,Y)':b='b(X,Y)':a='alpha(X,Y)':g='$inner'"
despill="despill=type=green:mix=0.6:expand=0.1"
if [ "${KEY:-green}" = magenta ]; then
  key=0xFF00FF
  keyed="null"
  # magenta despill: take the part of red and blue above green back off both.
  m="max(0,min(r(X,Y),b(X,Y))-g(X,Y))*0.6"
  despill="geq=r='r(X,Y)-$m':g='g(X,Y)':b='b(X,Y)-$m':a='alpha(X,Y)'"
fi

cd "$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
command -v ffmpeg >/dev/null || { echo "error: ffmpeg not installed" >&2; exit 1; }

ffmpeg -y -v error -ss "$start" -to "$end" -i "$src" -an \
  -filter_complex "[0:v]setpts=PTS/$speed,\
drawbox=x=iw-230:y=ih-80:w=230:h=80:color=$key:t=fill,\
chromakey=$key:0.18:0.06,format=gbrap,$keyed,split=3[k][d][m];\
[d]$despill[ds];\
[m]alphaextract,erosion,erosion,erosion,erosion,gblur=sigma=2,format=gbrap[mask];\
[ds][k][mask]maskedmerge,format=yuva420p" \
  -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 32 -row-mt 1 -auto-alt-ref 0 \
  "heroes/$name.webm"

echo "heroes/$name.webm: $(( $(stat -f%z "heroes/$name.webm") / 1024 )) KB"
