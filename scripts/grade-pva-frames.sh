#!/bin/bash
# usage: grade.sh outdir
SRC=/home/box/agent-data/agents/362bb058-5716-4946-a5f3-6ae298e1477e/attachments/00a43e92b488b9f50affef12e63a998fcbc22bddf916bcdb609b643fb90f5577.mp4
OUT=$1; mkdir -p $OUT; rm -f $OUT/*.webp
VF="scale=-2:720:flags=lanczos,crop=1280:720,\
colorchannelmixer=rr=0.72:rg=0.30:rb=0.05:gg=1.0:bb=1.0:gr=0.0:br=0.0,\
curves=all='0/0 0.03/0 0.05/0.04 0.085/0.10 0.135/0.20 0.33/0.49 0.6/0.72 1/1',\
eq=saturation=0.92,\
scale=960:540:flags=lanczos"
# 60 evenly spaced frames: 12.04s*24 = 289 frames -> select every ~4.8
ffmpeg -v error -y -i $SRC -an -vf "$VF,select='lt(mod(n,4.8),1)',setpts=N/FRAME_RATE/TB" -vsync vfr -frames:v 60 -c:v libwebp -quality ${Q:-78} -compression_level 6 -start_number 0 $OUT/%03d.webp
