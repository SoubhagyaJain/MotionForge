---
name: animate-ui
description: "Recreate legible interface states and animate controls, status changes, data tables and route diagrams for MotionForge videos."
---

# Keep the interface truthful

Translate the supplied UI or storyboard into editable React and SVG layers. Keep only controls needed to understand the action. Match proportions, alignment, type weight and state changes. Use fictional data when examples need it. Avoid exposing real user data. For non-UI topics use labeled physical objects and paths instead of inventing an app.

Start with [Recipes.tsx](../../template/src/Recipes.tsx). RowList expands each row by its own progress and shifts rows below by the same amount. Transfer keeps endpoints fixed and travels along their shared center line. See [the cache example](../../template/src/Film.tsx) for a persistent player, tap feedback, an icon traveling up the route, and a shrinking set of active UI elements.

1. Write each control's state before, during and after the action. Make input precede acknowledgment, distinguish pending from success and delay the displayed result until the object arrives.
2. Place a trace behind nodes. Map the token and visible stroke to the same progress. Reverse both for the reply. For a bypass, remove the obsolete branch or visibly stop it. Never imply a request reaches an unused endpoint.
3. Focus only the named field with a tight dashed outline and a second non-colour cue. Highlight corresponding values together when comparing them. Use the exact request header for a conditional request and distinguish it from the stored response validator.
4. Give controls a press and release over 4–8 frames. Limit typing to the visible input. Keep actual code and numbers legible long enough to read. Reflow added rows without moving the panel header.

Inspect the peak of each press, the midpoint of each trip and the first fully resolved state. Pass deviations to [motion](../motion-design/SKILL.md).
