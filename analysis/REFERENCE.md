# Inside the four reference edits

I treated all four workspace clips as a set. The closest model for the new film is the chat example for its persistent endpoints, with the pull request's row transitions and the database example's use of time. The branding and subject matter stay with their original creators.

## Evidence

FFmpeg decoded every picture in presentation order. The [per-frame measurements](https://github.com/SoubhagyaJain/MotionForge/releases/download/v1.0.1/frame-data.zip) cover 19,622 reference frames. The four source movies and their frame grabs are private review material and are excluded from this repository. I inspected overview boards, detailed frames and short sequences visually and listened to samples. Automated measurements cover all frames, visual interpretations are based on the samples. Speech landmarks use a local Whisper tiny.en pass with approximate word timing, checked against the visuals. Names and small technical details can be mistranscribed. The study considers editing choices only.

| Source | Frames | Midpoint coverage¹ | Nearly static² | Large changes³ | Integrated | True peak |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Ship](ship.json) | 4,768 | 33.4% | 46.9% | 9.7% | −19.1 LUFS | −3.7 dBTP |
| [Database](database.json) | 5,340 | 27.8% | 60.8% | 5.1% | −19.2 | −3.5 |
| [Typing](typing.json) | 5,340 | 28.6% | 46.6% | 4.1% | −19.3 | −3.6 |
| [Wi-Fi](wifi.json) | 4,174 | 16.0% | 27.1% | 15.1% | −19.4 | −3.6 |

¹ Median share of the inner 268 rows of a 180 × 320 area-resampled RGB frame that differs by more than 12 levels in any channel from a bottom background patch. Includes visible panels. ² Under 0.02% of all pixels change by more than ten green levels from the preceding frame. ³ More than 0.5% do. Compression and small movements affect both statistics. Green is a motion proxy, not perceptual luminance. No score here measures art direction.

Each CSV records zero-based frame, relative seconds at 30 fps, mean green, coverage, bright fraction (green above 130 in the crop), mean absolute green delta, changed fraction, centroid of change (−1 if none), normalized content bounds, and mono RMS dBFS in the corresponding audio window. The first Ship video timestamp is 33 ms after timeline zero. The advertised container length is 159 seconds, decoded frame time totals 158.93. All clips are H.264 720 × 1280 with stereo AAC at 44.1 kHz. The overview sheets are six seconds apart starting near second 3. Black trailing tiles are padding. Detail strips step four frames at a time across two rows and crop the empty margins.

## The edit, beat by beat

### Ship · 2m39s

[Measurement summary](ship.json)

- 0–4.23 s. A product name, an icon and an immediate promise. The warm tile is memorable because there is almost no other colour. At 4.23 the identity yields to the actual task.
- 4.23–16 s. Build vertically from a code editor to a pull request and then the main branch. The green Open badge stays legible while the arrow and branch shift attention up. The top of the request remains pinned as checks arrive.
- 16–32.2 s. Success, conflict and review appear in reading order. A green tick and a red cross give redundant shape cues. Two outlined snippets connect edits separated by several hundred pixels.
- 32.2–59.37 s. A compressed title returns, then step one enters the empty space below the request. A code pane gains comments while the waiting checklist maintains context.
- 59.37–91.66 s. Step two animates the work queue, bot and comment trail. Follow one state all the way to resolution before introducing approval authority.
- 91.66–126.6 s. A spoken question resets the lower half. A policy tree and two concrete UI examples distinguish different review outcomes. The button changes colour only when usable.
- 126.6–144.5 s. An editor, large statistic, and compact availability summary change the scale after a dense walkthrough. 144.5–end is a separate promotional coda, including a high-contrast wipe near 148–150 s.

**Ship detail from 18.90 seconds**

Frames 576–586 form a roughly symmetric acceleration and deceleration. The strongest change is at 581, near the spoken reference to the same lines at 19.38 s. The red row and two white dashed rectangles arrive together. The code pane moves down by roughly one row while the header holds. The word for the error arrives later. Showing evidence before naming it makes the explanation easier to predict.

### Database · 2m58s

[Measurement summary](database.json)

- 0–16 s. Two-line brush hook, developer, terminal and table. An insertion cursor gives the SQL a reading direction. Rows disappear in place. Empty slots make the scale of loss visible.
- 16–33.5 s. A yellow backup and a second table make the time constraint concrete. The horizontal midnight mark cuts across rows in both panels.
- 33.5–52.2 s. Briefly test the simple undo path, then remove the terminal and reclaim its space. The production database becomes a fixed top anchor.
- 52.2–89.3 s. Purple blocks grow between a yellow backup and a red terminal event. A storage branch appears below the strip. Rectangles encode sequence even at small size.
- 89.3–109.1 s. Highlight playback up to the boundary, introduce the settings and only then name the recovery method.
- 109.1–142.3 s. A question creates a ghost destination, then a green recovery panel mirrors the production panel. Horizontal alignment makes it possible to compare rows across time.
- 142.3–175.9 s. The outline shifts between source and destination, data returns, and two caveats re-use existing objects. The last two seconds soften the scene behind an action prompt.

**Database detail from 108.70 seconds**

Frames 3269–3273 clear the previous explanation in about five frames. The standing table and time strip preserve continuity. A dashed empty frame with a question mark occupies the future recovery area around the word “where” at 109.46 s. The gap is the storyboard for the next step.

### Typing · 2m58s

[Measurement summary](typing.json)

- 0–4.7 s. One enlarged phone establishes the familiar tiny status. Scale out into two endpoints as the question turns into an example.
- 4.7–21.93 s. Two phones mirror a sent bubble. One input grows character by character, the opposite header changes. A large number appears below after the cost question.
- 21.93–55.13 s. Replace the recipient with a signal breakdown, keep the writer. A strip of cells, tiny field labels and bounded emphasis explain the transmitted unit.
- 55.13–75.2 s. Reuse the lower area for connection and scale. A server fan-out becomes a second endpoint, keeping direction consistent.
- 75.2–111.7 s. The query sits between two servers. A table grows below at about 80 s, gains a focus outline at its name, then splits around 93.23 s. Paths and traveling labels answer the original routing question.
- 111.7–136.23 s. Dim one device, remove the irrelevant branch, compare durable and transient behavior. 136.23–161.83 s builds a three-case list. 161.83–175 s compresses that into a two-column takeaway. A soft-focus promotion ends the clip.

**Typing detail from 8.80 seconds**

The status changes around the mention of the recipient, before the narration names the status around 10.46 s. Changes are so local that none of the frames from 8.8–10.3 s exceeds 0.14 mean green delta. A shot detector alone misses the central event. Retain an explicit list of semantic cues.

### Wi-Fi · 2m19s

[Measurement summary](wifi.json)

- 0–6.3 s. A sparse laptop-to-router column plus a large acronym frames the question. 6.3–16.93 s reveals a request on the right and extends the spine down to its destination.
- 16.93–33.93 s. Swap fields inside the same footprint. The actor remains on the left. 33.93–53.6 s shifts to expanding radio rings and a new side branch. The moving region expands without a full camera move.
- 53.6–69.3 s. A handshake and key icons establish endpoint ownership. 69.3–91.7 s replays one trip at finer granularity. Nested outlines, text colour and moving icons explain successive layers.
- 91.7–98.63 s. Zoom the idea down to a short route and a long route. 98.63–127.83 s returns to the example and adds a group of devices. The last 11 seconds reprise the paired routes and finish on a brief call to action.

**Wi-Fi detail from 77.55 seconds**

At frames 2340–2348 the cyan border strengthens around the incoming layer. Address glyphs change over subsequent frames. The spoken verb lands at about 78 s, just as the border becomes solid. This is a two-stage reveal of scope followed by effect.

## Production rules inferred from the four clips

- Use a near-black field around #090909, matte panels around #181818, nested surfaces near #0f0f0f, dividers near #404040, high-contrast white text. Sampled accent clusters include cyan #4db5cc, yellow #f6b734, lavender #a58af9 and pink #d06588. Video compression and area averaging dull small strokes. Use brighter source colours for fine lines. Let colour describe state and repeat the meaning with glyph or wording.
- Leave roughly 6–8% side margins, action concentrated from about 16–74% of height, small owner mark high right. The database can use a taller stack. Empty lower space is a resource for the answer. Reflow a nearby panel when a row is added.
- Three distinct voices in type. A loose all-caps marker for concepts and actor labels, a neutral sans with real weight differences for controls, and a mono face for exact values and code. Permanent Marker, Inter and JetBrains Mono are useful substitutes. The original font files and authoring software cannot be identified reliably from pixels.
- Most pushes are object translations and local scaling. Lock the camera during comparisons. Use a five-frame exit, roughly 9–12 frames to reflow one row, 12–22 frames for a trace, then stop. The source has almost no decorative continuous movement. Introduce a third dimension where it clarifies the subject and return to the plane for reading.
- Close, clear English speech dominates the listened excerpts. Pauses fall well below the voice. I could not isolate a recurring beat or reliably identify a separate effect stem. The local speech recognizer produced about 190–215 tokens resembling words per minute, including artifacts. Prefer clear clauses, a few very quiet tactile effects and a measured master. Let the voice introduce a problem, show the symptom, name it, then repeat the action under one changed condition.
- A branded promotion is specific to these sources. Use the outcome as the ending unless the brief calls for a promotion.

To analyze your own film, install NumPy and FFmpeg and run `python analysis/measure.py path/to/movie.mp4 analysis/sample`. The measurement script assumes portrait, constant-rate material with audio starting at the same relative zero for frame-window estimates.
