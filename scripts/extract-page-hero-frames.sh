#!/bin/bash
# usage: extract-page-hero-frames.sh <video.mp4> <folder-id> [portrait-crop-x-fraction 0..1, default 0.5]
# Writes public/frames/<id> (960x540, 48 frames) and public/frames/<id>-m (540x960 portrait crop for phones).
set -e
SRC=$1; ID=$2; CX=${3:-0.5}
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
Q=${Q:-78}
N=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$SRC")
STEP=$(python3 -c "print($N/48)")
SEL="select='lt(mod(n,$STEP),1)',setpts=N/FRAME_RATE/TB"
D="$ROOT/public/frames/$ID"; M="$ROOT/public/frames/$ID-m"
mkdir -p "$D" "$M"; rm -f "$D"/*.webp "$M"/*.webp
ffmpeg -v error -y -i "$SRC" -an -vf "scale=960:540:flags=lanczos,$SEL" -vsync vfr -frames:v 48 -c:v libwebp -quality $Q -compression_level 6 -start_number 0 "$D/%03d.webp"
# portrait: 405x720 window of the 1280x720 source (horizontal position CX), upscaled to 540x960
ffmpeg -v error -y -i "$SRC" -an -vf "crop=405:720:(iw-405)*$CX:0,scale=540:960:flags=lanczos,$SEL" -vsync vfr -frames:v 48 -c:v libwebp -quality $Q -compression_level 6 -start_number 0 "$M/%03d.webp"
ls "$D" | wc -l; ls "$M" | wc -l
