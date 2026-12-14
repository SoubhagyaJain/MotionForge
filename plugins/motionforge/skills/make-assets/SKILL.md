---
name: make-assets
description: "Create original reusable SVG artwork and deterministic Three.js assets for an animated explainer or a MotionForge film."
---

# Make assets that serve the explanation

Work from board.md. Pick one recurring object with a recognizable silhouette at 50 px. Draw it once and reuse its component at every size. Replace demo-specific assets in the film. Use a short inventory recording origin, rights and whether an item requires transparency. If a user asks for an illustrative or photographic asset, use an available generator or licensed material and keep the final files local. Avoid baked-in UI text.

## SVG and 3D

- Inspect [Art.tsx](../../template/src/Art.tsx) for nested custom art, repeated geometry and private gradient ids. Set a viewBox, use deterministic geometry, round joins and avoid hairline details below one final pixel. Keep text in separate Text nodes when it needs to change. Resolve local raster media via Remotion Img and staticFile.
- Inspect [Vinyl.tsx](../../template/src/Vinyl.tsx) for a real lit groove shader and a mesh with thickness. Reuse the renderer pattern for an original object only where depth explains shape or motion. Build geometry, material, camera and renderer once per mounted shot. Derive transforms from the absolute frame in a layout effect. Dispose all GPU resources on unmount. Render the transparent canvas at delivery density, use a controlled light or shader, and inspect edges over the final background.
- Do not run an animation loop, use wall time, fetch remote assets during render or use unseeded noise. Test nonconsecutive frames in reverse order. For costly shots render a short local sequence once and reuse it. If WebGL is unavailable, test a supported Chromium GL backend or prepare a real SVG alternative and disclose the substitution.

Hand the assets to [UI](../animate-ui/SKILL.md) and [motion](../motion-design/SKILL.md). Verify one hero view and one miniature, including all copies visible together.
