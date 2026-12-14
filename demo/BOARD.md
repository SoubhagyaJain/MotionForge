# Afterglow

**Prompt** Create a professional animated explainer video about why album art loads faster the second time.

**Audience** A listener curious about everyday software. Explain the difference between a full download, local reuse, and asking whether an old copy is still valid.

**Direction** The cover is the recurring object. Follow it through three visits to the same screen. The palette assigns cyan to requests, lavender to local storage, green to successful retrieval and amber to a stale copy. A warm illustrated sunset stays identifiable in a 48-unit traveling thumbnail. The raised label and grooved disc are rendered as a Three.js mesh. The scene flattens once the UI becomes the focus.

| Frames | Voice and action | Evidence to review |
| --- | --- | --- |
| 0–87 | Ask about the second play. Pull the vinyl out from behind the cover. | Title fits in three phrases. The groove highlight follows the tilted disc |
| 88–159 | Open the song. The artwork shrinks toward the player. | Play responds to the tap. The empty slot stays visible |
| 160–322 | Inspect storage and name the cache. | Search dots move inside the placeholder and the existing plate gains a name |
| 323–446 | Find no copy and request one. | Red miss outline then cyan downward GET |
| 447–604 | Bring the image back and store it. | Cover travels upward. Five green segments show the lifetime |
| 605–778 | Come back after one minute. | Age and freshness marks compare one minute to five. The local cover moves to the player |
| 779–881 | Explain the skipped request. | No origin route, blocked branch, zero requests |
| 882–1010 | Jump to minute six. | Age exceeds the limit. The image still exists |
| 1011–1149 | Send the validator. | Two ETag fields match the conditional request |
| 1150–1344 | Receive 304 and reuse the copy. | The server returns a small token, the image travels only on the local leg |
| 1345–1473 | Resolve the opening question. | Three visits fit in one read. One full image transfer |

The [cue sheet](timing.json) contains all 18 spoken lines, frame durations, gaps and effect choices. The [caption file](Afterglow.srt) uses phrase timing. The synthetic English voice is Kokoro af_heart at 1.08×. Effects are original decaying tones. No music or source soundtrack was sampled.

The app, artist, strong tag and five-minute freshness policy are illustrative. The example assumes storage is allowed, the entry remains available and the resource does not change. A valid fresh entry can satisfy the request locally. This client validates stale entries with the stored tag. A matching validator lets the server return a 304 response without transferring the representation again. See the [MDN caching guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) and [HTTP caching specification](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.3).
