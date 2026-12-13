# Thạch Bi · Exterior stone review · 13 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

[Drag to compare the three views](compare.html) · [Courtyard](hero-day.jpg) ·
[Evening front](front-evening.jpg) · [Tower capital and rose](pier-day.jpg) ·
[Lanterns](crown-day.jpg) · [Rear](rear-day.jpg)

| Detail | Before | Revised | Camera → target in metres · vertical field |
| --- | --- | --- | --- |
| Tracery, niche crests and pier grooves | [Front](centre-before.jpg) | [Front](centre-day.jpg) | (−9, 13, 3) → (3, 14, 0) · 50° |
| Arches, capitals and louvres | [Towers](tower-before.jpg) | [Towers](tower-day.jpg) | (−14, 14, −20) → (2, 22, −9) · 47° |
| Corner leaves and roundels at eye level | [Arcade](arcade-before.jpg) | [Arcade](arcade-day.jpg) | (8, 1.6, −16) → (12, 3, −10) · 55° |

The comparison uses actual renders from the desktop viewer in Chrome
158.0.8127.109, 1440 × 900, pixel ratio 1, four seating blocks, drawn frame,
roof on, grid off and joinery open. The starting branch was at `b4f1c74`
with the unfinished entrance, ceiling, altar and rear surface studies from
12 December still present. The three comparison cameras are identical
between passes. The capture session masked the eleven Marian materials on
publication hold H8. The blank door lunettes in the review are intentional.
No source artwork was replaced and no CAD drawing is included.

[Day](day.jpg) and [evening](evening.jpg) use the same V1–V12 cameras and
576 × 360 reductions as the [previous review](../pew-and-dais-2026-12-12/README.md).
The separate offline check exercised two seating blocks, both frame modes,
roof visibility, neutral colours and restoration of the reference finishes.
Light graphics retained the ornament and skipped the new contact texture.
The rear and deep tower returns still read flatter than the sunlit front.
The evening wash leaves parts of the lower towers dark. The visible fans
and supports remain on [engineering hold](../../docs/engineering/central-view-constraint.md).

## Desktop cost

An automatic-resolution daylight pass used 90 moving animation-frame
intervals after 15 lead-in frames. With vertical field 50°, the eye at
(−45 + 0.05i, 4, −9 + 0.07i) looked at (3, 15, 0) for i = 0…105.
The desktop averaged 31.5 frames/s, with 32.4 ms median and 33.9 ms
90th percentile. Pixel ratio stayed at 1. The texture took 648 ms once
in the separate final capture and uses 12,902,400 bytes before mipmaps.

The evening stress check instead waited for a GPU pixel read after every
render. The table shows median elapsed milliseconds, including that wait.
Each row used two warmups, nine measured samples, a 0.024 m advance in
X per frame and a 47° field. These are single-machine comparisons.
Other machines, longer walks and sustained frame rates remain unverified.

| Start → target in metres | Before → revised ms | Draw calls | Added triangles |
| --- | ---: | ---: | ---: |
| (−40, 4, −6) → (4, 14, 0) | 68 → 70 | 1,344 → 1,345 | 18,480 |
| (−14, 14, −20) → (2, 22, −9) | 56 → 59 | 132 → 133 | 18,480 |
| (12, 2, −26) → (21, 4, −10) | 108 → 110 | 1,102 → 1,102 | 18,288 |

## Evidence and limits

- [Shared section and sources](../../docs/exterior-23102026/decoration-inventory.md#hollow-pier-flutes--13-december-2026)
  and [display method](../../docs/decoration-finishes.md#exterior-mineral-finish-and-relief--13-december-2026).
  The native check verified 217 witness records. Separate front, tower and
  side profile checks passed against the unchanged local DXF. No new
  relief depth or material is drawing-approved.
- Model, exterior and side coordinates, site layers, desktop pixel checks,
  exterior lighting, texture policy, performance policy and cinematic
  checks passed. The offline and visit-only lighting checks both found
  133 exterior fixtures. No equipment or circuit was added or repositioned.
  Layouts, route points, register fields, analysis inputs and plans are
  unchanged. No schedule, workbook or plan regeneration was needed.
- The web checks used Node 22.22.2, below the project pin. Lint, type
  checks, 116 unit tests, build, boundary checks and 14 browser tests
  passed. No deployment or publication review took place.
- The [lower pier screen](../../docs/exterior-23102026/rear-and-roofline.md#lower-pier-verification--13-december-2026)
  passed after correcting the retired shaft names and counting the rear
  pieces before removal. All 32 original pieces are accounted for.
- The strict simulator check stopped at the existing “No design warnings”
  assertion, with 0.9 dB ambo and 1.4 dB altar microphone feedback margins.
  The preceding calculation audit also reported wing speech clarity of
  0.410 minimum and 0.484 average against targets of 0.45 and 0.50, and
  roughly 3.5 air changes per hour. Those later figures were not remeasured
  in this pass. The visual work makes no claim of improved system performance.
