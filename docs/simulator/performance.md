# Viewer performance and memory

The 7 October 2026 optimization preserves the design geometry, all equipment IDs,
positions and settings, materials, emitter physics, collision model, source notes,
and analytical samples. It changes display storage and runtime work. It does not
resolve the documented lighting, feedback, wing clarity, ventilation or sightline
shortfalls.

## Geometry storage

[render-batches.js](../../Thach_Bi_Viewer/render-batches.js) builds indexed display
buffers directly from source meshes, one material per original top-level group.
It retains the original vertices, normal/UV seams and triangle order; it does not
weld, decimate or remove carving. Previously the viewer expanded every indexed
triangle into three independent vertices, then kept transformed copies of every
part until the final material buffer was assembled. Fixture prototypes now use
the same direct indexed merger. The original object hierarchy remains available
for source inspection, GLB export, picking and verification.

The group-to-display mapping still governs roofs, openings, seating and timber
variants. Static display meshes and the retained architectural source graph skip
matrix recomputation. Equipment and fan heads remain dynamic. If future code moves
an architectural source after batching, it must explicitly update its matrices and
rebuild the corresponding display geometry.

### Sanctuary carving · 4 December 2026

Sanctuary ornament keeps its indices from the original leaf, stem and sculpted
parts through each merge. Mirrored parts reverse the triangle indices so the
outward faces, normals and texture coordinates match the expanded version. The
fit test for each scroll also indexes the backing contour and opening edges by
0.10 m height strips. Each vertex uses the same crossing rule against the edges
that can intersect its horizontal ray.

From `0a199fb`, the model check went from 331,783,270 to 288,866,246 bytes of
display geometry buffers (12.9% lower). It counted 7,441,781 triangles in 174
architectural batches in both revisions. These figures cover positions, normals,
UVs and indices. Sustained frame-rate improvement remains unverified. [Sanctuary model](../sanctuary-model.md#sanctuary-carving-storage--4-december-2026)

### Furniture finish · 12 December 2026

The [pew and dais study](../../review/pew-and-dais-2026-12-12/README.md)
keeps the 7,441,781 architectural triangles and 288,866,246 geometry bytes.
The model check now counts 175 batches. The new walnut panel material
shares one pair of 768 × 768 colour and relief maps across the pews
(384 × 384 in light graphics). Standard graphics also use one 1920 × 640
two-channel 8-bit contact map covering X 4–52 m and Z −8 to +8 m. Its base
data occupies 2,457,600 bytes before mipmaps. The existing final display
pass reads depth and this map without another render of the church.
Geometry accounting excludes textures and render targets.

## Lighting work

[light-grid.js](../../Thach_Bi_Viewer/simulator/light-grid.js) divides the display
domain X [−24, 64), Y [−4, 40), Z [−32, 32) metres into 4 m cells. Each cell keeps
every point source, plus every spotlight whose infinite outer cone intersects the
cell's enclosing sphere. The sphere has a 2 mm margin and the cone is conservatively
expanded for Float32 upload rounding. A source is rejected only when it cannot
illuminate that cell. There is no brightness threshold, distance cutoff or
camera-dependent source removal. Surfaces outside the domain use the complete list.
Unsupported texture sizes also fall back to the complete list.

The texture-backed shader uses the original source order and the same physical
material calculation. Native lights are masked out of that list to avoid double
counting. The recommended layout averages 66.4 candidates per cell instead of 194;
the additional grid texture occupies 4,026,880 bytes. Camera movement and dimming
reuse the grid; source membership, position, aim or cone changes rebuild it.
`verify_light_grid.cjs` checks more than 1.8 million contributing-source cases and
cone boundaries. `verify_gpu_lighting.cjs` compares the grid with the complete loop
on the GPU, including domain boundaries, native-light mixing, lacquer, gold and
sheen. The recorded 32 cases have identical RGBA output.

Fresh layouts use the fast native-light budget; saved quality settings remain
respected. All lamps still contribute, with the same physical shading. The two
standard preview shadow slots retain their lamp identities. Camera-only native
pool reassignment reuses shadow maps; fixture edits and building/systems visibility
changes invalidate them. No analytical light, sound or fan input changes.

## Resolution and frame scheduling

**View settings → Preview resolution** defaults to automatic. It starts at up to
one device pixel per CSS pixel, bounded by a 1.3 million pixel starting budget,
then reduces the ratio in 0.15 steps during sustained slow frames, to a floor of
0.5. Full, 75% and 50% settings are explicit alternatives, relative to the existing
device-ratio cap of 1.5. The control displays the actual framebuffer dimensions.
Resolution adapts independently of the simulator's native-light budget. It affects
sharpness, not equipment outputs, material properties or analytical samples.

The **Use light graphics** button saves the current layout and restarts the offline
viewer with `?graphics=light`: 50% resolution, antialiasing off and preview shadow
maps off. Illumination and physical reflections remain active. This explicit mode
trades edge/detail sharpness and preview shadows for weaker hardware. The same
button restores standard graphics. PNG capture renders immediately before reading
pixels, allowing `preserveDrawingBuffer` to stay disabled.

**Display pass, 10 November 2026.** Standard graphics draw the scene into a
floating-point target and add contact shading, highlight roll-off and glow
(`display-finish.js`; see the [interior finish study](../interior-finish.md)). One
evening nave frame at 1600 × 900 took 146 ms without and 156 ms with the pass in
headless Chrome on an Apple M1 Pro. Light graphics and `?finish=off` skip it, and a
failure switches it off for the session. It changes no lamp, material or analytical
sample.

On a slow Walk frame the viewer consumes up to 120 ms of elapsed time and
checks movement in steps of at most 25 ms. The original floor, clearances and
collision rules govern every substep. The displayed eye eases between floor
levels. The minimap reports the actual floor. Cinematic playback retains its
shot timing. [Desktop walk review](../../review/desktop-realism-2026-12-04/README.md)

Navigation renders at the available frame rate. A stationary view renders up to
approximately 30 fps while fans and other simulation updates remain current. Hidden
tabs stop the main viewer work; resume resets timing. The minimap writes to the DOM
only when its displayed position/orientation changes. No animation speed, collision
rule or analysis threshold is adjusted to make a benchmark pass.

## Equipment edits and controls

Circuit switches, dimmers, fan speed controls and sound faders update their fixtures
in a synchronous batch, then notify the map, control panels, audio and route layer
once. A single-item edit also emits once. Undo/import restores the complete layout
before notifying consumers, preserving the existing history boundaries and saved
IDs. Display-only settings no longer schedule a full lighting/acoustics/air analysis;
physical inputs still invalidate it.

Rebuilding a fixture releases its old private glow material and obsolete pendant
references. Selection outlines release both geometry and material. Live fixtures
and placement previews protect their shared prototypes; only the oldest unused
variants are evicted, retaining at most 32 unused prototypes. The copied primitive
cache retains at most 256 entries. Undo can regenerate an evicted variant from its
unchanged serialized parameters. Fan oscillation updates its moving hierarchy
directly; the physical fan source coordinates match the former full-fixture update.

Electrical schedules are recalculated from current inputs, while existing route
meshes keep their buffers whenever their exact points and displayed radius match.
Moved/removed equipment still changes/removes its route, with the same stable IDs.
The measured 32-light circuit action changed from 64 item notifications and 329
reallocated route geometries to one notification and zero reallocations. Twenty
forced fixture rebuilds now release all 20 old glow materials.

The later [concealed-wiring revision](../electrical-grid/routing.md#concealment-revision-7-october-2026)
changes route geometry while preserving those reuse rules. Its removable-cover
proposals draw in two finish batches; individual hidden source covers retain
metadata and reusable buffers. Unchanged rebuilds retain both route and cover
geometry. Filters replace and dispose only affected display batches. This adds
no continuous allocation loop; it does not establish a frame rate on a weak PC.

The simulator audit stress-tests nested/interrupted batches, undo/redo, live and
preview cache protection, more than 100 geometry edits, material disposal, route
reuse and unchanged fan source positions. `verify_viewer_controls.cjs` checks real
browser controls, moving blades, systems isolation and saved move/dim/deletion
through reload and import. Derived feedback margins are recalculated after reload,
not treated as user-entered fields.

## Memory in light graphics

Explicit `?graphics=light` also resamples static finish, stained-glass and relief
canvases at texture creation. Images larger than 256 pixels on either axis use half
width/height, capped at 512 pixels on the longer side, with proportional rounding.
The drawing code still generates the original artwork, then makes its display
copy; native reference/gallery files remain untouched. Each reduced texture records
original/display dimensions and its resampled status in `userData.displayResample`.
A weak cache shares one reduced canvas per input without retaining the original.
This reduces resident image storage, not the transient peak of procedural drawing.

Standard mode retains original canvas identity and resolution. Text labels, small
niche glows, the environment map, shadows and numeric lighting DataTextures are
outside this policy. Color space, UV repeat, wrapping, texture roles, lacquer/gilt
material settings and analytical properties stay the same. Finish and clear/stained
glass toggles reuse their existing textures without allocating a second tier.
Image/GLB exports from light mode contain the reduced preview detail; restore
standard graphics for detailed exports. The View settings note states this tradeoff.

`verify_texture_memory.cjs` checks source preservation, shared reuse, idempotence,
size/aspect bounds and resampling provenance. `verify_texture_browser.cjs` compares
actual scene textures and every material's physical settings across both modes,
checks unchanged numeric light-grid data, toggle identity and PNG capture, and
captures desktop/phone day/evening plus the alternate frame/seating mode. Its
RGBA8-with-mipmaps estimate comes from image dimensions; it is not measured VRAM
and excludes renderer allocations such as shadows and environment processing.

## Listening mode

Room impulse responses and the long STIPA-like sample are generated in small
cooperative tasks, retaining the original PRNG, filter arithmetic, sample order
and normalization. Timer-based yielding gives ordinary control timers a turn too. Work checks its
four-millisecond budget every 4,096 samples. This is a
cooperative target, not a maximum browser-task latency guarantee. It works offline
without workers, external audio services or extra runtime packages.

The last complete room response remains active during an update. Only the latest
requested room can replace it, including when inputs return to an earlier room.
Initial Play waits for a complete response. Entrance finish, banners, seating and
bulk settings restores now invalidate it too. Identical pending room/sample jobs
are shared. Cancel prevents obsolete playback and closes late microphone streams;
bounded shared signal preparation may finish and cache its result after Cancel.

Only switched-on loudspeakers allocate spatial chains. Muted chains drain for
1.6 seconds (covering the maximum 1.45-second programme delay and input fade)
before teardown; a quick re-enable retains the same chain and delay contents.
Changing a speaker response updates its two preview filters in place. The default
20 active speakers use 260 chain nodes instead of 390 nodes for all 30 registered
speakers. Their propagation/DSP delays and analytical inputs are unchanged.
Only the pure arrival calculation is cached for an unchanged receiver, room and
source revision. Items, all settings and seating invalidate this cache; receiver
coordinates are not rounded. Head orientation, source gating, fan position/noise
and local analysis readings continue to update. Removed chains release their
specific upstream bus connection as well as their own nodes. Hidden tabs suspend
the existing audio context; Stop retains the prior fan/background listening
behavior. A closed listening panel stops its meter timer.

`node scripts/verify_audio.cjs` checks byte-for-byte signal parity against the
original synthesis at 44.1/48 kHz, low-rate skipped bands, playback races, room
replacement/cancellation, cache invalidation, active-chain allocation, delayed-tail cleanup and the file/meter UI.
`verify_audio_browser.cjs` exercises actual Chrome Web Audio, embedded speech,
digital signal levels, room changes and walking with lights and fans running.
Its output device is muted. It does not establish headphone sound quality,
calibrated acoustic accuracy or a frame rate on weak GPUs.

Run `node scripts/verify_model.cjs` to verify source/batch triangle counts,
transformed positions, normals, UVs and buffer memory reduction, alongside the
existing geometry and navigation checks. Run `node scripts/verify_simulator.cjs
--report --estimates` for equipment and calculation consistency. Browser evidence
is recorded in [the performance review](../../review/performance-2026-10-07/README.md).

Additional checks: `node scripts/verify_light_grid.cjs` and
`node scripts/verify_viewer_performance.cjs`. Optional browser checks use an installed
Playwright module and Chrome; they add no dependencies to the offline viewer:

```sh
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node scripts/verify_gpu_lighting.cjs
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node scripts/profile_viewer.cjs --out=/tmp/church-standard
PLAYWRIGHT_MODULE=/absolute/path/to/playwright node scripts/profile_viewer.cjs --light --cpu=4 --out=/tmp/church-light
```

CPU throttling is applied after startup. It does not emulate a weaker GPU or prove
a frame rate on every old PC. Full resolution remains available for detailed review.

No equipment layout, control mapping or specification changes in this rendering
work. A pre-existing verification side effect was found: its temporary move test
restored equipment `L3`'s position but not its pendant anchor. The exported snapshot
therefore showed +10.394880 m instead of the actual model's +8.590 m anchor. The test
now restores both; the paired electrical exports, category registers and summary
are refreshed, correcting only route `drop:LC1:L1:light:-1:L3` from 8.391731 m to
7.005 m in that performance snapshot. This restored the existing model intent.
Those route lengths are now superseded by the separately recorded
[concealed-wiring design revision](../electrical-grid/routing.md#concealment-revision-7-october-2026).
Quantities, IDs, equipment output and entered workbook fields remain preserved.
Governing documents checked: [sanctuary](../sanctuary-model.md),
[systems brief](../interior-systems-plan.md), [lighting](../systems/lighting.md), [sound](../systems/sound.md),
[simulator methods](methods-and-limitations.md), [controls](../electrical-grid/controls.md)
and [register workflow](../electrical-grid/register.md).
