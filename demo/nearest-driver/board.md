# Why Uber Doesn't Always Send You the Nearest Driver.

A two-minute, 16:9 YouTube film at 30 fps. An invented arena district at blue hour, blue glass and concrete, sodium street lamps, coral brake lights, a white pickup pin, a gold car and a blue one. Stay with the same concertgoer through one request. Hero vehicles keep their colors, and Leo appears only at the reveal. Slow down for the matching puzzle. Visualize simultaneous data updates with the two stable identities. No real rider data or screenshots.

## Storyboard

| Cue | Spoken landmark | Starting view, action and landing | Readout | Score or foley | Review frame |
|---|---|---|---|---|---|
| show | The concert ends. You open Uber. | Orbit ribbed arena at blue hour. A white locator rises at the curb | YOU | crowd wash | 47 |
| gold | The nearest car, in gold, is two minutes away. | Rise above the intersection. Trace gold to your pin | 2 min | two bright notes | 127 |
| blue | Why offer your ride to the blue car, three minutes away? | Widen to include the blue approach and reveal the question | 3 min and film title | bass lift | 215 |
| rewind | Let's rewind. | Traces withdraw into the arena. Dive toward the signal | none | reversed air | 276 |
| gps | Your phone estimates its position by timing signals from GPS satellites. | Signal pulses descend toward same curb pin | GPS | glass echo | 395 |
| bounce | Reflections off buildings can put you across the street. | Bounce a path off the facade. Offset the fix and widen the uncertainty circle | none | second echo | 503 |
| snap | You drag the pin back to the arena. | The drifting pin settles on the entrance | Pickup | click | 574 |
| grid | Uber's H three index groups locations into cells, mostly hexagons. | Climb and roll into the city grid, grow cell outlines from the pin | H3 | cascading plucks | 702 |
| cells | Each has an address for counting nearby drivers and requests. | Highlight one cell and light up observations in its neighborhood | cell ID, counts | ticks | 820 |
| surge | As fans pour out, demand can outstrip supply. That's when surge pricing can kick in. | Rider lights spread out around venue. Hex volumes lift into an amber island | Surge pricing | swell | 968 |
| balance | Higher prices can attract more drivers, while some fans wait. | Move blue points inward and let demand recede | counts | release | 1096 |
| tap | You accept the price and tap request. | Return to the arena, tap and send the request | Request ride | press | 1177 |
| route | How soon could each driver reach you? | Dive along the route toward blue car and reveal a line of tail lights | none | pass by | 1246 |
| pings | Uber maps drivers' GPS updates onto roads, | Scatter measured points along a boulevard, align to the asphalt | GPS | soft ticks | 1333 |
| measure | revealing how long each stretch took to drive. | Time successive street crossings with a luminous probe | example seconds | ping | 1414 |
| forecast | But look ahead. Traffic's backing up. | Additional taillights converge in a queue and a section heats up | Live traffic | rumble | 1487 |
| model | To forecast travel times, Uber's Deep E T T uses a Transformer. | Lift traffic layers from the street in light paths toward a single span | DeepETT and Transformer | rising synth | 1606 |
| weigh | The model learns to weigh live traffic, historical patterns, and conditions on connected roads. | Reveal three strands of observations. Feed neighborhood and history into the road | Now, Usual, Nearby | arpeggio | 1771 |
| jam | A sudden slowdown can outweigh the usual Friday rush. | Strong live strand takes focus, target section elongates timing | seconds | hit | 1890 |
| sum | Routing adds the predicted times along a path for an initial estimate. | Rise to overhead and trace three segments in succession | 45 + 75 + 60 seconds | triplet | 2013 |
| fast | Gold really is faster. Here's the catch. | Pull back to both options at arena, emphasize the closest | 2 min | drop | 2107 |
| leo | Leo requests a ride around the corner. | Reveal Leo on the far curb, pulse both pins | LEO | call | 2182 |
| batch | Uber can wait a few seconds to match nearby requests in batches. | Enclose both requests and cars in a shared field | Batched matching | muted ticking | 2290 |
| graph | Picture a graph linking each driver to each rider. | Lift cars and riders into two ordered columns. Trace four candidate edges | YOU, LEO | stereo sweep | 2389 |
| weights | Label each line with a pickup time. | Lock nodes. Place four ETA weights by the lines | Example • minutes | soft notes | 2461 |
| puzzle | The puzzle? Pick one line per driver and rider, with the shortest combined wait. | Keep graph fixed and preview competing choices | Lowest total wait | staccato | 2585 |
| first | Say you get gold. You wait two minutes. | Pulse the gold link to You | 2 min | pluck | 2681 |
| long | Blue takes seven to reach Leo. That's nine minutes total. | Blue link to Leo activates. Combine durations | 2 + 7 = 9 | low note | 2774 |
| switch | Swap them. Blue reaches you in three. | Release both edges. Draw blue to You | 3 min | sweep | 2856 |
| short | Gold gets to Leo in one. | Light the other link in gold | 1 min | tap | 2910 |
| four | Four minutes total. You wait one extra minute. Leo saves six. | Show combined weight then individual changes | 9 to 4 min, +1 and −6 | resolution | 3014 |
| aim | The average wait drops from four and a half minutes to two. | Translate total into average and settle back into the city | 4.5 to 2 min | downbeat | 3122 |
| accept | Your driver accepts. | Return focus to the blue car and mark acceptance | Accepted | chime | 3181 |
| sync | Across servers, Uber needs consistent records of your trip and your driver. | Separate layered record stacks over night city. A signal fans out from car | TRIP, DRIVER | pulses | 3290 |
| commit | One database transaction can update both, or neither. | Two writes converge and commit simultaneously | Matched and En route | chord | 3400 |
| end | Three minutes later, blue pulls up. | Cut to tracking shot of blue sedan slowing at the original pin | 3 min later | road rush | 3475 |
| answer | Your extra minute saved five minutes between you. | Settle alongside the blue pickup and look back to the arena | 5 min saved | sustained coda | 3552 |

## Source decisions

- [Uber on matching](https://www.uber.com/us/en/marketplace/matching/) describes batching over seconds and the objective of reducing average waits. Local operations, eligibility and other objectives vary. An offer needs acceptance.
- [Urban GPS](https://www.uber.com/gb/en/blog/rethinking-gps/) explains satellite timing and reflected signals. The curb correction is manual in this scene.
- [H3](https://www.uber.com/us/en/blog/h3/) describes spatial buckets, pricing and dispatch analysis. The animated local grid is illustrative, not a claim that every H3 cell is a regular hexagon, or that it alone picks drivers.
- [Surge pricing](https://www.uber.com/us/en/marketplace/pricing/surge-pricing/) discusses local imbalances and how people may respond. The animation illustrates one scenario before requesting, with no rate formula.
- [DeepETT](https://www.uber.com/us/en/blog/scaling-real-time-traffic/) describes map matching, a Transformer combining multiple views of traffic, segment forecasts, routing and an initial sum. [DeepETA](https://www.uber.com/us/en/blog/deepeta-how-uber-predicts-arrival-times/) describes refinement. The film stops at the initial sum, and makes no claim that the Transformer assigns trips.
- [Uber's simulated marketplace](https://www.uber.com/us/en/blog/simulated-marketplace/) gives a weighted bipartite matching example. Our two-by-two illustration assumes two eligible single-rider trips with both offers accepted. Four invented pickup ETAs, in minutes. Gold to You 2, Gold to Leo 1, Blue to You 3, Blue to Leo 7. Totals 9 and 4, means 4.5 and 2. This teaches the objective and does not purport to reproduce production code.
- [Fulfillment architecture](https://www.uber.com/us/en/blog/fulfillment-platform-rearchitecture/) describes coordinating updates to related entities in one read-write transaction. The paired records illustrate atomicity. Client notifications may follow later.
