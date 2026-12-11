# Desktop realism and navigation review · 4 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

Baseline is `0a199fb` on `main`. Review used headed Chrome 158.0.8127.108 with the
Apple M1 Pro Metal renderer at 1440 × 900 and a device scale factor of 1. The
camera, model and display settings are reproducible from the inputs below.

## Appearance

With the roof on, the façade and veranda were inspected by day, the nave by day
and evening, and the sanctuary in the evening. Daylight stayed fixed at both entrance and veranda
thresholds and was restored after an evening visit. The existing aperture light
adds local sky light. The new reflected fill is warmer and limited to interior
surfaces. [Daylight method](../../docs/interior-finish.md#continuous-daylight--4-december-2026)

These JPEGs are captures of the actual visit-only viewer at full preview
resolution. Positions and targets are X, Y, Z in metres. Roof on, grid off,
open joinery, four seating blocks and the drawn frame. Textures held under H8
were masked in the capture session.

| View | Camera | Target | Vertical field of view |
| --- | --- | --- | ---: |
| [Daylight veranda](veranda-day.jpg) | (13, 1.28, −8.60) | (25, 1.48, −8.35) | 58° |
| [Evening sanctuary](sanctuary-evening.jpg) | (32.30, 2.50, 0) | (47.50, 5.70, 0) | 53° |

## Desktop movement and rendering

The keyboard walk began at X 1.15 m on the centreline, crossed the three
0.16 m entrance risers and stopped beyond X 2.25 m. Table entries show the
camera's vertical movement in the frame that first reached the new floor.
Both candidate modes stayed within the clear path and returned to 1.60 m
above the landing after stopping. The two-block pews, reference frame, roof
cutaway and their normal viewing settings were also exercised in both modes.

| Session | First riser | Second riser | Third riser |
| --- | ---: | ---: | ---: |
| Baseline visit | 16.0 cm | 16.0 cm | 16.0 cm |
| Revised visit | 1.5 cm | 9.6 cm | 11.7 cm |
| Revised offline | 1.5 cm | 10.7 cm | 11.2 cm |

The sanctuary's fitted relief and sculpture use 42.9 MB less display buffer
storage in the model check. The architectural triangle count is 7,441,781 in
both revisions. The separate carving-only comparison kept every matched frame
within five luminance steps per pixel. Frame-rate impact on parish hardware
remains unmeasured. [Buffer accounting](../../docs/simulator/performance.md#sanctuary-carving--4-december-2026)

## Software checks

- `verify_model.cjs` checked drawing-led geometry, sanctuary relief masks and
  clearances, seating and the triangle stream of mirrored indexed carving.
  `verify_construction.cjs` checked layer ranges and 102 model grid spacings.
- `verify_display_finish_browser.cjs` checked day/evening/day, the crossing
  of the previous daylight boundaries, and contact shading on real mouldings
  and synthetic flat surfaces. `verify_gpu_lighting.cjs` checked 32 lighting
  comparisons with zero difference in colour channels.
- `verify_cinematic.cjs` and `verify_viewer_performance.cjs` passed. The
  headed desktop capture and navigation sessions reported zero browser errors.
- Public packaging, lint, typecheck, dependency audit, 116 unit tests, production
  build, build-boundary check and 14 desktop browser tests passed locally. The
  local runtime was Node 22.22.2 with npm 10.9.7. Dependency installation used
  an engine-check override for the repository's pinned Node 22.23.x.

## Engineering impact

The work covers display geometry storage, display illumination and camera
motion. The existing plans, equipment layout, route exports and the six Excel
registers use the same engineering inputs. Existing holds include fan
concealment, low ambo and altar feedback margins (0.9 dB and 1.4 dB), wing
speech clarity (minimum STI 0.410) and ventilation (3.5 estimated air changes
per hour against the study's 4–6 target). [Central view constraint](../../docs/engineering/central-view-constraint.md)
