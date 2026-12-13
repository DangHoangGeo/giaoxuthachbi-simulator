# Reading lights, distribution and board operation · 13 December 2026

**In development / Đang phát triển**

**Not for construction / Không dùng để thi công**

This is a simulation comparison against b1f9ea5. The recommended layout uses aim revision `2026-12-13-reading-aim-1` and route revision `2026-12-13-h-feeder-1`. Open [the desktop viewer](../../Thach_Bi_Viewer/OPEN_CHURCH.html) and choose **Controls → Scenes → Evening Mass · balanced**. The visit defaults and full-service scene remain available.

## Reading coverage

The [study](../../scripts/verify_board_lighting.cjs) uses the [analysis method](../../Thach_Bi_Viewer/simulator/analysis.js) at each book offset, 0.80 m above the local floor. Maintained illuminance is the sum of direct light with model occlusion and room-coupled diffuse light, multiplied by 0.80. The last column repeats the lower-bound check with 0.70. The [lighting brief](../systems/lighting.md) gives a 200–300 lux reading range. The upper end helps flag uneven lighting. It is not a glare test.

| Aim and scene | Blocks | Points | Min / mean / max lux | Below 200 | Above 300 | Below 200 at 0.70 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Previous full service | 4 | 356 | 211.93 / 341.74 / 1128.95 | 0 | 230 | 20 |
| Previous full service | 2 | 352 | 168.60 / 317.22 / 936.28 | 28 | 166 | 70 |
| Revised full service | 4 | 356 | 221.53 / 337.84 / 1107.49 | 0 | 214 | 20 |
| Revised full service | 2 | 352 | 222.33 / 336.50 / 934.40 | 0 | 198 | 16 |
| Balanced | 4 | 356 | 215.58 / 297.49 / 528.25 | 0 | 154 | 42 |
| Balanced | 2 | 352 | 215.79 / 292.95 / 581.42 | 0 | 144 | 32 |

The previous two-block low point was near X 25.90, Z −3.35 m. In [readingPlacement](../../Thach_Bi_Viewer/simulator/design.js), axes 3 through 9 each have one pair of forward tie-beam heads aimed farther out (|Z| 1.00 → 1.60 m) and one pair of outer twins aimed inward (5.60 → 5.20 m). All 28 changes are yaw and tilt only. The model retains the longitudinal targets, anchors, fittings, lens angles, rated outputs, circuits and drops. The saved-layout upgrade backs up to the key ending in `.before-reading-aim` and matches the preceding default pose, name and specification. It skips missing, moved, renamed, hidden or individually re-aimed heads. The revised full-service minima occur near X 15.90 and |Z| 1.60–1.70 m.

The balanced scene keeps the beam heads at full output and trims L59–L62 together to 40% within L2. L6 is at 50%, L8, L10 and LW at 75%. Other groups follow full service, including sanctuary, paths, speech, fans and maintained signs. Balanced minima occur near X/Z 11.30/−1.60 and 11.27/−3.35 m. Check bright points near 7.92/6.54 and 9.04/3.90 m. Neither layout meets the whole range everywhere. Check direct glare, liturgical surfaces, vertical faces, actual dimming curves, fan interaction and aged output with selected photometry and a full-scale trial before adopting this option.

## Demand and controls

| Simulator request | DB-1 local | DB-2 including EB-1 | Whole model | 90 minutes |
| --- | ---: | ---: | ---: | ---: |
| Full service | 4.466 kW | 1.274 kW | 5.740 kW | 8.61 kWh |
| Balanced | 4.283 kW | 0.823 kW | 5.107 kW | 7.66 kWh |

Values are rounded independently. Estimated change is 0.634 kW or 11.0%, about 0.95 kWh for a 90-minute service at constant demand. The calculation uses the [engine](../../Thach_Bi_Viewer/simulator/engine.js) item models with no event test loads. Catalogue estimates and speaker input proxies do not establish site demand, energy bills or available supply capacity.

The [control schedule](board-controls.csv) links all 374 connected items to their paths in the 435-route grid and gives requests for 12 quick modes. Filter by circuit and equipment ID separately. For example, equipment L59 is on circuit L2. The proposed LC-1 rear-wall trim needs independent control within L2. The dimming architecture, channels, driver interfaces, local keypad, terminal assignments, feedback, offline fallback and restart behavior all require electrical and operator review. The [registers](summary-report.md) contain no confirmed channel assignments or line specifications. Keep the [operator rules](controls.md) with the [2D and 3D routing basis](routing.md).

## Remaining coordination

- The H-side feeder reduces drawn length by 8.12 m. The 435 routes total 5,679.376 m on their model centre lines. Shared audio bundles and individual home runs have different quantity bases. These figures do not include cable allowances.
- The [electrical screens](safety-efficiency-review.md) still flag the simultaneous event-load case and long indoor socket runs. The supply, phases, earthing, fault levels, protection coordination, weather exposure, timber fixings and emergency arrangements remain on **ENGINEERING HOLD**. Keep P3 and P4 manual. Do not infer hardware ratings from the switch graphics.
- The rounded signal proximity screen still finds 441 m of loudspeaker paths within 0.30 m of mains, including 271 m within the 0.05 m screen. Review separation, crossings and covered raceways on the H side before accepting the route. Illuminated E1 signs provide no evidence of emergency duration.
- Retain the acoustic, air, sightline and [central-view holds](../engineering/central-view-constraint.md). No fan, speaker or microphone was moved. The [English A3 set](../../output/pdf/thach-bi-electrical-review-A3.pdf) and [Vietnamese A3 set](../../output/pdf-vi/thach-bi-electrical-review-A3-vi.pdf) show the recommended model. Browser-specific layouts can differ.

Run `node scripts/verify_board_lighting.cjs` to repeat the comparison and check the CSV. See the [register workflow](register.md) and [drawing checks](print-drawings.md) for the linked exports. The recorded Git revision in generated evidence identifies the parent checkout at export. The source hashes and routing revision identify this working model.
