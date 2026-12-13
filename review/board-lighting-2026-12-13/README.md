# Desktop board review · 13 December 2026

**In development / Đang phát triển**

**Not for construction / Không dùng để thi công**

The [study and limitations](../../docs/electrical-grid/board-lighting-review.md) cover the recommended layout and 12 built-in scenes. The pictures below are project viewer captures from a disposable desktop Chrome profile at 1440 × 900. They show software states only.

| Balanced evening | L2 split trim | DB-2 isolated |
| --- | --- | --- |
| ![Main board](main.png) | ![Rear wall at 40 percent](dimmers.png) | ![Requested lights queued](isolated.png) |

| Supply restored after reload | Daytime visit in Vietnamese |
| --- | --- |
| ![Tower board](tower.png) | ![Visit view](visit.png) |

## Repeat the checks

Run from the repository root with Chrome and the web project's Playwright dependency installed.

```sh
node scripts/verify_board_lighting.cjs
HEADED=1 PLAYWRIGHT_MODULE="$PWD/web/node_modules/playwright" node scripts/verify_board_browser.cjs /tmp/thach-bi-boards
HEADED=1 PLAYWRIGHT_MODULE="$PWD/web/node_modules/playwright" node scripts/verify_exterior_visit_lighting.cjs
```

- The study reproduced the [per-item schedule](../../docs/electrical-grid/board-controls.csv), checked feeder and event paths, and tested saved scenes, supply restoration, feeder undo/redo, live and isolated imports and E1.
- Chrome passed the dimmer and feeder interactions, reload, one-time backup and migration with a deleted and a re-aimed head, and visit-only storage checks. Storage access was checked from the start of the visit document, after the outgoing editor's last save. No viewer page or console errors were observed.
- The desktop exterior check retained 133 visit-controlled lights and five maintained signs in both viewer modes. The exterior subset drew zero in daylight and an estimated 1,586.8 W in the evening visit. The balanced service is a separate scene.
- The six refreshed register workbooks retained the same keyed equipment and route records and manual inputs as the parent snapshot. The exported layout comparison showed 28 yaw/tilt edits with no mounting-point changes. Only the DB-2 supply polyline changed.

## Full-service audit

`node scripts/verify_simulator.cjs --report --estimates` passed the calculation checks with unmet design targets retained. All 356 four-block book samples reached 200 lux, and the wing minimum was 321 lux. The light-through-fan check passed. All off retained 15 W of signs on the default layout.

Feedback margins remain low at the ambo (0.9 dB) and altar (1.4 dB). The wing STI minimum and mean were 0.410 and 0.484 against 0.45 and 0.50. Only 61% of sampled seats reached the air movement target. The free-air estimate is about 3.5 air changes per hour. These outputs require specialist review and field measurements.

## Coordinated exports

Both 72-page A3 sets passed the [drawing checks](../../docs/electrical-grid/print-drawings.md) with zero layout warnings. The eight Vietnamese system booklets cover 92 pages. Both languages share identical source geometry and vertex chains. Visual samples included the H-side feeder sheet and the English pages 7 and 8 after reserving clearance beside the coordinate table. The 13 December [electrical review](../../docs/electrical-grid/safety-efficiency-review.md) matched a fresh calculation.
