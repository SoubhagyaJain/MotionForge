"""Build a compact triptych from the actual Afterglow encode. Needs FFmpeg."""
from pathlib import Path
import subprocess as sp
import sys

video=Path(sys.argv[1] if len(sys.argv)>1 else 'demo/Afterglow.mp4')
cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-filter_complex_threads','1']
filters=[]
for i,t in enumerate([0.37,14.49,45.12]):
    cmd+=['-ss',str(t),'-t','2.25','-i',str(video)]
    filters.append(f'[{i}:v]fps=12,crop=1080:1368:0:192,scale=320:406:flags=lanczos,setsar=1,pad=322:406:1:0:color=0x27272b[s{i}]')
filters += [
    '[s0][s1][s2]hstack=inputs=3,split[view][colors]',
    '[colors]palettegen=max_colors=192:reserve_transparent=1[palette]',
    '[view][palette]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle[gif]'
]
sp.run(cmd+['-filter_complex',';'.join(filters),'-map','[gif]','-loop','0','-final_delay','105','demo/preview.gif'],check=True)
