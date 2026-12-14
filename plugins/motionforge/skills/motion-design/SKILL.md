---
name: motion-design
description: "Animate a MotionForge storyboard in Remotion with kinetic type, camera choreography, transitions and reusable frame-based motion recipes."
---

# Animate in Remotion

Edit the generated src/Film.tsx. It exports Film receiving f, the absolute frame. The stage is a 720 × 1280 design plane rendered at 1.5×. Stage loads local fonts before mounting the film. Read [motion.tsx](../../template/src/motion.tsx) for the actual primitives, [the short example](../../starter/src/Film.tsx) for basic use, and [the full film](../../template/src/Film.tsx) for overlapping cues.

Use at(id) for a cue onset, at(id, .6) for a fraction of its measured speech and cue(id).duration for speech plus hold. Fractions are approximate word positions. Choose the nearest audible consonant or split the phrase for precision. Avoid hard-coded absolute frames when an edit could move a line.

```tsx
const t = at('pickup', .58)
const p = ease(f, t - 5, 12)
return <Reveal p={p} dy={12}>
  <Text x={55} y={580} w={610} size={37} face="pen">Ready to collect</Text>
</Reveal>
```

- Use one accelerating and settling action per spoken clause. Ease for an object, linear range for literal progress and span for bounded attention. Exit before the replacement starts if labels share a box. Match-cut by interpolating a single object between rectangles. For a camera push, transform the content group around the object, keeping brand and subtitles outside. Skip camera motion during comparison.
- Reveal a two-line hook by phrase. Reserve the accent and largest scale for the answer. Text measures the rendered font, reduces size within its safe range, and fails on excess shrink. Rebreak or shorten an overflowing line. The helper accepts a single line. Use separate Text elements or Phrase for multiple lines.
- The background, reading holds and offstage states must be deterministic. Hide a completed motion until needed again. Render frame zero, transition midpoints and the final hold. No CSS transitions, timers, autoplay or external font requests.

Use [finish-video](../finish-video/SKILL.md) and inspect the preview at phone scale. Fix the cause of each defect in the editable composition.
