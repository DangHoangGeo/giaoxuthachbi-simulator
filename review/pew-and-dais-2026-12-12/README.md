# Pew and sanctuary floor review · 12 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

[Day, V1–V12](day.jpg) · [Evening, V1–V12](evening.jpg) · [Long pews in the offline viewer](two-blocks.jpg)

## What to look for

| Detail | Before, `07c82bf` | Revised |
| --- | --- | --- |
| Aisle view of the walnut end, brass cross and shadow under the kneeler | [Before](pew-before.jpg) | [After](pew-day.jpg) |
| Altar foot, chair legs, planter and stone column base | [Before](dais-before.jpg) | [After](dais-day.jpg) |

The upper bead follows the curve of the timber. The lotus sits below the
cross, with a lower contrast than the gilding on the sanctuary columns.
The floor darkens gently near the furnishings and stays bright on the
processional axis. The evening view still loses some definition on the
bright altar linen. The entrance wall and rear façade remain plain.
The fan supports are visible in the interior views and remain on
[engineering hold](../../docs/engineering/central-view-constraint.md).

## Capture record

These are viewer renders in headed Chrome 158.0.8127.109 on desktop,
1440 × 900 at pixel ratio 1. Presentation mode, roof on, drawn frame,
grid off. Four seating blocks in visit-only mode except for the two-block
offline detail. The capture session masked the eleven Marian art materials
under publication hold H8. The viewer files retain their original artwork.

The detail views use the closed joinery in Explore. Coordinates are X, Y, Z
in metres. The pew camera is (18.5, 1.35, 0.2), looking at (20, 0.68, 1.6)
with a vertical field of view of 48°. The dais camera is (40.9, 2.45, 2.4),
looking at (44, 1.48, 0) at 53°.

The sheets use open joinery and the [design programme](../../docs/design-excellence.md#fixed-review-viewpoints).
Each panel is reduced to 576 × 360. V1–V6 follow the [baseline eye positions and angles](../interior-baseline-2026-11-10/README.md).
V7 faces +X at 1.45 m above the dais. V8 looks across the dais toward −Z
at 1.60 m above the floor. V9–V12 use these perspective cameras.

| View | Position | Target | Vertical field of view |
| --- | --- | --- | ---: |
| V9 | (−48, 12, 0) | (3, 16, 0) | 47° |
| V10 | (−57, 39, 60) | (19, 11, 0) | 30° |
| V11 | (23, 16, −70) | (23, 16, 0) | 41° |
| V12 | (110, 14, 0) | (50, 14, 0) | 39° |

## Verification

[Desktop pixel check](../../scripts/verify_display_finish_browser.cjs) measured
the median display luminance of a 7 × 7 pixel patch with the furniture
effect off and on. The camera looked vertically down from 0.34 m above the
paving. Values are differences on a 0–255 display scale. They are unrelated
to measured lux. The initial trial missed long benches because their new
parents still had stale world transforms. The final check updates the
ancestor transforms before reading the part bounds.

| Sample X, Z (m) | Four blocks | Two blocks | Four again |
| --- | ---: | ---: | ---: |
| Short pew (8.75, 6.60) | 32 | 0 | 32 |
| Long pew (8.75, 4.45) | 0 | 63 | 0 |
| Centre aisle (8.75, 0) | 0 | 0 | 0 |
| Altar foot (43.61, 0) | 16 | 16 | 16 |

- The [model check](../../scripts/verify_model.cjs) verifies both outward
  panels and brass crosses on each of 92 short and 34 long pews. It
  retains the clearance checks and counts 7,441,781 architectural triangles.
  Point sightlines to the altar remain blocked at 80 of 276 sampled seats
  in four blocks and 94 of 272 in two blocks.
- The construction, viewer performance and cinematic checks passed.
  Both desktop capture modes logged zero browser errors. The offline check
  restored the original maps after the neutral finish, switched between
  reference and drawn frames and exercised the roof cutaway by day and evening.
- Web lint, typecheck, 116 unit tests, production build, packaging checks and
  14 browser tests passed. Local Node 22.22.2 is below the pinned 22.23.x.
- [Finish method](../../docs/interior-finish.md#furniture-shadows-and-walnut-pews--12-december-2026)
  and [buffer accounting](../../docs/simulator/performance.md#furniture-finish--12-december-2026)
  describe the display costs and limits. Frame rate on parish hardware is unverified.

Neither seating schedule changed. The equipment and electrical routes,
analysis geometry, controls and issued source drawings have no changed fields.
The plan, electrical exports, six category registers and summary report
were left unchanged.

The simulator calculation audit (`node scripts/verify_simulator.cjs --report --estimates`)
ran on the daylight and walk revision before this display study. It passed
the calculation checks, including electrical and tour checks. The default
scenario still has low ambo and altar feedback margins (0.9 and 1.4 dB).
Wing STI has a minimum of 0.410 and mean of 0.484 against goals of 0.45
and 0.50. Estimated ventilation is 3.5 air changes per hour against the
study target of 4–6. No engineering hold is closed.
