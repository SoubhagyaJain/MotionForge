import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const { fps, frames, cues } = JSON.parse(readFileSync('src/timing.json', 'utf-8'));
const timing = (f) => new Date(Math.round((f * 1000) / fps)).toISOString().slice(11, 23).replace('.', ',');
const breaks = {
  bounce: 'Reflections off buildings|can put you across the street.',
  long: "Blue takes seven to reach Leo.|That's nine minutes total.",
  gold: 'The nearest car, in gold,|is two minutes away.',
  blue: 'Why offer your ride to the blue car,|three minutes away?',
  gps: 'Your phone estimates its position|by timing signals from GPS satellites.',
  cells: 'Each has an address for counting|nearby drivers and requests.',
  balance: 'Higher prices can attract more drivers,|while some fans wait.',
  pings: "Uber maps drivers' GPS updates|onto roads,",
  measure: 'revealing how long each stretch|took to drive.',
  model: "To forecast travel times,|Uber's DeepETT uses a Transformer.",
  jam: 'A sudden slowdown can outweigh|the usual Friday rush.',
  sum: 'Routing adds the predicted times|along a path for an initial estimate.',
  batch: 'Uber can wait a few seconds|to match nearby requests in batches.',
  graph: 'Picture a graph linking each driver|to each rider.',
  aim: 'The average wait drops|from four and a half minutes to two.',
  sync: 'Across servers, Uber needs consistent|records of your trip and your driver.',
  commit: 'One database transaction|can update both, or neither.',
  answer: 'Your extra minute saved|five minutes between you.',
};
// Breaks at pauses inspected in the master voice. Keep these proportional on retimes.
const split = {
  surge: [
    91 / 159,
    'As fans pour out,|demand can outstrip supply.',
    "That's when surge pricing can kick in.",
  ],
  weigh: [
    65 / 171,
    'The model learns to weigh live traffic,',
    'historical patterns,|and conditions on connected roads.',
  ],
  puzzle: [85 / 139, 'The puzzle? Pick one line|per driver and rider,', 'with the shortest combined wait.'],
  four: [78 / 119, 'Four minutes total.|You wait one extra minute.', 'Leo saves six.'],
};
let entries = [];
for (const [i, c] of cues.entries()) {
  const { id, start, speech } = c;
  let end = start + speech;
  const cap = c.caption ?? c.say;
  if (split[id]) {
    const [q, left, right] = split[id],
      middle = Math.round(start + speech * q);
    entries.push([start, middle, left], [middle, end, right]);
  } else {
    let raw = breaks[id] ?? cap;
    if (raw.length > 42 && !raw.includes('|')) {
      let words = raw.split(' '),
        k = Math.round(words.length / 2);
      raw = words.slice(0, k).join(' ') + '|' + words.slice(k).join(' ');
    }
    entries.push([start, end, raw]);
  }
}
const flat = (s) => s.replace(/[|\s]+/g, ' ').trim();
assert.equal(flat(entries.map((x) => x[2]).join(' ')), flat(cues.map((c) => c.caption ?? c.say).join(' ')));
const output =
  entries
    .map(([start, end, words], i) => {
      const lines = words.split('|');
      assert.ok(lines.length <= 2 && lines.every((w) => w.length <= 42), words);
      assert.ok(end <= frames && end > start && (!i || entries[i - 1][1] <= start));
      return [i + 1, timing(start) + ' --> ' + timing(end), ...lines].join('\n');
    })
    .join('\n\n') + '\n';
writeFileSync('out/nearest-driver.en.srt', output);
console.log(entries.length + ' subtitles checked for timing, wording and width.');
