# Printable electrical review drawings and 3D sequence

Implemented 9 October 2026 for the **local default model**. These are design-development review sheets, not approved installation, fabrication, procurement or construction documents. The current sheets include the [held wing lighting/fan review](../engineering/wing-review.md), with matched equipment, routes and category registers. The wing proposal remains on the engineering branch because noise, speech, air, photometry and physical installation criteria are unresolved.

## Rebuild the paper set

The reusable [Python program](../../scripts/build_review_drawings.py) generates [the English A3 PDF](../../output/pdf/thach-bi-electrical-review-A3.pdf) and [the Vietnamese A3 PDF](../../output/pdf-vi/thach-bi-electrical-review-A3-vi.pdf), each with its own sheet index, equipment coordinates, route vertices, complete model snapshot and SHA-256 manifest. It invokes the small [Node adapter](../../scripts/export_print_model.cjs) to evaluate the actual viewer geometry, catalogue, default equipment and electrical routing. It does not scrape an old screenshot, read browser storage or edit workbooks.

From the project root, with Python 3 and Node.js installed:

```sh
python3 -m pip install -r scripts/requirements-drawings.txt
python3 scripts/build_review_drawings.py
python3 scripts/build_review_drawings.py --language vi
```

The dependency file includes ReportLab for generation and pypdf/pdfplumber for verification. The same command may use a configured Python runtime with these packages already installed. `--language en` is the default and writes to `output/pdf/`; `--language vi` writes to `output/pdf-vi/`. `--output /absolute/folder` selects a different output folder. A folder containing the other language's PDF or manifest is refused before writing. Generated named files are replaced after successful validation/build; unrelated files are preserved. A failed model, register, font or translation validation leaves the previous set intact. Keep each PDF and its companion manifest/CSVs together.

The [Vietnamese translation module](../../scripts/review_drawings_i18n.py) translates titles, drawing labels, equipment names/categories, notes and all nine coordination tasks and holds. It uses local [Noto Sans fonts and their license](../../scripts/fonts/README.md), subset-embedded with Unicode mappings; no font download or installed system font is required. Vietnamese accents are retained. Missing translations or missing glyphs stop publication. Stable equipment, route, circuit, board, grid and revision identifiers, units and exact source-file references retain their form. The full source snapshot and numeric CSVs preserve the canonical source language and machine-readable column names for audit; they are identical in both language folders. No translation changes coordinates, lengths, quantities, product status, manual-control status or engineering holds.

After a coordinated equipment addition, removal, move or specification change in the **owning default model**, first complete its engineering/software checks and refresh the matched sources:

```sh
node scripts/verify_simulator.cjs --electrical --export-electrical
node scripts/build_equipment_register.mjs --verify-workflow
python3 scripts/build_review_drawings.py
python3 scripts/build_review_drawings.py --language vi
python3 scripts/verify_review_drawings.py
python3 scripts/verify_review_drawings.py --language vi --compare-language output/pdf
```

The register command needs the artifact runtime described in the [preservation workflow](register.md). It preserves engineering inputs and retired IDs; never replace a workbook by hand to bypass that workflow. Review the generated diffs and counts. The Python program refuses fresh-model versus saved-JSON differences, stale source fingerprints, unsupported units/schema, stale register manifests and changed workbooks. It independently recomputes every 3D centreline length and checks unique IDs, equipment connections and drawing coverage. The verifier also checks printed equipment descriptions, all stage tasks/holds, Unicode font embedding, source/geometry equivalence between languages and refusal to overwrite the other language. No threshold or physics parameter is adjusted by printing.

**Browser-edited layouts are separate.** Export and reconcile them using the register workflow before adopting them into the default design. Running the Python command does not capture an unsaved browser edit. The manifest states this scope; importing arbitrary JSON into this builder is intentionally unsupported.

## Read and print

Print **A3 landscape, 100%, no fit-to-page** and measure the 100 mm calibration bar on the cover. The current full-model plan is 1:250 (the tower and courtyard equipment widened the bounds), the height projection 1:500 and the tower sheet 1:150. Scales are computed from source bounds and may increase for a larger future model; each sheet states its actual scale. A resized A4 print has a different scale.

Each populated circuit/zone gets a sheet, plus a distribution sheet. Long equipment lists continue onto additional sheets. Top views show X/Z and height views show X/Y with all Z superimposed. These are **grid-based electrical projections**, not complete architectural floor plans or structural support drawings. Original drawing/workbook dimensions and outstanding survey conflicts remain governed by `docs/layout_design/`; the snapshot retains the model grid's source, revision, assumptions and unresolved records.

Equipment labels, source enclosures and trunk/feeder references link to the coordinate table and unique route index. Branch references beside each equipment coordinate identify its route-index entry. `R001` style references are local to that issue; the full route and equipment IDs are the stable identities. Circles mark equipment, squares mark enclosures; power is solid, audio dashed and microphones dotted. Crossing/overlapping projections do not establish junctions. Use ordered CSV vertices and the 3D inspector to disambiguate height and connectivity.

Coordinates are model reference points, not terminal/anchor set-out points. Three decimals are display precision, not surveyed accuracy. Drawn lengths exclude spares, terminations and installation allowance. Shared context repeats across sheets but the route index owns every route once. Full audio home runs already include their own upstream path; adding shared bundle lengths again would double-count. No conductor size, protective rating, cable quantity or terminal is invented.

### Set-out aids for installers (31 October 2026)

The sheets now carry what a worker needs to mark conduit positions on site, all derived from the same default model and checked by the verifier:

- **Building context on every plan.** Grey lines are a horizontal cut through the actual viewer meshes (walls, piers, columns, sanctuary and tower fabric) at +1.00 m, made by [export_print_model.cjs](../../scripts/export_print_model.cjs). Furniture, trees, glass and joinery leaves are left out. It is a MODEL TRANSCRIPTION for orientation, not a measured plan.
- **Riser triangles.** Each vertical run of 0.25 m or more is marked on the plan in its route colour, so the walls, piers and columns that need a chase or vertical conduit are visible.
- **Grid set-out.** The coordinate table adds the nearest grid axis and offset for each item, for example `5+1.20/D-0.35` = 1.20 m past axis 5 toward the sanctuary and 0.35 m from axis D toward B. Height `h` is above nave floor +0.000; on the dais (+0.80) or side floors (+0.16) subtract the local floor level. A point exactly halfway between two axes is given from the lower axis.
- **TW-01, tower fronts.** A vertical cut of the model at X = +0.05 m (the conduit plane of the tower routes) for towers B and H at 1:150, with tower routes, equipment, DB-2/EB-1 and the CAD storey levels. Its table groups every riser in the tower front wall once, with the horizontal clearance to the traced CAD arch envelopes (ground and stage arches, which contain the louvres, roses and paired openings). Board risers in the H-tower room are marked as room-face runs. The model is mirrored against the CAD sheets (ENG-027): the sheet names towers by grid letter only.
- **IM-01, installation note key.** Each distinct model installation note is printed once with a code `I01`…; circuit sheets and the set-out schedule cite the codes.
- **RS, route set-out schedule.** Every route once, in route-index order, with each vertex from the source end as grid set-out and height. A vertical step repeats only its new height (`h+7.65`).

Current tower finding: the risers from +15.85 m pass 0.06 m from the stage 3 arch envelope, the stage 2 risers 0.13 m and the stage 4 risers 0.22 m (ENG-042). The verifier recomputes the grid set-out of every equipment row and every vertex of all route chains independently.

### Tài liệu riêng theo hệ thống, tiếng Việt (31 October 2026)

The Vietnamese build also splits the set into eight smaller PDFs in [output/pdf-vi/theo-he-thong/](../../output/pdf-vi/theo-he-thong/), one per purpose, written for parish members and installers without electrical training. They come from the same snapshot as the full Vietnamese set, so IDs, route references (`R…`), installation codes (`I…`) and sheet codes (`E-…`) match it.

| File | Content | Circuits |
| --- | --- | --- |
| `01-am-thanh.pdf` | Sound: loudspeakers, microphones | A1, A5, A2, A3, MIC |
| `02-quat-va-thong-gio.pdf` | Fans and exhaust | F1, F2, F4, F5, V1, V2, V3 |
| `03-den-trong-nha-tho.pdf` | Interior lights, roof uplight, Stations of the Cross | L1, L2, L3, L8, LA, LS |
| `04-den-ngoai-troi.pdf` | Veranda, path, step and side-door lights (DB-1) | L4, L5 |
| `05-den-mat-tien-thap-va-le-hoi.pdf` | Façade, towers, statues, festival lights (DB-2/EB-1), with TW-01 | L6, L9, L10, L7 |
| `06-den-thoat-hiem.pdf` | Exit signs | E1 |
| `07-o-cam-va-nguon-su-kien.pdf` | Sockets and tower event power | P1, P2, P3, P4 |
| `08-tu-dien-va-duong-cap.pdf` | Boards and feeders between boards | distribution |

Each PDF opens with two plain-language guide pages. **HD-01** says what the system is for, lists its circuits in everyday words, explains every drawing symbol and lists when to stop and ask (system-specific holds first, then the common ones). **HD-02** shows how to find a point on site from the grid, with a drawn example, the B/H naming rule (ENG-027), the local floor levels and a worked example from that package. Then follow its circuit sheets with plain notes, TW-01 when the system has equipment or risers in the tower fronts, a device and board list (**DS**) sorted by circuit with grid set-out, height, installation code and sheet, the installation codes it uses (**IM-01**) and its route set-out schedule (**RS**). Shared feeders and trunks appear in every package that uses them, as context.

The package texts are in [system_packages_vi.py](../../scripts/system_packages_vi.py). Every circuit must belong to exactly one package; a new circuit stops the Vietnamese build until it is added there. The Vietnamese verifier checks the split, each device list and plan table against the snapshot, every route vertex chain, the guide texts and text layout. The packages carry the same `KHÔNG DÙNG ĐỂ THI CÔNG` status and holds as the full set; their plain wording adds no engineering approval or product choice.

## Step-by-step 3D review

Open [OPEN_CHURCH.html](../../Thach_Bi_Viewer/OPEN_CHURCH.html), then **Simulator → Wiring → Start 3D walkthrough**. Previous/Next review step changes the selected system and camera. Reset stage view restores the current stage after exploring an individual circuit. End walkthrough restores the prior electrical filters, mode and architectural visibility; camera position is left at the last review view.

The nine stages cover survey/coordination, distribution, concealed containment, lighting, sound/microphones, fans/ventilation, exit functions, powered decoration, and inspection/commissioning/handover. Each stage has its task and an explicit engineering hold. The same [stage source](../../Thach_Bi_Viewer/simulator/installation-review.js) supplies the PDF sequence sheets; its reviewed Vietnamese translation is maintained in the translation module without editing viewer source text. Containment is an all-system coordination view; it does not simulate actual pulling order or isolate individual conductors. Empty stages are legitimate where no equipment of that class is installed.

This is a **proposed coordination sequence**. It does not mark work complete, release holds, operate switches, authorize energization, choose fixings, or constitute a contractor's approved method statement. Keep equipment/route inspection and simulator controls separate. Physical construction requires checked design and the responsible professionals' installation and commissioning procedures.

## Status and verification

Each 13 December 2026 set has 72 A3 landscape sheets, 374 connected items, 435 routes, 3,149 route vertices and 32 drawing scopes. The eight Vietnamese system booklets contain 92 pages. See the [coordinated review](board-lighting-review.md). The previous set had 68 A3 landscape sheets, 372 connected items, 429 current routes and 3,157 current route vertices, built on 31 October 2026 from commit `464f5d9` (30 circuit/zone scopes, TW-01, EQ, RI, IM-01, RS and SQ). The Vietnamese system packages from the same build have 89 sheets in eight files. The 9 October set had 44 sheets, 286 items, 333 routes and 2,749 vertices; the four-light/four-fan wing review before it had 296/343/2,775. Hidden alternatives and non-electrical objects in the category registers stay outside the print scope. The unpowered pictures have no electrical routes. The printing/walkthrough tools themselves change no positions, physics, operating states, route geometry or registers. All lighting, feedback, wing-clarity, air/noise, concealment, supply/product, mounting/access and life-safety holds remain in [issues](../engineering/issues.md).

The lighting walkthrough stage and its translated paper sheet direct reviewers to the matching current per-seat calculation report; the stale four-seat baseline sentence has been removed. The [historical wing review](../engineering/wing-review.md) reports 40 of 368 reading points below 200 lux in its full-service case, including 36 of 80 wing points, with a wing minimum of 121.599 lux. The previous four-light comparison's nominal whole-church minimum of 203.70 lux is superseded for the current two-light layout. Other scenes and light-output sensitivity also need review. Neither language set establishes that the lighting design is accepted.

The earlier English delivery and desktop viewer evidence are recorded in the [print/sequence review record](../../review/print-sequence-2026-10-09/README.md) and [previous Vietnamese drawing review](../../review/vietnamese-drawings-2026-10-09/README.md). Earlier bilingual checks, preservation audit and rendered inspections are recorded in the [matched wing export evidence](../../review/wing-revision-2026-10-09/exports/README.md). The private/public architectural web viewer is unchanged; these tools belong to the local full simulator.
