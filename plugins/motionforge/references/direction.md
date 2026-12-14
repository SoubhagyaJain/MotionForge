# MotionForge portrait direction

Based on frame statistics for four 30 fps technical shorts totaling 19,622 decoded images. These are starting points for a similar brief. The user's references take priority.

| Element | Observed tendency | Implementation |
| --- | --- | --- |
| Canvas | Near-black #080808 to #090909 | 720 × 1280 design units with 48–55 px side margins, master at 1080 × 1920 |
| Layout | Persistent anchor and a changing second region | Title or diagram starts near y=180–220, active content often ends near 960. Allow an open area for the answer |
| Type | Loose marker labels, neutral UI, fixed-width data | Permanent Marker 23–48, Inter 21–34, JetBrains Mono 19–24. Use fewer words before reducing type |
| State | A small accent family | Cyan for actor, lavender for storage, amber for age, mint for success, red for missing. Repeat state in words or icons |
| Choreography | Local updates over a fixed composition | Exit in about 5 frames, settle a row in 9–12, travel in 12–22. Avoid arbitrary zooms |
| Rhythm | 27–61% nearly still frames across four clips | Use the script to choose where to hold. For a persistent UI story try 45–60% initially |
| Intensity | Median active area 16–33%, median bright area 0.9–2.3% | Restrict bright fills to the focus. Try the film on a small screen |
| Audio | Speech-led, −19.1 to −19.4 LUFS, near −3.6 dBTP | Short pauses and occasional synchronized foley. No required music or promotion |

The measurements use an area-downsampled portrait proxy. Coverage counts differences from a bottom patch in the central vertical crop. Bright area counts green above 130. Nearly still means under 0.02% of pixels change by over ten green levels. Active frames have over 0.5% changed pixels. These are coarse diagnostics for similar dark flat animation. Disregard them for photography, light backgrounds or a deliberately different style.

## Three sequences to adapt

1. Show a familiar screen. Replace a large hero object with its exact miniature. Animate the action before naming the mechanism. Bring back the identical screen after changing one variable.
2. Leave a fixed data table overhead. Build a chain below, make a vacant destination, then fill it in matching row order. Highlight only the changed cells.
3. Begin with two endpoints. A local action changes the remote state. Move a single signal between them. Re-run without the remote connection and compare the outcome. Use the smallest set of objects that still makes the difference observable.

Use original identity and iconography. Mark in motion.tsx is an optional MotionForge signature. Omit it unless it serves the brief.
