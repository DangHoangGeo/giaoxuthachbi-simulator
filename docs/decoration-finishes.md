# Decoration and finish development · 25 October 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

**Interior finish and display study, 10 November 2026:** paving joints and sheen, nave skirting and cornice, panelled roof lining with gilded rosettes, calmer lacquer, finer joinery grain, red marble pedestal panels, sanctuary details and a display pass (contact shading, highlight roll-off, glow, daylight at the openings). See the [owning record](interior-finish.md) and the [before](../review/interior-baseline-2026-11-10/README.md) and [after](../review/interior-finish-2026-11-10/README.md) captures. Fans stay all white at the owner's request. Display finishes and ornament proxies; owner appearance review pending.

Owner brief: improve exterior, interior and sanctuary decoration and visual realism in the northern Vietnamese Catholic tradition. This revision refines the existing approved composition rather than treating newly invented ornament as historic evidence. The drawing-controlled envelope, liturgical arrangement and parish meeting decisions remain the basis.

**Sanctuary close-up, 3 November 2026:** The four central and side-shrine pilasters use red lacquer fields and bounded raised gilded carving, and the adjacent niche arcs are kept clear of the shafts. At the owner's clarification, red-and-gold skins continue onto the indoor faces of the existing outer concrete support proxies (since 7 November 2026 not onto the faces in the porch; [record](engineering/wing-gables-and-service-room-doors.md)) and doorway-base proxies; the shelf reaches the supports and the previously white side arches are red and gold, while Mary and Joseph stay recessed. See the [sanctuary record](sanctuary-model.md#red-and-gold-pilaster-clarity--3-november-2026). The owner-confirmed concrete above the service room and the existing niche/ceiling discrepancy remain on [ENG-044](engineering/issues.md#concrete-above-the-service-room-and-crucifix-recess--eng-044). No concrete removal or deeper recess is approved.

**Sanctuary detail, 7 November 2026:** The central niche gains connected scrolls and folded, veined foliage, and the central and side-shrine pilasters gain denser climbing relief. The broad reredos ground has reduced grain contrast using a local lacquer material copy. See the [sanctuary revision](sanctuary-model.md#lacquer-and-gilded-carving-detail--7-november-2026) and [desktop comparisons](../review/sanctuary-gilding-2026-11-07/README.md). These are proposed decorative finishes with artisan and material review pending.

The second sanctuary detail pass carries the carving into the canopy band, crown scroll, niche architrave, central capitals, lower friezes and seven lotus panels. Paired climbing vines give the central and side-shrine pilasters a fuller parcel-gilt field. All new gold remains authored procedural display relief on the existing lacquer or gilded surfaces.

**Rich frame carving and continuous grid, 7 November 2026:** Fitted rolled-scroll borders, layered fronds, multi-ring flowers and fuller pilaster panels develop the main arch and side shrines. The red grid now follows shared stations across the chamber ceiling, cornice, plumb cove and side vaults. The five spandrels and shrine backgrounds carry satin lacquer under the sculpted gold. See the [owning model revision](sanctuary-model.md#rich-carved-frames-and-continuous-red-ceiling-grid--7-november-2026) and [desktop review](../review/sanctuary-carved-frames-2026-11-07/README.md). Finish, craft and engineering approval remain pending.

## Sources and cultural direction

- [Project appearance hierarchy](church-view-renderings.md): ivory mineral plaster, terracotta roofs, stone paving, carved red lacquer and parcel gilding. The selected [sanctuary concept](../Thach_Bi_Viewer/references/02-sanctuary/concepts/09-sanctuary-approved-concept.png) governs the blue crucifix and saint recesses, layered gilding and lacquer. These remain concepts, not measured finishes.
- [Sanctuary model](sanctuary-model.md), section sheet 5 and the [25 October meeting](engineering/parish-meeting-2026-10-25.md) govern the sanctuary's arrangement. [Façade model](facade-model.md) and CAD E01B govern exterior geometry; this revision changes no dimensions or roof silhouettes.
- [Timber specification](beams-roof-connections/SPECIFICATION.md) and its approved concept references govern existing foliate carving. The station sprigs repeat that project's leaf vocabulary. No claim is made that every individual leaf pattern is a documented regional motif.
- Cultural corroboration: the [Archdiocese of Hanoi's cathedral account](https://www.tonggiaophanhanoi.org/giao-xu-chinh-toa-ha-noi/), consulted 25 October 2026, describes carved timber screens and red lacquer/gilding in the sanctuary and side altars. This supports the finish direction; it does not approve a Thạch Bi ornament or prescribe all northern churches' appearance. No third-party photograph or artwork is copied into the viewer.

## Implemented in the viewer

`Thach_Bi_Viewer/decoration.js`, revision `2026-10-25-decoration-1`, runs after the sanctuary builder, before display batching. Four shared 256 × 256 procedural data maps use a separate fixed seed, local canvas generation and the existing texture-memory policy. No network asset or external library is required. Colour textures are unchanged; new roughness/height textures use linear data colour space.

| Surface | Display change | Limit |
| --- | --- | --- |
| Exterior plaster, mouldings and ivory roof lining | Fine mineral grain and periodic trowel clouds; subdued highlights | Proposed finish; no moisture staining, damage or construction mix inferred |
| Nave floor and sanctuary pale stone | Shallower bump shading and honed roughness | Existing tile/vein artwork retained; no slip-resistance or selected stone claim |
| Terracotta roofs | Softer specular highlights | Roof geometry and tile artwork retained |
| Sanctuary and station gilding | Fine roughness variation and faint leaf-overlap seams | Proposed gold-leaf appearance; no gold grade, foil size, cost or application specification |
| Red lacquer, column carving and roof timbers | Softer clear coat and satin highlights; roof timbers keep the same reference lacquer roughness as columns | Owner-selected red retained; natural timber tone colour/grain palette remains available |
| Sanctuary scrollwork and relief plates | Bump factor reduced from 0.4 to 0.003 to avoid inflated surface shading | Shader parameter only, not an actual measured carving depth; existing relief meshes retained |

`stations.js`, revision `2026-10-25-stations-2`, adds raised inner pointed mouldings and four small gilded leaf sprigs per station. These remain inside the existing panel outline and relief projection, above the openings and clear of candles and exit signs. The fourteen positions, I–XIV numbering, finial crosses and plaques stay as recorded in the meeting. **The identical cross motifs are still placeholders for fourteen commissioned narrative artworks.** The new surround does not make the art complete or approved. It adds two batched meshes, not fourteen independently rendered assemblies.

## Coordination and registers

No equipment record, equipment position/aim, light output, circuit, route endpoint, route vertex or physical control changes in this revision. No acoustic material input, analytical boundary, ventilation setting, collision shape, structure, walking route or seating arrangement changes. The shallow frame ornament stays inside the previous station envelope. The electrical/decoration register has no new or retired item or specification to export. Its existing category workbooks and summary were inspected and left intact; concurrent equipment/register edits belong to their own work session. No Excel coordinate proposal is made.

The model plan and electrical schedules do not encode these finish maps or frame surface details, so no changed plan/schedule export is required for this finish revision. Existing generated concept galleries are earlier artwork, not renders of this revision; their sources and selections are preserved. Desktop screenshots in the [review record](../review/decoration-2026-10-25/README.md) document this viewer revision instead.

The [central-view constraint](engineering/central-view-constraint.md), [public viewer boundary](web/viewer.md) and [publication permission](web/publication-permission.md) were checked. No fan is hidden as a decorative fix. Existing visible equipment and unresolved light, feedback, speech, airflow, access and concealment issues remain open. Appearance parameters are not measured optical data and cannot establish lux or glare compliance.

## Statue and altar detail follow-up

**25 October 2026 · CONCEPT · automated checks passed; desktop review pending under an owner-authorized exception.** The owner explicitly requested continued minor visual improvements, especially the sanctuary and statues. The existing approved sanctuary concept and current façade figures remain the appearance basis; no new subject, devotional symbol or regional motif is introduced.

- `simulator/catalog.js`: more restrained painted eyes with sculpted lids; tapered beards with shallow grooves instead of overlapping spheres; curved fingers for prayer, holding and key poses; a fuller Child Jesus head while retaining the crown height and Joseph's carrying anchor. Raised/open/sword hand contours remain as before to preserve the coordinated silhouettes. Exterior figures gain unpainted lids and keep their ivory finish. Peter and Paul gain separate book covers, recessed page blocks and spine bands inside their previous book envelopes. Their existing keys/sword and proposed subject status are retained.
- Fine gilded edging follows the actual mantle openings on the painted Marian and Joseph figures. Existing white/blue and green/ochre paint, prayer/carrying poses, haloes and bases remain. These details follow the project's polychrome/parcel-gilt appearance; they do not establish a historical pattern, selected pigment, gilding grade or sculptor's design.
- `sanctuary.js`: two pale floral medallions with foliate sprigs and stems flank the existing altar cross. The relief stays within the front panel, behind the cross's existing forward projection, and outside a clear central field. It is a shallow applied-carving concept, not a structural cut into the altar stone, product specification or mounting design. The approved concept's pale carved altar supplies the direction; its ornamental geometry remains generated interpretation.

The [new review record](../review/sculpture-detail-2026-10-25/README.md) freezes before/after catalogue envelopes and the check results. All six statue envelopes are retained to within a 0.000001 m **software comparison tolerance**, not survey or fabrication accuracy. The current electrical systems JSON and schedule match a freshly generated study export exactly; the layout differs only in its export timestamp. Thus there is no changed equipment/route/register field to refresh, and existing concurrent workbook inputs remain intact. No new equipment, line, vertex, receiver, analytical material, light output or circuit is introduced. Plan coordinates and electrical exports remain current for these details.

The browser tool denied both the local preview origin and the user-opened file URL despite the user's attempts to enable access. Desktop appearance checks and fresh screenshots remain pending. **USER CONFIRMED verification exception, 25 October 2026:** after being told the remaining check was blocked, the owner answered **“Authorize this pass and commit”** to source/headless verification only and a local commit. This exception applies to this pass; it does not mark the shapes visually approved or waive later desktop review. Previously captured images document the earlier finish pass, not these new shapes.

## Roof surface follow-up · 30 October 2026

The existing locally generated terracotta tile map in `realism.js` now gives the exposed ends a shallow rounded outline, a fine lip and restrained firing variation. The colour and bump maps use the same tile outline; the existing roof geometry, UV scale, material settings and random sequence for other finishes are retained. This is an illustrative surface treatment informed by the project's [appearance references](church-view-renderings.md), not a surveyed tile profile, selected product or evidence of age or condition. Tile dimensions, thickness, roof assembly, drainage, loads and fixing remain for the responsible designers; see the [roof specification](beams-roof-connections/SPECIFICATION.md).

The texture changes no equipment, electrical line or position, collision, analysis input, plan geometry or drawing dimension, so the electrical registers, schedules and plan export need no refresh. Existing engineering holds, including the [central-view constraint](engineering/central-view-constraint.md), remain open. The initial desktop images may have used a cached script and do not prove the revised texture appeared; see the [evidence caution](../review/roof-finish-2026-10-30/README.md). The roof is dark in the existing evening scene. Visual review is not measured illumination or construction approval. The [website viewer contract](web/viewer.md) remains applicable.

## Surrounding landscape · 30 October 2026

The existing two rows of eight proposed trees now stand in soil within their existing stone rings, with a locally generated grass surface beyond the courtyard on both sides. The grass starts beyond `|Z| 22.3 m`; the existing model's side-stair approach envelope reaches `|Z| 21 m`. The forecourt and approaches keep the existing paving, and tree positions do not move. The grass is raised slightly above the presentation ground to avoid display depth conflicts; this is a rendering offset, not a site level. **CONCEPT / UNSURVEYED:** neither the grass edge nor the trees, grades, drainage, planting, accessible routes or actual site boundaries are surveyed or approved. A site designer and the parish must resolve them together.

The existing tree visibility switch is now named **Show landscaping / Hiện cảnh quan** because it hides the grass and tree beds as well as the trees. `treesToggle` remains the same control ID. No equipment, electrical line, calculated boundary, walk collision or building dimension changes; plan and electrical exports do not encode the presentation planting. The existing category registers and their concurrent edits are untouched. See the [desktop review](../review/grounds-2026-10-30/README.md). The [web viewer contract](web/viewer.md), [central-view constraint](engineering/central-view-constraint.md), [roof specification](beams-roof-connections/SPECIFICATION.md) and [appearance references](church-view-renderings.md) were checked; no engineering hold is closed.

## Timber finish on doors, windows and pews · 20 November 2026

**CONCEPT.** The owner asked for substantial-looking timber with more natural colour and grain. The red-brown door palette takes its cue from the red-lacquered timber vocabulary already used in the church. The window joinery shares the red-brown door materials and the pews use walnut-brown tones. Timber species, stain, physical samples and fabrication remain open. [Archdiocese of Hanoi, cathedral interior](https://www.tonggiaophanhanoi.org/giao-xu-chinh-toa-ha-noi/)

| Viewer surface | Colour treatment |
| --- | --- |
| Front and side doors | Deep red-brown leaves, a quieter recessed field and slightly lighter timber mouldings. The existing rosettes share their panel's tone. The treatment follows both the open and closed assemblies. |
| Window timber | Shutter stiles, recessed fields and raised profiles use the door leaf, panel and edge materials respectively. The twelve C/G windows have exposed masonry reveals and a carved lotus-and-vine band above the shutters. The upper shutter field is solid recessed timber. Two slender uprights, a bevelled diamond and a pointed lancet crown stand proud of each face. Closing the shutters screens the lower glass and opening them restores the view. A solid moulded lower apron carries the wood grain. The clear body glazing has a neutral perimeter in both glass modes. Its low reflection and opacity let the solid field show the same material as the main door leaf. This concept variant also applies to the four wing windows. Since 21 November 2026 each inner-window leaf is a pair of 0.55 m folding halves inside the glass ([DX-09](design-excellence.md#open-doors-and-windows-21-november-2026)). |
| Nave pews | Walnut-brown backs and ends, warmer seats and handrails, and darker feet and supports. Both the long and short seating layouts use the same palette. |

The four embedded photographic maps replace the old synthetic stripes on these timber surfaces. Grain follows the length of the seats, backs and rails, and runs vertically on the door and shutter panels. The display finish blends the photograph over a chestnut base, retaining 28% of its colour variation on doors and windows and 34% on pews. Reduced bump shading keeps the lighter grain from catching the lamps in parallel streaks. Materials share a colour and a height map for each timber, with 768 × 768 pixels per map in standard graphics and 384 × 384 in light graphics. The neutral finish control can still remove and restore the presentation finish. [Photographic map provenance and CC0 credits](../Thach_Bi_Viewer/references/materials/provenance.json)

The carved band fits within the existing 220 mm head. These are presentation profiles pending craft review. Fabrication, privacy, shading and daylight performance of the lattice option require review. The drawn openings, hinges, seating dimensions and engineering inputs retain their recorded values. [Opening coordination](engineering/outer-wall-and-marian-art-2026-11-08.md) · [Seating study](interior-systems-plan.md) · [Desktop comparisons](../review/timber-finish-2026-11-20/README.md)

## Outstanding review

**USER CONFIRMED, 25 October 2026:** “mirror things” means **minor visual details** in this decoration request. It is not a request to reflect the model. ENG-027, the separate possible drawing/model left-right mirror, remains open. This finish revision applies no global reflection and changes no saint, tower-board, stair or station side assignment. A coordinate reflection needs its own coordinated geometry, winding, navigation, equipment, route and register migration.

Parish/artist review is still required for the station narratives, statue sculpture, precise regional motifs and final finish samples. Structural support, fixing, fire behaviour, service access, humidity durability and cleaning methods require the relevant designers. The present textures provide no product performance or purchasing approval.

## Continuous stone wall colour · 20 November 2026

The owner chose pale yellow cream for interior walls and mineral-finished nave supports, with cream-grey stone colours outside. The surfaces are continuous. Muted warm sandstone picks out the carved detail. [Desktop comparisons](../review/wall-stone-2026-11-20/README.md)

## Veranda columns and overhead plaster · 21 November 2026

**USER CONFIRMED** finish intent. The inner walls on C/G, their columns and opening surrounds, and the passage faces of the B/H arcade use the nave’s pale yellow cream (`#f4e4bd`). The same paint continues over the pointed cross-arches, their mouldings and the sloping soffit. The outer face of the B/H arcade retains the exterior stone palette. [Desktop detail and upward view](../review/veranda-finish-2026-11-21/veranda.jpg)

The 20 C/G pedestals have a square foot, shallow stepped mouldings and one small six-petal rosette facing each side. The profile fits inside the previous 0.84 m square model footprint. Each foot meets the veranda paving at −0.320 m and rises through nave floor level to +0.600 m. The 12 smaller feet beside the six doorways use the plain moulding and meet the same paving. The base-top dimension is **DRAWING SHOWN**, from nave finished floor to the top of the side column base, printed section sheet 4, S021. The profile and relief are **CONCEPT** interpretations of the exterior E02/EW pedestal. Substrate, fixings, moisture detailing and final finish samples remain for design review. [Dimension register, Dimensions!A326](layout_design/Thach_Bi_Church_Dimensions.xlsx) · [Side elevation and porch geometry](exterior-23102026/sides.md)

The review image uses the desktop visit-only model by day. The left view looks from the veranda to axis 5/C. The right looks up the same passage. The review session masked the artwork under publication hold H8. The model check measures each foot against the veranda paving mesh, verifies its top and checks the paint on the walls and overhead plaster. Equipment layout, control, route and register fields retain their existing values. [Publication record](open-source/publication-checklist.md)

## Walnut pew panels · 12 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

The two ends of each pew carry a burnished bead following the existing
shoulder. A five-petal lotus and two returning scrolls echo the nave timber
in a quieter walnut finish. Both members of the small cross retain the
original satin brass. The previous exterior trim rule had recoloured the
horizontal member on the earliest short pews.

The original paths in [planning.js](../Thach_Bi_Viewer/planning.js) are
drawn over the existing [CC0 grain](../Thach_Bi_Viewer/references/materials/provenance.json)
by [realism.js](../Thach_Bi_Viewer/realism.js). They use the local profile of
“Shaped pew end” in the bundled pew builder. Only the outward faces receive
the panel. The backs and edges use a strip of plain grain. The same procedure
produces the standard 768 × 768 and reduced 384 × 384 colour and height maps.
The neutral finish removes both maps.

This is a display proposal for parish and woodworker review. No timber was
removed in the model. Carving depth, edge treatment, residual section, finish
durability and safe fabrication remain open. The footprint, height, aisles,
kneelers and both seating schedules retain their earlier dimensions.
[Desktop study](../review/pew-and-dais-2026-12-12/README.md)

## Exterior mineral finish and relief · 13 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

[Compare three elevations](../review/exterior-stone-2026-12-13/compare.html)
or see the [capture and test record](../review/exterior-stone-2026-12-13/README.md).
The owner asked to concentrate on the outside walls, twin towers and front
façade. The existing #c1beb4 continuous wall colour and #c5c1b7 mouldings
remain the base palette. A warmer #a79070 sandstone accent picks out the
tower ornament and recessed flutes, the niche crests, the veranda corner
leaves and capitals, and selected rear carvings. The six portal sprays and
their backs take a deeper #9b886b stone. Cream continues around the
passage faces. Colours and local darkening are for the desktop display.

[Exterior relief](../Thach_Bi_Viewer/exterior-relief.js) runs once after the
arch orders are in place. It projects the static masonry triangles into a
two-channel texture. One channel stores the local shading estimate and
one stores the frontmost depth over an 8 m range. The front, rear, both
sides and upper tower sides have separate rectangles. At the standard 40
pixels per metre, eight directions sample neighbouring depths at offsets
of 1, 3 and 8 pixels. Larger discontinuities are rejected. A short filter
softens the stepping at curved borders. The shader checks the surface
normal and depth before applying the shading and samples the original
mineral map at two scales to break up broad patches of uniform plaster.

This approximation favours outward faces. Deep returns, the inner faces
between the towers and surfaces behind a projecting element can receive
little of the new shade. No additional shadow pass runs while navigating.
Light graphics skips the texture. Neutral drawing colours and isolated site
layers omit the projected contact effect. It adds no design light, changes
no simulator reflectance and provides no evidence of illuminance.

[Decoration](../Thach_Bi_Viewer/decoration.js) also retains the entrance,
ceiling and altar study from 12 December, documented in the
[interior record](interior-finish.md#entrance-and-ceiling-finishes--13-december-2026).
The new local artwork consists of original procedural paths and colour
fields. No third-party artwork, network resources or measured product
finishes were introduced. Architect and artisan review of samples in sun,
shade and evening light is pending. The physical finish, exposure, runoff,
support and cleaning arrangements stay open.
