# Lighting system · Thạch Bi church

## Reading aim and evening control · 13 December 2026

The [coordinated lighting study](../electrical-grid/board-lighting-review.md) revises transverse aim at axes 3–9 and adds an optional evening preset. At the +0.80 m book plane the forward central heads now target |Z| = 1.60 m and the outer twins |Z| = 5.20 m. The longitudinal targets, mounting points, beam angles, circuit IDs and rated outputs stay unchanged. The L2 wall trim needs separate control of L59–L62. Channel capability, glare, aiming trials and selected photometry remain on engineering hold.

## Exterior visit lighting · 21 November 2026

The owner requested that the exterior lamps default to off in daylight. Across seven exterior circuits and four lanterns on the shared sanctuary circuit, 133 fixtures now draw **0 W** and contribute zero electric-light emitters during a fresh daytime visit. Lantern glass reflects the sky and the hexagonal bronze rim is visible with the lamp off. Each evening visit keeps the porch and path lights at full output, with a softer wash on the towers, front terrace and niches. Estimated exterior operating power is **1.59 kW** against **2.12 kW** in the full-service scene. Festival floods stay off in both scenes. [Visit control levels](../electrical-grid/controls.md#exterior-visit-controls--21-november-2026) · [Desktop views](../../review/exterior-lighting-2026-11-21/exterior-lighting.jpg)

| Horizontal walking-plane samples | Points | Full service, minimum / mean (lx) | Evening visit, minimum / mean (lx) |
| --- | ---: | ---: | ---: |
| B/H verandas | 162 | 11.6 / 33.6 | 11.6 / 33.6 |
| Front arrival and terrace | 18 | 132.0 / 182.5 | 105.1 / 141.2 |
| B/H side paths | 54 | 2.4 / 25.6 | 2.4 / 25.5 |
| Rear approach | 5 | 17.6 / 34.2 | 17.6 / 34.2 |

Run `node scripts/study_exterior_visit_lighting.cjs` from the repository root to reproduce the comparison. It uses the recommended model, all active emitters, model occluders, upward-facing samples 20 mm above the modeled walking surface and a maintenance factor of 0.80. The covered verandas remain below the 100 lx trial target. The darkest sampled side-path point lies at X 31.575 m, Y −2.060 m, Z −14.500 m. The route needs a night walk-through and product photometry to check the spaces between fittings, glare and spill. These figures are direct-light estimates. The desktop images use the visit viewer with the H8 artwork masked for publication.

**3 November 2026 sanctuary study:** shrine lights L115–L118 are relocated along the side-vault ribs and dimmed for the lower vault; the modelled arrangement, direct maintained probe estimates and remaining sightline and installation holds are recorded in the [sanctuary model](../sanctuary-model.md#sanctuary-ornament-study--3-november-2026). Product photometry and measured lighting are still required.

> **Rear lights relocated, 2 November 2026:** At the owner's request, L59–L62 stay in service but move away from the main door to two symmetric pairs on the side walls beside axis 3. The wall-plaster projectors are below the fan blades, at X 9.25 / 9.60 m, Y 3.65 m, Z ±7.25 m; each remains on L2. The outer-row heads retain the 6,000 lm / 44° concept; the centre heads use 6,000 lm / 36° instead of 3,300 lm / 50°. The 50 W per head remains a catalogue planning allowance; these are not selected product ratings. See [review record](../../review/rear-side-lights-2026-11-02/README.md) for modeled results, exclusions and the required engineering review. The entrance-wall description below is historical.

> **Entrance equipment follow-up, 1 November 2026:** Main sign L155 moves to the nave-facing side of the axis-2 door wall; the four L59–L62 entrance reading projectors stay on its inner face. Known old saved positions are repaired once with a backup and custom locations are retained. E1 remains fed from DB-1; the sign clip, visibility and emergency supply remain unapproved. The X 6.49 m entrance pew row is removed from both layouts. In the refreshed full-service four-block model, 356 total seats average 332 lux, minimum 212 lux, and all reach 200 lux; these are estimates, not measured or approved conditions. See the [interior plan](../interior-systems-plan.md).

> **Reading-head balance, 1 November 2026:** The owner asked for more light in the centre and delegated the output choice. Each of the two heads near the centre of each of seven main tie beams is now 2,800 lm (previously 2,300); the two companion heads near the columns are 1,500 lm (previously 2,300). Side-beam heads remain 2,300 lm. With 800 lm column fittings, the four-block software study at the book plane estimates central seats at 291 lux average and 211 minimum, versus 296 average and 214 minimum without the new column lights and at the previous 2,300/2,300 setting. Twelve centre-aisle samples at 1.2 m estimate 242–376 lux, average 297, versus 209–337 and average 261. A 4,600/2,300 double-output trial with 1,600 lm column fittings estimated 428 lux central-seat average, above the 200–300 lux project comparison target. These are model estimates, not measurements; selected-product photometry, glare, reflected light and dimming need validation. The matching change preserves edited/deleted saved fixtures and backs up the prior layout.

> **Column up/down concept, 1 November 2026:** Owner requested light on the upper third of the main columns after removal of the central chandeliers. Fourteen new fixtures `L-COLUMN-{3–9}-{B,H}` sit on the inner faces of the two timber column lines, X 9.975–36.975 m, Y 5.50 m, Z ±3.29 m. Each concept fixture is 8 W and 800 lm total, divided equally between opposed 30° up/down optics at 2,700 K; circuit LD adds 112 W connected. These are model assumptions, not selected-product data. LD follows existing scene levels and the existing local-control proposal. Saved layouts receive a one-time backed-up migration; later deletions remain deleted. Proposed cable approaches, attachment to timber, fire/thermal protection, maintenance access, aiming, glare, fan-blade interaction and selected IES/LDT photometry require coordinated specialist review and a full-scale trial (**ENGINEERING HOLD**). Screen appearance and simulated illuminance are not measured lux or engineering approval.

> **Historical nave centre and wing downlights, 1 November 2026 (reading-head outputs superseded by the balance above):** (1) the centre of the nave looked dark and the tie-beam reading heads stood too close together near ±2.6 m; (2) the wings should have downlights from above, not two chandeliers a side. The 28 tie-beam heads (L3–L30, L1/L2, 2 300 lm each, unchanged IDs, circuits and output) now stand at **Z ±0.90 m** (the heads aimed toward the sanctuary, 36° optic) and **±2.48 m** (the entrance-facing twins, 28°), instead of ±2.48/±2.72 m at 24–28°. The centre aisle rises from about 62–70 lux to 208–299 lux at the book plane (centreline average 260 lux) and the central-block seats from 339 lux average (minimum 199, 96 % at 200 lux) to 285 lux average, minimum 208, all seats at 200 lux, with no light through the blades of the fourteen side-aisle fans. The four wing chandeliers L63/L65/L67/L69 are **retired** (IDs never reused) and replaced by eight narrow downlights on circuit L8, `L-WING-{B,H}-{F,R}{I,O}`: 2 100 lm / 17.5 W / 24° / 2 700 K each, hung tight to the wing roof timber at X 38.94 and 42.22, Z ±8.80 and ±11.40, aimed straight down in the timber lacquer. Wing seats rise from 196 lux average (minimum 97, half below 200) to 260 lux average, minimum 226, uniformity 0.87. L8 draws 140 W against 204 W; the whole church 5 485 W against 5 549 W. All figures are simulated estimates; no IES/LDT photometry, glare, flicker, fixing into the roof timber or lamp access is verified (**ENGINEERING HOLD**). See [the section below](#nave-centre-and-wing-lighting--1-november-2026).

> **Nave sconces removed and exit signs lowered, 25 October 2026:** the owner confirmed removal of the fourteen wall sconces above the nave wall fans (L82–L95), not the ceiling fixtures. Those equipment IDs and sixteen LD routes are retired. E1 retains all five signs, their stable IDs, DB-1 supply and 15 W; cases move below the coloured fanlights to fixed door heads (side centres +3.061 m; main +4.7625 m on a clip). Full-service four-block seat coverage at 200 lux falls from 89.13% to 86.96%, with minimum 97.14 lux; no output is raised to conceal that loss. The 126 W reduction is a model estimate. See [coordinated record](../engineering/doorheads-and-sconces.md) for clearance/routing checks, other seating results and unchanged emergency/visibility holds. Earlier sconce and exit-sign positions below are historical.

> **Open-porch revision, 25 October 2026:** the 18 former veranda pendants L119–L136 become inner-wall path floods at Y 3.10; **36 exterior arch floods** (two per open bay) are appended on the outer pilaster faces at Y 2.60. Both sides include bays 2′–9 and 10–12. L4 retains its existing control and scene values. Each path head is a provisional 900 lm/90° concept; each arch head 750 lm/45°, 3000 K. Fixed direct-light probes improve from 3.93–12.57 to 11.54–38.38 lx on each porch walking plane; arches receive 9.59–73.23 lx. The 100-lux trial veranda target remains unmet in this direct-light comparison. Selected IES/LDT, glare/spill, weathering, supports, drivers, containment and night mock-up are pending. See [coordinated issue and evidence](../engineering/open-porch-light-sound.md). Older pendant quantities below are superseded.

> **Hidden reading and tower lights, 19 October 2026:** at the owner's request the 56 nave reading heads (L1/L2) moved from black pendants under the beams to compact side-bracket projectors on the sanctuary face of the tie and side beams, finished in the beam lacquer itself (they follow the timber tone setting); the four entrance-wall reading heads take the wall plaster. The 18 tower washes and the 10 façade and front-stage floods on the tower cornices are no longer black or on 0.5 m arms: they are low light bars and compact floods in the cornice-moulding finish on the cornice ledges, the up-washes along the lips. Outputs and aims are unchanged except the belfry optics (30°, were 40°) and the dome washes (4 000 lm, were 2 500 lm, +23 W). Seats at 200 lux: 90.2 % (89.1 % before). See the [coordinated record](../engineering/hidden-fittings.md); fixings, colours, weathering and access are on hold (Q50, Q51).

> **Sanctuary lights in the lacquer and nave chandeliers higher, 19 October 2026 (owner request):** all 21 L3 sanctuary fittings keep their place, aim and output and are no longer black or bronze. The 12 heads hung from the axis-9 tie and side beams (L98–L105, L115–L118) take the beam lacquer; the 9 on the chamber walls and springing cornice (crucifix, reredos, tabernacle accents and the vault uplights; L106–L114) take the chamber's own lacquer, which stays red in every timber tone. The three nave chandeliers (L78–L80) hang 1.0 m higher, at +7.3 m (candles about +6.85 m), on the same anchors; the grand chandelier stays at +9.2 m. Seats at 200 lux 90.2 % (unchanged), seat average 304 lux (305). See [sections 1.1–1.3 of the record](../engineering/hidden-fittings.md#11-sanctuary-lights-in-the-lacquer-owner-19-october-2026).

> **Façade statue light, 9 October 2026:** new DB-2 circuit **L10 · Façade statues & candles** lights the Assumption and the two side-niche figures with nine hidden light lines (one under each arch, one behind a lip on each jamb) and six electric candle lights on the pedestal tops: 15 records, 34 W connected. The owner asked for no visible lamps at the statues and for statues, towers (L6) and the open stage (L9) to switch separately. Calculated face levels are 105 lux (Assumption) and 57 lux (side figures) from L10 alone, 131 and 159 lux with the L6 floods; the niche and figure are not in the analysis geometry. Slots, products, drivers, glare and a night mock-up are pending. See the [coordinated record](../engineering/outlets-and-facade-statues.md). L6, L7 and L9 are unchanged.

> **Superseded on 1 November 2026 (wing lights; the chandeliers are retired).** **Held wing review, 9 October 2026:** L63–L70 were eight smaller brass chandelier concepts, four per wing, replacing the eight end-wall projectors in the local review default. Each has six candle lamps plus a separate downward reading optic; this is an unselected 5,640 lm / 51 W concept, not manufacturer photometry. [Wing comparison](../engineering/wing-review.md) records all alternatives, clearance corrections and sensitivity failures. L8 retains its circuit and scene levels. Earlier quantities/results below predate this change; the [matched lighting register](../electrical-grid/categories/lighting/register.xlsx) owns current inventory. Glare, daylight, field-tail/blade interaction, thermal design, support and maintenance remain on hold.

> Current comparison evidence is the [8 October baseline](../engineering/baseline.md). The four-block default minimum is 196.803 lux, with four of 368 positions below 200 lux; older minima and date labels below are historical results. Selected photometry, vertical faces, daylight/glare and concealed installation remain unverified. No target has been relaxed.

Reviewed on 5 October 2026 against the current 3D geometry. Base design version `2026-10-16-tower-board`; lighting revision `2026-10-05-balanced-doors-towers`; façade revision `2026-10-05-continuous-facade-wash-2`.

## Door decoration

| Entrance | Doors | Lanterns per door | Total | Board / circuit | Bracket height | Output each |
|---|---:|---:|---:|---|---|---|
| Exterior side entrances, B and H | 6 | 2 | 12 | DB-1 / L5 | 2.60 m | 900 lm / 2700 K / 9 W |
| Middle front entrance | 1 | 2 | 2 | DB-2 / L9 | 3.00 m | 900 lm / 2700 K / 9 W |
| Adjacent front entrances | 2 | 0 | 0 | — | — | — |
| Service-room entrances, B and H | 2 | 2 | 4 | DB-1 / L3 | 2.05 m | 400 lm / 2700 K / about 4 W |

Exterior side-door centres are X = 16.725 and 34.725 m on both sides. Each pair sits ±1.425 m from its door centre, on the porch face of the inner C/G wall at Z = ±7.520 m. (Before 25 October 2026 the pairs sat on the outer porch wall at Z = ±10.550 m and a third pair served a door at X = 46.425 m; the parish priest's meeting removed the outer wall and that door, see [parish meeting](../engineering/parish-meeting-2026-10-25.md).) The central front pair sits at X = 2.200 m, Z = ±2.400 m. Service-door pairs sit ±0.650 m from X = 49.600 m, on Z = ±3.700 m.

The front pair replaces the former internal main-door sconces. The four old tower-portal lanterns are removed so the middle front door alone has a decorative pair. Since 25 October the 18 veranda pendants are replaced by wall path floods, with 36 separate arch floods; path/stage lights retain their other groups.

The wall-lantern procedural envelope is approximately 404 × 440 × 240 mm, including its bracket. Sizes and ratings are planning categories, not selected manufacturer products. Service-room pairs use the same model at reduced output.

## Twin towers

Both towers have identical mirrored arrangements on L6, controlled at DB-2. Warm 3000 K washes reveal the front and outer side faces, with 2700 K glow inside each belfry. L7 outline strings remain a separate festival scene.

| Position | Per tower | Both towers | Base height | Output each | Beam |
|---|---:|---:|---|---|---|
| Lower front face, aimed down at masonry above the portal | 1 | 2 | 8.39 m | 3500 lm | 50° |
| Lower outer side face, aimed down | 1 | 2 | 8.39 m | 2500 lm | 50° |
| Stage 2 front face | 1 | 2 | 8.39 m | 7000 lm | 40° |
| Stage 2 outer side face | 1 | 2 | 8.39 m | 5000 lm | 40° |
| Stage 3 front face | 1 | 2 | 15.84 m | 6000 lm | 40° |
| Stage 3 outer side face | 1 | 2 | 15.84 m | 4000 lm | 40° |
| Belfry front face | 1 | 2 | 23.14 m | 4500 lm | 30° |
| Belfry outer side face | 1 | 2 | 23.14 m | 3000 lm | 30° |
| Dome front wash | 1 | 2 | 29.09 m | 4000 lm | 36° |
| Belfry internal glow | 1 | 2 | 23.20 m | 2500 lm | 100° |

Nine floodlights and one internal uplight per tower: **20 architectural tower fittings**. The four front-stage floods are separate on L9. Façade and central-gable washes also remain on L6.

Since 19 October 2026 the washes of stages 2, 3 and the belfry are low light bars (`ledgeBar`, about 0.11 m high, 1.8–2.0 m long) lying along the cornice lip below each stage, optic 0.06 m beyond the lip and two light points in the bays either side of the central mullion; the lower washes and the dome wash are compact floods (`ledgeFlood`, about 0.14 m high) at the lip. All take the model's cornice-moulding finish. They replace black floods on 500 mm projecting arms (envelope about 617 × 535 × 340 mm), which the owner asked to make barely noticeable. Calculated wall medians are about as before; the dome needs 4 000 lm from its lower position, and the balustrade rail will shade the lowest band of the dome (not in the calculation). Fixing, weathering, drainage, lightning bonding, optics and safe access remain to be specified: [record](../engineering/hidden-fittings.md), Q51.

## Center façade

Six mirrored floodlights on DB-2 / L6 provide overlapping 3000 K washes from the towers' inner front cornices. Their base plates remain supported by the modeled ledges. Every fixture and its electrical route is individually selectable. Since 19 October 2026 they are compact cornice-coloured floods (`ledgeFlood`) at the inner corners of the cornices (Z ±7.40 and ±7.70), clear of the corner pilaster plinths that two of the earlier floods stood inside.

| Position | Both sides | Base height | Target height | Output each | Beam |
|---|---:|---|---|---|---|
| Lower façade and door surrounds | 2 | 8.39 m | 2.50 m | 6000 lm | 50° |
| Upper storey: triple window, rose and side niches | 2 | 8.39 m | 12.80 m | 6500 lm | 60° |
| Niche aedicule and cross (aimed at X 3.85, Z 0) | 2 | 15.84 m | 19.60 m | 6000 lm | 55° |

The earlier downward wash aimed at +2.50 m and the 26° niche beam left a dark band over the doors at the central pedestal. Wider overlapping beams fill that band; the upper pair covers the crown up to the cross. Since 24 October 2026 the central facade follows the church's CAD file ([facade model](../facade-model.md)): the upper pair is re-aimed at its niche aedicule, which stands 1.6 m further back, with the cross at +24.648 m (was +21.72 m). These are architectural washes; the central front door retains its single decorative lantern pair.

Saved layouts receive this façade correction once, with existing selection IDs, switches and dimmers retained. Unrelated fixtures retain their edits. The original layout is kept in the browser under `.before-facade-review`; subsequent removals stay removed.

## Installed lighting quantities

> **Superseded categories, 19 October 2026:** in the table below, 60 of the "LED projector · medium 36°" records are now "Reading projector · side bracket, finish-matched"; the 18 "Tower floodlight · projecting arm" records and 10 of the 12 "Façade floodlight" records are now 12 "Tower ledge light bar · cornice colour" and 16 "Compact ledge floodlight · cornice colour". The [lighting register](../electrical-grid/categories/lighting/register.xlsx) and [summary](../electrical-grid/summary-report.md) own the current inventory and loads.

The electrical study contains **215 installed lighting fittings/string assemblies**, including exit signs and the off-by-default festival fittings. Literal candles and hidden seasonal alternatives are excluded. A string assembly is one scheduled item; bulb counts depend on its configured length and spacing.

| Product category | Quantity | Model envelope X / Y / Z (mm) | Set specifications | Estimated connected watts |
|---|---:|---|---|---:|
| Service-room LED panel · 600 × 600 mm | 2 | 600 / 33 / 600 | 3000 lm · 4000 K | 60.0 |
| LED projector · medium 36° | 80 | 330 / 222 / 240 | 2300 lm · 3000 K · 28° beam; 2300 lm · 3000 K · 36° beam; 2500 lm · 3000 K · 50° beam; 3000 lm · 3000 K · 55° beam; 3300 lm · 3000 K · 50° beam; 3800 lm · 3000 K · 50° beam; 4000 lm · 3000 K · 36° beam; 6000 lm · 3000 K · 44° beam | 1780.0 |
| Roof uplight · wide flood | 10 | 320 / 220 / 300 | 2500 lm · 2700 K · 100° beam; 4000 lm · 2700 K · 100° beam | 296.0 |
| Brass candle chandelier · 8 lamps | 3 | 2040 / 1150 / 2040 | 3760 lm · 2700 K | 108.0 |
| Grand chandelier · 12 lamps | 1 | 2640 / 1150 / 2640 | 5640 lm · 2700 K | 54.0 |
| Brass candle sconce · 2 lamps | 16 | 306 / 516 / 453 | 940 lm · 2700 K | 144.0 |
| Accent spotlight · 15° | 8 | 269 / 197 / 190 | 1200 lm · 3000 K · 15° beam; 1800 lm · 3000 K · 12° beam; 2500 lm · 3000 K · 15° beam; 3500 lm · 3000 K · 24° beam; 900 lm · 3000 K · 10° beam | 144.3 |
| Pendant lantern · opal | 18 | 332 / 860 / 360 | 2000 lm · 2700 K | 336.0 |
| Wall lantern | 18 | 404 / 440 / 240 | 400 lm · 2700 K; 900 lm · 2700 K | 142.0 |
| Exit sign (maintained) | 5 | 55 / 170 / 380 | 20 lm · 6500 K | 15.0 |
| Tower floodlight · projecting arm | 18 | 617 / 535 / 340 | 2500 lm · 3000 K · 36° beam; 2500 lm · 3000 K · 50° beam; 3000 lm · 3000 K · 40° beam; 3500 lm · 3000 K · 50° beam; 4000 lm · 3000 K · 40° beam; 4500 lm · 3000 K · 40° beam; 5000 lm · 3000 K · 40° beam; 6000 lm · 3000 K · 40° beam; 7000 lm · 3000 K · 40° beam | 591.1 |
| Façade floodlight | 12 | 215 / 535 / 340 | 6000 lm · 3000 K · 55° beam; 6000 lm · 3000 K · 50° beam; 6500 lm · 3000 K · 60° beam; 9000 lm · 3000 K · 40° beam; 9000 lm · 3000 K · 45° beam | 707.8 |
| Festival bulb string (outdoor) | 24 | Varies with strand length | 2200 K; 6.70–47.30 m strands; luminous output pending | 557.6 |

Envelope values describe the local procedural model and exclude pendant rods. Floodlight power scales from the catalogue's 9000 lm / 70 W category. Connected watts are category estimates; they are not approved product loads. Outdoor fixture IP ratings, lumen maintenance, dimming drivers and final electrical protection remain pending selection.

## Circuits and editable schedules

| Circuit | Board | Installed fittings | Estimated connected watts |
|---|---|---:|---:|
| L3 | DB1 | 16 | 287.0 |
| L1 | DB1 | 32 | 691.7 |
| L2 | DB1 | 28 | 536.7 |
| L8 | DB1 | 8 | 260.0 |
| LA | DB1 | 8 | 256.0 |
| LD | DB1 | 20 | 306.0 |
| L4 | DB1 | 18 | 336.0 |
| L9 | DB2 | 6 | 298.0 |
| L5 | DB1 | 22 | 333.0 |
| E1 | DB1 | 5 | 15.0 |
| L6 | DB2 | 26 | 918.9 |
| L7 | DB2 | 26 | 697.6 |

Select each fixture in Simulator; select its route in Wiring. Each light remains connected when switched off. The board schedule contains individual IDs, quantities, dimensions and configured specs: [CSV](../electrical-grid/electrical-schedule.csv) and [systems JSON](../electrical-grid/electrical-systems.json). Routing updates automatically with fixture edits. These exports can be newer than the historical quantities in this lighting review; check the [export baseline](../electrical-grid/README.md).

Existing browser layouts receive the reviewed lights once, retaining unrelated equipment and edits. A pre-review copy is saved under the simulator's `.before-lighting-review` local-storage key. Subsequent removals stay removed. The viewer's Undo command does not undo this startup migration.

## Rendering correction

The former renderer combined neighbouring lights at an average location when the graphics budget was exceeded. For example, combining path lights at axes 4 and 6 placed the virtual source near the speaker at axis 5. It also changed the average beam direction and output, making light appear to come from speakers and leaving tower faces dark.

Every switched-on emitter supplies both diffuse light and physical material reflections at every distance. The lamp texture calls Three.js `RE_Direct` just like native lights, including Fresnel energy conservation, GGX specular, clearcoat and sheen. Each real emitter is evaluated once. This replaces the earlier diffuse-only fallback, which made reflections appear when a light received a native slot near the camera.

The two shadow slots remain on the first two visible fittings configured to cast shadows (the paired altar key lights in the recommended design), at every quality level and camera distance. An off lamp leaves its own shadow slot empty; it does not transfer it to another fitting. Room bounce is evaluated by each surface's world position inside the nave or wings; entering the church or hiding the roof no longer changes ambient brightness across the whole model. Fixed exposure is restored once for saved layouts, while optional automatic eye adaptation remains available.

**Simulator → Settings → Rendering quality** changes the native/texture split. All lamps retain their illumination and reflections, with the same shadow sources. A separate **View settings → Preview resolution** control now adapts framebuffer size on slow hardware; manual full resolution remains available. Explicit light graphics disables antialiasing and preview shadow maps. Conservative spatial light lists skip only noncontributing spots, with no brightness or distance threshold. See [performance methods and checks](../simulator/performance.md). Additional sources do not gain shadow maps. This is approximate real-time lighting, without measured manufacturer photometry or ray-traced occlusion for every lamp. The analysis continues to use all configured sources.

## Nave centre and wing lighting · 1 November 2026

**Owner request (Vietnamese, 1 November 2026).** (2) "The lighting in the central area of the church must be re-adjusted. Two lights are placed too close together and shifted too far to the two sides, making the centre of the church look rather dark." (3) "In the two wings of the sanctuary, do not use two chandeliers on each side; use downlights shining from above instead." Status: `USER CONFIRMED` intent; positions, outputs and optics are `CONCEPT` with the engineering holds listed below.

**Which lights the first request means.** Nothing else hangs over the nave centre (the nave chandeliers were retired on 25 October; the roof uplights LA point up). The only fittings that light the area between the two central seat blocks are the 28 tie-beam reading heads (L3–L30). They sat in two pairs 0.24 m apart (Z ±2.48 and ±2.72) aimed at ±2.6 m, so the 2 m centre aisle (Z −1 to +1) received only room bounce, about 62 lux at the book plane, between seat rows of 200–490 lux. **USER CONFIRMED, 1 November 2026:** the owner confirmed that the two lights too close together are these reading heads on the main tie beams. Their IDs, circuits and output are unchanged.

**Change (nave).** Each head keeps its bracket on the sanctuary face of the tie beam (X axis + 0.15, Y +8.77), its circuit (L1 front bays 6–9, L2 rear bays 2′–6), its 2 300 lm output and the 5° (bays with a fan) or 8° tilt along the nave. Only Z, the aim point and the optic change:

| Head | Z before → after | Aim Z before → after | Optic before → after |
| --- | --- | --- | --- |
| Aimed toward the sanctuary (`… central`) | ±2.48 → **±0.90** | ±2.6 → ±1.0 | 24° (28° at axis 9) → **36°** |
| Aimed toward the entrance (`… central · twin`) | ±2.72 → **±2.48** | ±2.6 → ±2.4 | 24° (28° at axis 3) → **28°** |

The twin stays on the inner side of the gilded band at ±2.60 m. A grid search over head Z, aim point and optic (Z 0.6–3.3 m; 24°, 28°, 36° and 44° optics) kept only layouts for which the simulator reports no light through a ceiling-fan blade (the fans hang at Z ±3.6 m under the column-line beams); that is why the outer heads cannot simply move out to ±3 m. Fixing a head at ±0.90 m to the beam face, its bracket, and any clash with beam carving or the gilded band are on hold.

**Change (wings).** Per wing side: four `projector24` downlights `L-WING-B-FI/FO/RI/RO` and `L-WING-H-FI/FO/RI/RO` (F front block, R rear block, I inner row nearer the nave, O outer row nearer the gable wall) on circuit L8, pendant mount with the canopy against the roof timber (anchor Y about +8.1 m), tilt −90°, 2 100 lm, 24° beam, 2 700 K, finish "beam timber" so the body takes the roof lacquer. L8 keeps its name (*L8 · Wings · choir & ministers*), its switch and its scene levels, so the manual control mapping in [controls.md](../electrical-grid/controls.md) is unchanged. Trials with one or two heads per block, or with 36° or 50° optics, left a large share of the benches below 200 lux from this height (about 7.6 m throw), so four narrow heads per wing were chosen. L63, L65, L67 and L69 (and the earlier L64/L66/L68/L70) are in `wingReviewRetiredIds`; the Wiring tab's "Use reviewed lights and fans" action now brings in the downlights.

**Simulated seat results** (368 seats, book plane at floor + 0.80 m, full-service evening scene, maintenance 0.8, four-block seating; `node scripts/verify_simulator.cjs --report --estimates`):

| Measure | Before | After |
| --- | --- | --- |
| Central block (144 seats): average / minimum / uniformity | 339.5 / 198.5 / 0.58 | 285.0 / 208.4 / 0.73 |
| Central block seats at or above 200 lux | 95.8 % | 100 % |
| Centre aisle, Z −1 to +1, axis 3 to axis 9, book plane: average / minimum | 112 / 62 | 281 / 208 |
| Centre aisle centreline (Z 0), book plane: average / minimum | 65.8 / 62.0 | 260.4 / 207.8 |
| Centre aisle centreline on the floor: average / minimum | 68.5 / 62.9 | 270.3 / 210.5 |
| Outer blocks (144): average / minimum | 324.2 / 218.7 | 322.8 / 217.3 |
| Wing benches (80): average / minimum / uniformity | 196.2 / 97.1 / 0.50 | 260.4 / 225.7 / 0.87 |
| Wing seats at or above 200 lux | 50 % | 100 % |
| All 368 seats: average / minimum / uniformity | 302.3 / 97.1 / 0.32 | 294.5 / 208.4 / 0.71 |
| All seats at or above 200 lux | 87.5 % | 100 % |
| Interior luminous flux | 255 110 lm | 249 350 lm |
| L8 operating power / church total (full service) | 204 W / 5 549 W | 140 W / 5 485 W |

The small outer-block change comes only from the lower interior flux in the diffuse bounce term. Seat speech, air and noise results are unchanged (nave STI minimum 0.570, wing 0.411, ambo/altar feedback margin 0.9/1.4 dB). Seats above the 300 lux upper target: 58 central (80 before) and 8 wing (4 before). The calculation-audit targets "At least 95 % of seats reach 200 lux" and "Every wing seat reaches 200 lux" now pass; "No design warnings" (microphone feedback) and "Wing clarity" still fail.

**Limits.** These are simulated direct-plus-diffuse estimates with catalogue photometry (a 6 000 lm class projector dimmed to the stated flux), not selected-product IES/LDT results. Not yet verified: vertical-face light on faces and on the Peter/Paul pictures, glare to seated people and to the choir facing the downlights, reflections from lacquer and gilding, daylight, dimming and flicker, the 7.6–8.5 m throw at the stated output, fixing into the wing roof timber, driver and lamp access at roof height, and a night mock-up. Emergency lighting is separate. The cable-load and Japanese-market budget reports ([cable-load-review.md](../electrical-grid/cable-load-review.md)) were not regenerated in this revision (their PDF toolchain was unavailable here) and still list the retired chandeliers; the Excel registers, JSON/CSV schedules and the safety review are current.

**Saved layouts.** `naveWingLightingRevision = 2026-11-01-nave-wing-lighting-1` (`design.js`, applied once in `engine.js` after a full backup under the key suffix `.before-nave-wing-lighting`). A head still at its previous place, aim, circuit, output and optic moves once and keeps its switch, dimmer, visibility and note; a head the user moved, re-aimed, retuned, re-circuited or deleted stays as left. On each wing side the chandeliers are replaced only when none of that side's chandeliers was changed; the downlights take the switching of the chandelier of their block and are added once, so a downlight deleted later stays deleted. A side with a changed chandelier keeps it and gets no downlights until the user chooses "Use reviewed lights and fans". A layout last saved before the 19 October 2026 fan-beam revision reaches the 5° aim first and is then treated like any other. Verified by `scripts/verify_nave_wing_lighting_reload.cjs` and the new blocks of `scripts/verify_simulator.cjs`.

## Shrine lights under the side vaults · 1 November 2026

**Owner decision (`USER CONFIRMED`, 1 November 2026):** the gilded vaults over the two side passages of the sanctuary meet the back face of the axis-10 frame with no gap, and lights move if necessary ([sanctuary-model.md](../sanctuary-model.md#gilded-vaults-over-the-side-passages--1-november-2026)). The four shrine lights L115 to L118 (Statue accent and Shrine wash, B and H; circuit L3) had hung on that face since 25 October ([parish meeting](../engineering/parish-meeting-2026-10-25.md)); a vault against the frame would have put them above the boarding. They now hang from the **inner longitudinal rib** of each vault (|Z| 4.14), 0.06 m below its underside, in the chamber's red lacquer:

| ID | Before (25 Oct) | After (1 Nov) |
| --- | --- | --- |
| L115 / L117 Statue accent B / H (`spot15`, 12°) | X 44.42, Y 7.75, Z ±4.75; 165 lm | X 44.68, Y 6.424, Z ±4.14; **105 lm**; aimed at the statue's chest (48.83, 4.10, ±5.5) |
| L116 / L118 Shrine wash B / H (`projector36`, 50°) | X 44.42, Y 7.75, Z ±6.25; 1 800 lm | X 45.25, Y 6.356, Z ±4.14; **1 140 lm**; aimed at the carved front (48.63, 4.20, ±5.5) |

The throw is shorter and lower than from the frame, which would have lifted the statues from 174 to about 280 lux at the old outputs; at 105 / 1 140 lm they read **181 lux** (probe on the statue's chest, maintenance 0.8) against 174 lux before, below the crucifix at 231 lux as the parish meeting requires (the 181 / 238 lux in that record come from its own run). Church total 5 485 to 5 473 W (L3 483 to 471 W); wing seat minimum 225.7 to 225.5 lux; nave and wing seat averages, speech, air and noise are unchanged, and the open targets (ambo / altar feedback margins 0.9 / 1.4 dB, wing clarity) are as before. The heads are screened by the frame's inner jamb from the centre of the nave but can be seen from the aisle on their own side (about 27-29 % of 126 test eye points, none on the centre line), so they are finish-matched, not hidden; a pocket in the rib would hide them (owner, architect and lighting designer to decide). **Not designed:** fixing to the rib, cable entry through the lining and the boarding (the lead runs above the roof lining and drops to the hanger, 8.1 m, `roof-pendant`), heat under timber and gilding, glare onto the gilding from the 50° cone, and replacing a head from below. Selected-product photometry is still needed. Saved layouts: `sideVaultLightsRevision = 2026-11-01-side-vault-lights-1` (backup suffix `.before-side-vault-lights`), applied once; a head the user moved, re-aimed, retuned or deleted stays as left.

## Verification

`node scripts/verify_simulator.cjs --report --export-electrical` checks pairs at each modeled side doorway, only one front decorative pair, mirrored tower placements and aims, wall mounts, cornice support, projecting head clearance, real emitter origins at balanced/fast settings, unchanged canvas resolution, fixed shadow identities and ambient brightness across near/far cameras and every quality setting, front-surface coverage from the pedestal to the crown, complete source coverage from near/far and interior/exterior views, remote switch/dimmer updates, connected routes, selection and reversible systems isolation. Existing lighting, audio, airflow, history and import/export checks also run. The GPU regression page in `review/stable-interior-2026-10-06/gpu-check.html` compares actual native/texture shading of plaster, wood, metal, clearcoat and sheen at near/far camera distances.

The full-service calculation after this review gives approximately **346 lux average**, **193 lux minimum**, and **99% of seats at or above 200 lux**, with about **5.51 kW** total running load. These are simulator estimates. The 3D preview and calculations do not replace manufacturer photometry or a construction lighting design.

**Rear centre heads with the axis-2 door wall (1 November 2026).** When the main doors moved to the axis-2 line ([facade-model.md](../facade-model.md)), the two rear centre reading heads moved with the wall to X 5.475. Aimed at their old point (6.2, 0.8, ±1.2) they left the x 11.05 central row at 171 lux, so they now aim between the last two central rows at (8.6, 0.8, ±2.0) and hang at +3.90 m (was +5.95), below the bay 2′–3 aisle fan hubs (+4.20), so their beams do not cross the blades. Combined with the nave and wing changes above: central block minimum 212 lux, all seats at 200 lux or more (simulated estimate, not IES-validated).

**Crossing chandelier and star under the deeper ridge (1 November 2026).** The underside ridge member is now 0.28 m deep (soffit +11.95 m, top +12.23 m; [SPECIFICATION](../beams-roof-connections/SPECIFICATION.md)). The grand chandelier L81 and the star D311 hung from +12.152 m, inside the timber (also inside the earlier 0.16 m ridge). Their chain anchors now sit on the ridge soffit at +11.95 m; the fittings themselves, their height, output and switching are unchanged. Saved layouts move the anchors once (`entranceFitRevision`); an anchor the user changed stays. Fixing into the ridge remains an ENGINEERING HOLD.


## Wing roof and brighter downlights · 1 November 2026, second review

**USER CONFIRMED intent; CONCEPT / ENGINEERING HOLD.** The two 9–10 wings now have ivory boarded lining and red lacquer/gilt roof-member proxies under the existing exterior roof. Eight L8 `projector24` heads keep their IDs and positions over the same bench rows, four per wing. Their output is 3,000 lm each at 24°, 2,700 K; the assumed 120 lm/W gives 25 W per head and 200 W on L8 (previously 2,100 lm / 17.5 W each and 140 W). Front/rear X is 38.940 / 42.210 m, Z is ±8.800 / ±11.400 m, Y is +7.636 m with canopy anchor +7.656 m on the modeled purlin soffit. Actual mounting, driver access and thermal clearance are not designed. No circuit or scene mapping changed ([controls](../electrical-grid/controls.md)).

A full-service four-block simulation (368 book points, maintenance factor 0.8, no daylight) estimates wing mean **380 lux**, minimum **319 lux**, minimum/mean **0.84**, and **100%** of wing seats at or above 200 lux; the previous downlights gave 260.4 / 225.7 lux, 0.87 and 100%. Whole-church average/minimum is 339 / 214 lux, compared with 294.5 / 208.4 lux in the earlier tabulation; subsequent entrance and shrine changes are included in the new baseline, so not all of that difference is attributable to these wing lights. L8 200 W and total 5,533 W are modeled operating estimates. Wing speech remains 0.411 minimum / 0.486 average STI; the ambo/altar feedback margins remain 0.9 / 1.4 dB. The warning and wing clarity targets still fail; no target was relaxed. The roof lining changes the structure-above reference and visual room treatment; the simplified acoustics and diffuse-light coefficients are **not** newly measured or validated for it.

The geometry screen checks sampled fan sweeps against the actual emitter cones, not field tails; no simulated fan-blade warning was reported in the calculation audit. Glare, real blade flicker, vertical faces, wall appearance, IES/LDT photometry, selected products, load, supports, replacement access and commissioning remain unverified. The renderer’s room-bounce boundary now fades through the modeled wing gable and return wall thicknesses, rather than fading to zero at their interior faces; this corrects an artificially dark interior surface and does not change the analytical lux calculation. Day/evening desktop views showed the new lining and downlights; this is not a measured illumination result.

Saved layouts use `wingRoofLightingRevision` with a full `.before-wing-roof-lighting` backup. Only heads still matching the earlier positions, mounting, aim, anchor, flux, optic, colour and finish migrate; user changes and deleted items are preserved. The durable marker prevents repeat migration and failed saves roll back. See `scripts/verify_wing_roof_lighting_reload.cjs`.
