# Exterior decoration inventory and shared components

**2 November 2026 · In development / Đang phát triển · Not for construction / Không dùng để thi công.** This is a family-level inventory and evidence map, not a claim that every individual carving has been measured. The current reusable components preserve existing illustrative shapes; they are the foundation for later source-traced detail work.

## Evidence and coordinate conventions

The project basis is the 23 October 2026 DWG, SHA-256 `2dc33f5dd0f9aa07cf9cf8b7867a55e214caf2d042df3b3c5dd9eebb48f7d4ae`. The [exterior review](README.md) and its linked witness JSON files retain handles, source endpoints, transforms and residuals. The [façade record](../facade-model.md) identifies E01B (CAD sheet 1), PT10/PT15, `facade.csv` and the workbook **DWG facade** sheet. Coordinates in the model are metres, X from axis 1 toward sanctuary, Y up from nave floor, Z from D/E midpoint toward H. CAD dimensions have been interpreted as mm; `INSUNITS=1` conflicts with that interpretation (ISSUE-R06). The local PDF guide prohibits scaling its pages. Do not infer depth from elevation or describe software residuals as survey accuracy.

The local, unpublished PDF volume 11 has 25 pages of enlarged vector details: index on p. 2; T01–T14 on pp. 3–16 (E01B front except T14 E02 side); T15/PT15A and T16/PT29 plans on pp. 17–18; T17–T20/E02 on pp. 19–22; T21–T23/untitled ET on pp. 23–25. These identifiers are navigation aids to the CAD, not independent verification or publication permission. ET's orientation and the stage-2 rose discrepancy remain ENG-040; the twelve inside/rear upper faces are derived repetitions, not independently verified. Drawings and overlays remain local under H1.

## Families to develop

Each row refers to visible families, not a count of independently verified instances. Code names below are search anchors for the owning builders; `add` assigns the existing mesh names and status, while world placement and mirrored orientation remain in those builders. Drawing dimensions, where established, are in the linked source/witness records, not in the illustrative generator parameters.

| Family and locations | Current model / reusable part | Drawing evidence and open detail |
| --- | --- | --- |
| Tower cross, ball, lantern, dome and corner pinnacles; both towers, four faces where visible | `towers.js`: tower cross/lantern/dome; corner pinnacles use the shared `pinnacleCrown()` (E01B aedicule pier crown, scaled to native base/apex) | E01B T01–T03; E02 T17; [tower witnesses](tower-witnesses.json), [balcony witnesses](tower-balcony-witnesses.json). Outline transcribed; carving, sections, fixing and hidden faces remain concept/hold. |
| Tower stepped balcony and corner posts | `towers.js`: balcony panels/posts; separate procedural geometry | E01B T03 and E02 T17; [balcony record](tower-balcony.md): 17 stepped panels per face in the model, rear/inner repetition derived. Sections, corner closure and light occlusion ENG-041 remain open. |
| Tower upper great arches, paired louvres, roses and small crosses | `towers.js`: named stage arch, rose and louvre meshes, `K.bloom`; repeated on front, outside and derived inside/rear faces | E01B T04, T06–T10; E02 T18–T20; [tower](towers.md) and [other faces witnesses](tower-other-faces-witnesses.json). Arch boundaries/centres traced, rose carving, louvre sections and relief illustrative; ET difference held. |
| Tower pier bases, flutes, foliate capitals and cornices | `towers.js`: `Tower pier capital foliage` fitted from `detail-towers-profile.js`, `Tower pier fluted field` (E01B flute ends, `spec.flutes`), pier and entablature groups | E01B T05, T08, T11; E02 side elevation; PT15A T15; [tower record](towers.md#carved-capital-bands-and-returns--22-november-2026), `facade.csv` F33–F35. Carved returns are DERIVED; relief, curved mouldings and structural sections remain open. |
| Tower Greek key and ground arch spandrel leaves | `towers.js`: `Tower base Greek-key frieze`, `Tower front spandrel spray`, `Tower side spandrel spray · E02`; `facade.js`: `Facade arch spandrel leaf · E01B T12`; shared `meanderGeo(len,h)` and `towerSpandrel(profile, stroke, sagitta)` | E01B T11–T13, E02 T14; [spandrel review](tower-spandrel-review.md). T12 leaf traced and placed at every full-size copy in E01B/E02 (towers, central portal, side bays); relief concept. Greek key remains illustrative. |
| Tower blind front arches and outer side window surrounds | `towers.js`: front/blind-arch and outer-ground opening groups and capital foliage | E01B T13 front; E02 T14 outer side; [tower record](towers.md). Their openings differ; retained wall-plane discrepancy and unverified 3D profiles remain open. |
| Central front pilasters, capitals, cornices and fleur cresting | `facade.js`: central facade pier/capital groups, `tallFleur`, `smallFleur`, `Pier pinnacle crown` and `Central aedicule pier crown`, fluted panels and `Central aedicule pier capital foliage · E01B` (traced); shared `fleur`, `pilasterCapital`, `pinnacleCrown` | E01B sheet 1 and PT10/PT15; [facade](../facade-model.md), [front witnesses](front-witnesses.json), `facade.csv`. Envelope and levels traced; relief, moulding and crest detail illustrative. |
| Central front great arches, roses, triple window, niches, statues and crown cross | `facade.js`: arches, roses, aedicules, niche ornament and `Facade niche crest · E01B` (traced, [crest record](tower-spandrel-review.md#niche-crests--2-november-2026)); statues and lights coordinated through simulator design | E01B sheet 1; [front](front.md), [facade](../facade-model.md). Profiles, sculpture, supports and drainage remain concept/hold; ENG-036 and ENG-039 remain open. |
| Porch parapets, pinnacles and finials, both long sides | `roofline.js`: `Porch parapet pinnacle crown`, parapet and pier groups; shared `pinnacleCrown` | E02; [roofline witnesses](roofline-witnesses.json) and [rear and roofline](rear-and-roofline.md). Layout traced; sections, carving and attachment remain illustrative. |
| Wing-end and rear gable mouldings, meanders, foliage, capitals, pinnacles, roses, niches and crosses | `roofline.js`: `Gable pier capital foliage`, `Gable raking Greek-key frieze`, `Gable raking leaf crest`, side/rear frieze and cross groups, `Gable pinnacle crown`; shared `fleur`, `pilasterCapital`, `meanderGeo`, `pinnacleCrown` | EW and E03; [roofline witnesses](roofline-witnesses.json), [rear and roofline](rear-and-roofline.md). Silhouettes and selected boundaries transcribed; carvings, depth and junctions are proxies; ISSUE-R05 and rear-plane discrepancy remain. |
| Long-side arched windows, door surrounds and lower end pilasters | `porches.js`, `roofline.js`, `realism.js`; shared `drawnPier()` and `drawnEntablature()` (EW/E02, 3 Nov 2026) on the porch columns, wing and rear lower piers; wing windows, panels and corner leaves traced from EW | E02, EW/E03 and window witnesses in [sides](sides.md), [rear and roofline](rear-and-roofline.md), [lower-pilaster witnesses](lower-pilaster-witnesses.json). Profiles and junctions require further source review; ENG-039 exit-sign conflict remains. |

## Shared interface and limitations

[`exterior-ornament.js`](../../Thach_Bi_Viewer/exterior-ornament.js) exports `CHURCH_EXTERIOR_ORNAMENT.create(THREE, carvingKit)`, returning `fleur(height)`, `pilasterCapital(width,height)`, `meanderGeo(length,height)` and `spray(height)`. Arguments are metres. These return geometry facing local +Z, with the baseline at local Y=0; `meanderGeo` runs along +X from X=0. Placement, mirroring, material, mesh name and source/status metadata remain with each caller. The capital cache belongs to each factory instance; geometry can be shared by its callers and must not be disposed while in use. These generators intentionally preserve the earlier illustrative shapes and are not certified CAD profiles. `carving.js` remains the lower-level kit. No new source-derived motif has yet been claimed complete.

The original tower implementation was moved without changing its generator bodies; the façade's matching duplicated fleur/capital bodies now use the same factory. `roofline.js` now depends on the shared module directly. HTML, model/check loaders and the legacy export loader load it before the consumers; web visit builds copy it with the viewer. Instance names, placements, equipment, routes, simulator physics and user layouts are unchanged. Existing PDF exports documented as stale in [towers](towers.md) remain stale; no new geometry export is required for this extraction. No equipment or route change occurred, so category registers and the electrical summary do not need regeneration. Relevant governing records checked: [exterior review](README.md), [façade model](../facade-model.md), [tower balcony](tower-balcony.md), [rear and roofline](rear-and-roofline.md), and [electrical controls](../electrical-grid/controls.md).

Next, inspect the actual CAD entities and enlarged detail sheets for one motif family at a time, record exact source endpoints and discrepancies, then replace its proxy in a separate reviewed change. All structural, electrical, maintenance, sightline and central-view holds continue to apply.

## Extraction verification

The four shared generator bodies were compared byte-for-byte with their pre-extraction tower implementations; the two matching façade implementations were also compared. `verify_exterior_sources.py` (217 witness records), `verify_exterior_dwg.cjs`, `verify_tower_balcony.cjs`, `verify_model.cjs --plan`, `verify_construction.cjs`, `verify_simulator.cjs --electrical`, and `verify_simulator.cjs --report --estimates` passed their software checks. The latter still reports 0.9/1.4 dB microphone feedback margins and wing STI minimum 0.410 / average 0.484 below the design target; 61% of sampled seats reach the modelled preferred air-speed range. Web tests (116), typecheck, production build, viewer-copy and build-boundary checks passed; the build reported a known vulnerability in the installed Next.js version. Desktop inspection compared the front façade before and after in daylight, inspected the evening view and visit-only façade, confirmed the Simulator button was absent in visit mode, and found no visit-mode console errors. No screenshot was retained for this extraction; this visual check does not establish detailed CAD conformity. Existing acoustic, lighting, ventilation and sightline shortcomings remain; these checks are not engineering approval.

The first motif selected for detailed work is recorded in the [tower-front spandrel review](tower-spandrel-review.md); the owner confirmed scoped reproduction permission, and the two H-front outlines are now transcribed as recorded there; 3D relief and B-front source confirmation remain open.

### Decoration passes of 3 November 2026

| Family | Implementation | Source and status |
| --- | --- | --- |
| Central front rose tracery, central bay and ground pier capitals, pedestal and cross rosettes, cross foot, triple-window pilasters, side-bay cresting | `facade.js`; outlines in `detail-front-profile.js` (`rose`, `bayCapital`, `groundCapital`, `pedestalRosette`, `crossRosette`, `crestRib`) | E01B traced; relief, plan depths and cresting fleurs CONCEPT/DERIVED; ball still a sphere (drawn as a disc). See [facade](../facade-model.md). |
| Tower pier capitals (four storeys), flute lines, roses and dome rosettes, four-faced dome and traced lantern crown (3 Nov 2026), louvre-head tracery, lantern rose, great-arch and blind-arch capitals, upper impost bands | `towers.js`; outlines in `detail-towers-profile.js` (`pierCapital1`–`4`, `rose`, `roseSmall`, `windowHead`, `windowHead4`, `lanternRose`, `greatCapital`, `blindCapital`) | E01B/E02 traced; inner and rear faces DERIVED repeats (ENG-040); tympanum infill CONCEPT; dome ribs not drawn (open). See [towers](towers.md). |
| Long sides: spandrel corner leaves, flat-cut parapet balusters, inner C/G window colonnettes, panels and roundels | `porches.js`, `realism.js`, `roofline.js` porch parapets; outlines in `detail-sides-profile.js` | E02 traced; the roundel replaces the 14 glass roses; the outer window colonnette is held where the porch path lights and speakers mount. See [sides](sides.md). |
| Sanctuary-end gable: piers, ground entablature, mid band, porch-end and rake crests, lunettes, leaves, centre arch with coupled columns, five fixed false windows with stained-glass heads (3 Nov 2026) | `roofline.js` rear section; outlines in `detail-rear-profile.js` | E03 traced/drawn; rose and aedicule confirmed equal to EW; rear windows not yet matching E03. See [rear and roofline](rear-and-roofline.md). |
| Wing and rear aedicule body, consoles and crest connection | `roofline.js` `aedicule()` | EW elevation; full pier depth, console foot on the rake, ball pedestal on the hood: DERIVED depths (owner, 3 Nov 2026). |

**Rendering budget, 3 November 2026.** After the four passes the scene reached 3,197,289 triangles (2,117,533 before the day's work). Three display-only trims bring it to 2,880,879 without changing any outline, position or analysis geometry:
- Light traced tubes (sagitta ≥ 3 mm) step arcs at up to 45° instead of 30°. The chord error on their 20–60 mm arcs is 1–4 mm.
- The side-window archivolt bands use 20 curve segments instead of 48.
- The large single EW/E03 gable carvings use 4-sided tubes instead of 6.

## Hollow pier flutes · 13 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

The [shared ornament builder](../../Thach_Bi_Viewer/exterior-ornament.js)
now returns a curved lining in each of the three existing grooves. Looking
across the piers, the hollow catches a narrow highlight on one side and
falls into shade on the other. The same profile serves the towers, central
front, veranda and gable piers.

- **DRAWING SHOWN / MODEL TRANSCRIPTION** — 23 October 2026 revision, sheet 1
  E01B, E02 and EW. See the [tower flute centres](towers.md#pier-capitals-and-flute-position),
  the [front record](front.md) and the [side elevations](sides.md). The
  end-arc radius remains 0.025 m. Typical centre-to-centre spacing is
  0.110 m. Narrow gables retain their existing reduced spacing. The two
  elevation limits of a slot and its offset from the shaft axis stay with
  each caller. No new dimension was taken from a concept image.
- **CONCEPT** — In the panel's local outward direction, the groove touches
  the old bed at 0.002 m and rises 0.018 m at its edges. The field still
  ends at 0.030 m from the support face. Ten segments across the section,
  smooth normals and short returns at both stops add 56 triangles per groove
  inside the existing mesh. No shaft or structural core is cut.
- [Model checks](../../scripts/verify_model.cjs) cast rays through the three
  slots and compare opposing normals, section depths, one rounded end and
  the panel envelope. The central façade has 234,856 triangles, below its
  existing 240,000 limit. The [drawing comparison](../../scripts/verify_exterior_dwg.cjs)
  and [site checks](../../scripts/verify_construction.cjs) retain their limits.
  The finish section, drainage, cleaning access, attachment and durability
  still need architect, artisan and engineer review. ISSUE-R06 and ENG-043
  remain open.

### Front arch orders · 13 December 2026

The [entrance and great arches](../facade-model.md#rolled-entrance-orders--13-december-2026) and [tower fronts](towers.md#front-arch-sections--13-december-2026) now share a rolled stone section. **CONCEPT** within the existing profiles, with no new equipment, scheduled items or finish materials.
