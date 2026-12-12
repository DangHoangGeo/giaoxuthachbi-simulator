# Stone around the three entrances and twin towers · 13 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

[Three bays](centre-day.jpg) · [Carved entrances at dusk](portal-evening.jpg)

| Compare against 2a0a054 | Before | Rolled section | Camera → target in metres | Vertical lens |
| --- | --- | --- | --- | --- |
| Central entrance | [Flat](bead-before.jpg) | [Detail](bead-day.jpg) | (−2, 4.1, −2) → (2.2, 5.35, 0) | 43° |
| B tower | [Flat](bell-before.jpg) | [Detail](bell-day.jpg) | (−4, 18, −13) → (0.5, 20, −10) | 44° |

These are direct desktop Chrome 158.0.8127.109 renders of the offline visit at 1440 × 900, pixel ratio 1, drawn frame, four seating blocks, open doors and roof on. Eleven H8 materials were masked for the captures only, hence the plain lunettes. No reference art or CAD file is included.

The [front study](../../docs/facade-model.md) and [tower record](../../docs/exterior-23102026/towers.md) describe the source boundaries. The new section takes material out of the former flat face. Native dimensions, fixture coordinates, loads, circuit and route data, model openings and the analysis shell stay unchanged. No register, electrical export or plan revision follows. The earlier renders predate this finish.

- The assembled model passes 169 bounds and 50 aperture checks in `verify_exterior_dwg.cjs`. The model test casts rays at all 12 entrance orders. The upper façade uses 238,920 triangles against a 240,000 limit and retains 173 meshes.
- Matching day renders at the front, tower and side retained 1,345, 133 and 1,102 draw calls. The front went from 8,811,853 to 8,852,525 submitted triangles (+0.46%). These are renderer counters. Concurrent tests affected timings, so they do not establish an interactive frame rate.
- Desktop checks covered day and evening, visit and offline, four and two seating blocks, drawn and reference frames, roof and finish switches. Display, construction, lighting and web checks passed. Evening lighting remains illustrative. No engineering or publication hold is released.
