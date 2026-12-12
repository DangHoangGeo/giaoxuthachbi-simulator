# Thạch Bi Church — design simulator guide

**6 October 2026 · lights, fans, sound and decoration in the shared 3D model**

[Open the simulator](../../Thach_Bi_Viewer/OPEN_CHURCH.html) → choose **Simulator** in the header. See the [documentation index](README.md), [methods and limitations](methods-and-limitations.md), and [electrical grid and controls](../electrical-grid/README.md).

The simulator turns the existing 3D model into a working test bench. You can place every light, fan, loudspeaker, microphone and decoration, and switch each one on or off. You can see the results as numbers and colour maps, and you can **hear** the loudspeakers from any seat. Its recommended design is a comparison baseline for the [interior and systems plan](../interior-systems-plan.md), with unresolved performance targets recorded below.

All values are transparent engineering estimates for comparing options. They are not certified lighting, acoustic, airflow or electrical calculations. Confirm the final choices with the professional tools and site measurements listed at the end.

**Revision context, 7 October 2026:** the [6 October calculation audit](../../review/stats-audit-2026-10-06/README.md) records the earlier 380-seat model. The earlier sanctuary revision sampled 368 seats; the 1 November entrance-row removal changes the two layouts and their receiver counts. See the [current seating plan](../interior-systems-plan.md) and [methods and limitations](methods-and-limitations.md). Earlier tables and revision notes below retain historical results. Read [methods and limitations](methods-and-limitations.md) before using any estimate or claiming a design target has passed.

---

## 1. Is the model to scale? Why did the interior feel cramped?

The primary dimensions match the drawings. The crowded feeling came from three presentation problems in the earlier model, not from scale. All three are now fixed.

Measured on the vector PDFs (section sheet 4 = `giao-xu-thach-bi-06…pdf`, plan = `…04…pdf`) and compared with the model:

| Item | Drawing | Model | Status |
| **Tower stages** | **belfry (stage 4) clearly narrower than the stages below** | stages narrowed by only 0.15 m each | **corrected: 4.90 / 4.65 / 4.45 / 3.90 m; balcony and dome scaled to match** |
|---|---|---|---|
| Clear width between inner walls C–G | 14.50 m | 14.50 m | ✔ |
| Column rows D/E | ±3.60 m (7.20 m apart) | ±3.60 m | ✔ |
| Bay spacing along the nave | 4.50 m (9–10: 7.20 m) | same | ✔ |
| Column shaft width | ≈ 0.59–0.60 m (measured) | 0.58–0.64 m taper | ✔ |
| Column base | ≈ 0.84 m wide, 0.60 m high | 0.82 m, 0.60 m | ✔ |
| Column top | +9.40 m (8.802 m shaft on 0.600 m base) | +9.40 m | ✔ |
| Main eave / ridge | +7.13 m / +12.47 m | same | ✔ |
| **Main tie beam between D and E** | **+8.59 … +9.18 m (0.59 m deep)** | was 0.24 m deep at +9.1 m | **corrected** |
| **Side beams C→D and E→G** | **+6.66 … +7.00 m** | were missing | **added** |
| **Purlins** | **≈ 0.50 m apart (≈14 per slope)** | 5 per slope | **corrected** |
| King posts, diagonal braces, knee braces | **not on the drawing** | present | **moved to an optional "proposed bracing" layer, hidden** |
| **Entrance bay between the façade and axis 2′** | **terrace at +8.39 m carrying the three shrines (front elevation); main roof starts at axis 2 (side elevation)** | no roof: sky and the backs of the shrines showed above the main door | **terrace slab and nave gable wall added** (inferred from the elevations; confirm with CAD) |

Why it felt cramped:

1. **A very wide camera.** The walk camera used a 68° *vertical* field of view, about 100° horizontal on a laptop. Nearby columns were stretched at the screen edges and dominated the view. The default is now a natural **75° horizontal** lens, adjustable from 45° to 110° in *Simulator → Settings*. The before/after pair in `review/simulator-2026-10-06` shows the difference.
2. **Invented roof members.** Diagonal braces, king posts and two sets of knee braces filled the space above the nave, but they are not on section sheet 4. The roof now shows the frame as drawn. The earlier bracing can be switched back on for comparison.
3. **Walking speed and eye height.** Walking at 2.05 m/s (jogging pace) makes rooms feel smaller. It is now 1.4 m/s. The standing eye height is 1.60 m, which suits an average adult in Việt Nam; both are adjustable.

In the desktop walk, the eye eases up or down over each riser and returns to the
selected height on the landing. The model checks each short movement against
the actual floor and clearances. Choosing a destination places the eye at the
selected height immediately. [Desktop walk review](../../review/desktop-realism-2026-12-04/README.md)

Real constraints remain. The columns really are about 0.6 m timber shafts on 0.84 m bases, 4.5 m apart. From the outer seats they block part of the view, as the earlier sightline study showed. They now carry the red lacquer and gilding of the sanctuary, as do the beams and roof timbers; *Settings → Structural timber tone* changes the beams and roof timbers back to natural, light or dark timber.

---

## 2. The recommended starting design

Every fixture hangs from, stands on or is fixed to something the model actually has; the checks cast a ray from every wall fixture and pendant anchor to prove it. No light shines through a spinning fan.

| System | What is installed | Why |
|---|---|---|
| Reading light, central blocks (L1) | 14 twin-head LED projectors (2 × 2 300 lm, 28°, 3000 K, CRI 90) on side brackets on the sanctuary face of the main tie beams (axes 3–9, either side of the gilded band at z ±2.6 m), in the beam lacquer, heads tilted ±8° along the nave | Even light on books under the beams and mid-bay; narrow beams stay off the fan blades |
| Reading light, outer blocks (L2) | 14 twin-head projectors (2 × 2 300 lm, 36°) on the sanctuary face of the side beams, either side of the gilded cartouche, aimed under the beam (z ±5.6 m) | Covers the outer benches between bays |
| Rear rows and entrance | 2 twin-head brackets in the wall plaster colour inside the entrance façade: one head for the last rows (5 500 lm), one for the centre seats and the entrance aisle (3 300 lm) | Bay 2′–3 has no tie beam, and the nave is open back to the façade; this was the darkest corner |
| Sanctuary (L3) | From the axis-9 beams: altar key lights (2 × 4 500 lm, 24°, with shadows), ambo key light, step fill, presider's chair spot, two frame washes, and a wash plus a narrow accent for each shrine. Inside the lined chamber, on its side walls behind the front frame: two crucifix accents, the tabernacle accent, reredos washes and base washes, and two vault uplights on the springing cornice | Faces and liturgy lit from the front, not from above; the dark lacquer and gilding get their own light, with the altar brightest and the shrines below the centre. Outputs were lowered so that the blue recess and the red lacquer keep their colour at night. Levels are in `docs/sanctuary-model.md` |
| Roof uplight (LA) | 7 wide uplights hidden on top of the tie beams (axes 3–9; axis 10 carries the sanctuary frame) | Warm timber roof in the evening; the nave feels taller |
| Decorative (LD) | 3 brass chandeliers on chains from the ridge over the crossings, at +7.3 m since 19 October 2026 (were +6.3 m); a 12-lamp chandelier at the 9–10 crossing, hung at +9.2 m above the sanctuary frame's sightline; 14 brass sconces and 2 on the chamber walls | The character of the reference images |
| Verandas, steps, façade (L4–L6) | 18 lanterns (2 000 lm), one at every veranda pier; brass sconces beside the main door; lanterns on the tower fronts over the platform and steps; side-door lanterns; cornice-coloured light bars and compact floods on the tower cornice ledges (+8.39 to +29.09 m) | Nothing stands on the courtyard, platform or steps where people walk; every exterior light is fixed to the building |
| Air (F1) | 12 ceiling fans (1.42 m) mid-bay over the two side aisles, between the centre and outer blocks | Where parishes really hang fans: nothing over the processional aisle, quiet at speed 2, ~0.33 m/s at the seats |
| Festival exterior (L7, off except at feasts) | No bulb strings: the owner retired every festival string light on 3 November 2026 (the front-terrace string L219 on 2 November); the red lantern strings in the porch bays are retired too. Floods on the +23.14 m tower ledges (belfry and dome), on the terrace (central shrine) and on the rear veranda roofs (rear gable) | The church outlined in light for Christmas and feasts; switched on by the *Christmas & festivals* scene |
| Sound (A1–A3) | 12 slim 0.6 m wall columns, painted the wall colour, in the corners where the side-wall piers (axes 4–9) meet the walls, at 3.45 m, turned toward the back; 4 veranda pendants; 2 courtyard horns on the tower fronts (off) | Barely visible and nothing on the timber columns; each speaker covers the rows behind it, time-aligned to the priest's voice |
| Microphones | Ambo and altar gooseneck mics | The system runs at about 67 dBA, which keeps both microphones more than 3 dB inside the stability allowance |
| Décor | Statues of Our Lady (left) and Saint Joseph (right) in the raised shrines on the column line, flowers at their feet and beside the tabernacle, Paschal candle beside the ambo, palms, banners. Christmas tree, nativity grotto, star, red lanterns, pennants and an aisle carpet are ready but hidden | Matches the reference interior; seasonal items are one switch away |
| Roof underside | Timber lining with about 50 % slotted acoustic boards | Speech clarity *and* support for singing |
| Entrance hall | Timber slat acoustic panels (≈ 75 m²) under the terrace and along the top of the entrance wall | The wall facing the loudspeakers: no late reflection back to the sanctuary, and a shorter reverberation for the whole room |

The **Full service · evening** scene gives these results at the 300 sampled seats (60 % occupancy, doors open, 28 °C):

| Measure | Result | Brief target |
|---|---|---|
| Maintained light on books | 330 lux average · 99 % of seats ≥ 200 lux (lowest 171) · uniformity 0.52 | 200–300 lux |
| Light on the aisle floors | ≈ 85 lux at the main-door threshold, 133–290 lux along the centre, side and cross aisles; entrance hall 59–215 lux | ≈ 100 lux on circulation |
| Light on the veranda floors | ≈ 36–45 lux average, at least 24 lux | ≈ 100 lux trial (see below) |
| Speech intelligibility | STI 0.63 average · 0.46 minimum · 80 % of seats ≥ 0.60 | ≥ 0.60 at every seat |
| Speech level | 67 dBA, 90 % of seats within ± 1.5 dB | ±3 dB |
| Microphone feedback | 3.5 dB (ambo) and 3.7 dB (altar) beyond a 6 dB stability allowance | stable with gooseneck microphones |
| Background noise | 42 dBA (fans + outdoor + people) | ≈ 35 dBA where practicable |
| Seated air speed | 0.33 m/s average (central 0.30, outer 0.35), up to ≈ 0.45 m/s at fan speed 3 | 0.3–0.8 m/s trial |
| Reverberation time (500–1000 Hz) | 1.22 s | choose with the acoustician |

> **Update (7 October 2026):** the table above predates the sanctuary rebuild and the removal of the front nave row. The current run samples 288 nave seats and 80 wing seats: 349 lux average on books, 99 % of seats at 200 lux or more (lowest 197, four seats at the ends of the last row); STI 0.61 average and 0.44 minimum, with 85 % of nave seats at 0.60 or better; feedback margins of 1.2 dB (ambo) and 1.7 dB (altar), below the 3 dB the checks ask for; 0.40 m/s seated air speed; 43 dBA; 1.16 s. Sanctuary light levels are in `docs/sanctuary-model.md`.
| Electrical load | ≈ 3.4 kW · 5 kWh per 1.5 h service (festival exterior off) | measure after installation |

The verandas are the one place the lanterns do not reach the brief's 100 lux trial. About 40 lux is enough to walk safely and suits the arcade at night. If the verandas will seat overflow worshippers at festivals, add downlights to the veranda roof for those days. You can test this with *Add → LED projector*.

What each decision is worth, from the same simulator:

| Variant | RT mid | STI avg | Seats ≥ 0.60 | STI min | Noise |
|---|---|---|---|---|---|
| **Recommended** (½ acoustic roof lining, slatted entrance hall, 60 % full, doors open) | 1.22 s | **0.62** | **81 %** | 0.56 | 41 dBA |
| Entrance hall left as plaster | 1.33 s | 0.61 | 63 % | 0.54 | 41 dBA |
| Plain timber roof lining (earlier proposal) | 2.18 s | 0.52 | 0 % | 0.46 | 42 dBA |
| Tile underside as drawn (no lining) | 2.16 s | 0.52 | 0 % | 0.47 | 42 dBA |
| Acoustic roof lining throughout | 0.81 s | 0.71 | 100 % | 0.63 | 41 dBA |
| Recommended, weekday (25 % full) | 1.32 s | 0.60 | 51 % | 0.54 | 41 dBA |
| Recommended, festival (100 % full) | 1.12 s | 0.65 | 96 % | 0.58 | 41 dBA |
| Recommended, doors and openings closed | 1.44 s | 0.59 | 29 % | 0.52 | 41 dBA |
| + 12 wall fans on the piers (common column fans) | 1.22 s | 0.53 | 1 % | 0.46 | 52 dBA |
| Loudspeaker delays not aligned | – | 0.58 | 32 % | 0.49 | 80 seats with echo risk |

Four conclusions for the parish:

- **Room acoustics matter more than speaker count.** A hard timber or tile ceiling keeps the reverberation around 2.2 s, and no loudspeaker layout then reaches STI 0.60. Treating about half the roof lining with slotted acoustic boards is the single most effective change, and still leaves a lively room for singing. A fully absorptive ceiling is clearer but too dry for congregational singing. Slatted panels in the entrance hall, on the wall that faces the loudspeakers, add the next step: seats at STI ≥ 0.60 rise from 63 % to 81 %.
- **Ceiling fans should be large, slow and quiet.** The common wall-mounted column fans add about 10 dB of noise and wipe out the gain from good loudspeakers.
- **Time alignment is essential.** Without aligned delays, 80 seats hear the front loudspeakers as an echo.
- **Run speech a little quieter rather than near feedback.** At 67 dBA the lectern microphones kept only about 2 dB of margin. One decibel less gives a stable system and costs almost no clarity (about 0.003 STI).

---

## 3. Using the simulator

Open **Simulator** (header). The panel has six tabs:

**Lights · Fans · Sound · Décor.** Every object is listed by circuit, each with its own switch. Circuit switches and dimmers act on a whole group. Click a row to edit it:

- **Position:** X along the nave, Z across, height; the drawing axis is shown.
- **Aim:** direction and tilt for projectors, spotlights, speakers and wall fans.
- **Lights:** lumens (with watts), dimmer, colour temperature, beam angle, shadows.
- **Fans:** speed (with airflow, rpm, watts and noise at that speed), oscillation.
- **Loudspeakers:** level trim, delay, steerable beam opening, and amplifier load with an overdrive warning.
- **Buttons:** *Show* (flies the camera to it), *Duplicate*, *Mirror B ↔ H*, *Repeat on bays* (copies onto axes 3–9), *Hide* (keep it as an alternative) and *Delete*.

To **add** something, press *Add*, pick a product from the catalogue, then click a beam, ceiling, wall, column or floor in the 3D view. Hanging items snap to the tie beams and get a rod up to the structure above. Shift-click places several. To **move** something, click it once to select it, then drag; it slides along its beam, wall or floor. Shift-drag changes the height. **Ctrl+Z / Ctrl+Shift+Z** undo and redo, **Delete** removes, **Ctrl+D** duplicates and **Esc** cancels.

The **scenes** (top of the panel) follow the plan's operating scenes: *Full service · evening*, *Weekday Mass*, *Prayer & adoration*, *Christmas & festivals*, *Cleaning*, *Night security* and *All off*. *Save scene…* stores your own.

**Analysis.** Colour the plan with *Light*, *Speech level*, *Clarity (STI)*, *Air speed* or *Noise*, then use *Plan view (roof off)* to see it from above. Hover the plan for values. In Walk mode, live chips at the bottom show the values where you stand: light on a book at the seats, or light on the floor in aisles and verandas, where the brief's circulation target applies. The tab also shows:

- results at the 380 sampled seats against the brief targets;
- reverberation time per octave with controls for congregation size, open doors, roof finish, entrance hall finish and outdoor noise;
- **design checks:**
  - light shining through fan blades (strobe)
  - fan and chandelier clearances
  - low chandeliers
  - items in aisles
  - microphone feedback margin
  - loudspeakers past their rating
  - fans blowing at microphones or candles
  - echo risk
  - dim seats
- an electricity estimate per circuit with monthly kWh and cost (edit hours, services and tariff);
- download of the layout (.json) and the fixture schedule (.csv), opening a saved layout, and saving a picture.

The layout is also saved automatically in the browser.

**Sound → Listen in the church.** Use headphones. Pick a test signal:

- Vietnamese or English speech
- an organ chorale
- the STIPA speech-test signal
- pink noise
- a hand clap (to hear the reverberation)
- a sine sweep
- **your own recording** (for example a homily recorded in the old church)
- **your live microphone**

Press Play and walk or sit. Each loudspeaker reaches you with its real distance delay (343 m/s) and DSP delay, its coverage pattern, distance loss and HRTF direction, followed by reverberation synthesised from this room's octave-band reverberation times. You can add the priest's own unamplified voice, the running fans and background noise. The panel shows the predicted level, STI and which loudspeaker you hear first. *Align delays* time-aligns every loudspeaker to the talker at the microphone plus 12 ms, so the voice still seems to come from the altar or ambo.

**Settings.** Walking lens, eye height, walking speed, eye adaptation (fixed for fair comparisons, or automatic like the eye), lamp glow, how many lights are drawn individually (*High / Balanced / Fast*; the analysis always uses every light; if walking stutters the simulator steps down to a lighter setting by itself), the earlier proposed truss bracing, structural timber tone, roof underside, entrance hall finish, maintenance factor, drag and snap options, and *Restore the recommended design*.

---

## 4. How the numbers are calculated, and their limits

The calculation methods, measurement planes, assumptions and validation boundaries are maintained in [Methods and limitations](methods-and-limitations.md). Use that document with the [calculation audit](../../review/stats-audit-2026-10-06/README.md) and [current sanctuary results](../sanctuary-model.md) when comparing layouts.

---

## 5. Next steps with professionals

1. Lighting designer: photometric layout with real products (IES files), glare and vertical illuminance on faces, emergency lighting design.
2. Acoustician: measure reverberation and background noise in the existing building; specify the roof lining treatment; predict and commission the loudspeaker system (STIPA at the agreed seat grid).
3. Structural engineer: tie beams and spreaders for the slow fans, chandelier chains from the ridge, loudspeaker and projector brackets.
4. Electrical engineer: circuits, protection, DALI control, metering, as in section 6 of the plan.
5. Full-scale trial of one bay: reading light, one slow fan, one column loudspeaker, with parishioners seated.

## Files

- `Thach_Bi_Viewer/simulator/`: `physics.js` (calculations), `catalog.js` (products and 3D models), `engine.js` (scene, fixtures, placement, scenes, storage), `design.js` (recommended design), `analysis.js` (maps, seat results, checks), `audio.js` (spatial audio), `ui.js` (panel), `samples.js` (embedded test speech), `simulator.css`.
- `scripts/verify_simulator.cjs`: headless checks of the as-drawn frame, every catalogue model, that every wall fixture sits on a surface and every pendant hangs from structure, the recommended design, scenes, undo and layout round trip. Run `node scripts/verify_simulator.cjs --report`.
- `review/simulator-2026-10-06/`: screenshots and the verification report.

> **Update:** the recommended loudspeakers are now a distributed wall system (see the table in section 2); the variant table above was calculated with the earlier column loudspeakers, so its absolute STI values differ slightly, but the comparisons between room finishes still hold.

## Sanctuary layout (October 2026 revision)

- The three-lobed frame of section sheet 5 stands on the axis-10 columns in
  lacquered, gilded timber, with no tie beam on that axis. The plaster frame
  on axis 11 remains as the back wall. See `docs/sanctuary-model.md`.
- Behind the frame a timber-lined chamber (lacquered walls on the D and E
  lines, gilded boarded vault) runs back to the reredos. Pilasters, friezes,
  grounds and the front frame carry generated gilded relief; the niches are
  blue with a soft glow; spires and leaf crestings crown the reredos and the
  shrines. The crucifix stands
  in a niche 1.0 m deep that opens through the back wall onto a base over the
  service room.
- All round columns on the D and E lines are lacquered. The nave columns have
  turned bases on panelled stone pedestals, carved capitals under the tie
  beams and dies with gilded lotus panels. The two that carry the sanctuary
  frame keep gilded bands and gilded capitals.
- The tie beams, side beams, rafters, purlins, ridge and braces take the same
  red lacquer, with gilded lines, bands and carved cartouches on the beams and
  gilded lines on the rafters and ridge. Lengthwise beams join the column
  heads on the D and E lines from axis 3 to the sanctuary frame; carved
  haunches stand under the beams. These lengthwise beams are a visual proxy
  (0.32 × 0.45 m since 8 Nov 2026, engineering hold): no fitting hangs from them and the
  analysis does not include them. The boarded roof lining stays ivory. *Settings → Structural timber
  tone* offers natural, light and dark timber as alternatives.
- At night the centre of the sanctuary is lit lower than before, so the blue
  recess and the red lacquer keep their colour (crucifix about 245 lux, blue
  wall 60–220, gilded reredos 175, altar 400).
- The ambo stands 2.0 m in front of the altar. The front row of nave benches
  is removed: 4 m is clear before the sanctuary steps.
- Our Lady (B) and Saint Joseph (H) stand in raised shrines in the frame's
  side arches, on the column line, above 2.2 m service doors. The bay behind
  each shrine is closed in lacquered timber above the shelf. The passage
  behind each shrine leads to the veranda door and, through the side arch on
  axis 11, straight into the service room.
- Benches stand in the two projecting wings between axes 9 and 10, facing the nave, five rows in two blocks:
  - choir on the right (H), with a keyboard at the front
  - ministers and servers on the left (B)
- The service room (sacristy) is one open room across the full width behind
  the back wall. It has no inner partitions or doors: the former statue
  alcoves and the two small side doors are removed. A flat ceiling spans the
  centre bay; the side bays are open to the roof, each with a window and a
  door to the outside in the rear gable. The centre bay holds:
  - the vestment wardrobe and vesting counter
  - the main electrical board, the lighting (L1–L7) and fan control cabinets,
    and the sound rack (amplifiers, DSP, wireless microphones)
- View settings → Reference checkpoints has two new views, "Altar & choir"
  and "Service room".
- All of this is a layout proposal. Room walls, doors, niche sizes and bench
  lengths need confirming against CAD.

## Window glass

View settings → Window glass starts in **Coloured** mode and can switch to clear.
The rectangular bodies remain transparent clear glass in both modes. The old
full-height saint panels and their duplicate interior glazing are removed.

- The curved upper sections of inner and outer windows, side doorways and all
  three front entrance doors show a gold sunburst around a symbol: dove,
  chalice, IHS, Chi-Rho, cross, Alpha–Omega, Sacred Heart, Marian M.
- The round façade windows are a rose with the dove at the centre.

The artwork is drawn by the viewer (glass-art.js), with individual lead joints,
mottled colour, rolled-surface bump maps, varying roughness and physical sky
reflections. It is a placeholder for commissioned windows.

The indoor potted palms are hidden with **2 blocks** seating and restored with
**4 blocks** if their individual visibility is enabled. Hidden palms do not
block walking. Outdoor courtyard trees retain their separate Show trees switch.

## Timber frame: two versions

View settings → Timber frame, or Simulator → Settings → Structure.

- **As drawn (PDF section 4).** Round shafts and a tie beam on the drawn levels (+8.59…+9.18 m; 0.40 × 0.59 m concept section since 8 Nov 2026, drawn proxy 0.30 m wide)
  across the nave at +8.59 m on every axis. This version also carries the
  concept ornament and members that are not on the drawing: carved capitals
  and haunches, cartouches, and the lengthwise column-line beams at
  +8.73…+9.18 m.
- **Reference image (05-interior-day).** The structure is:
  - square timber posts (0.56 m) on 1.1 m carved stone plinths, rising to the
    rafters
  - a collar beam at +10.9 m, a short upper collar at +11.75 m and a king strut
  - curved arch braces from each post into the collar
  - queen posts, and longitudinal plates with curved brackets along the post
    heads

  The nave is open up to the arch braces (+7.6 m at the posts, about +10.8 m
  in the centre).

Lights that hang from the drawn tie beam hang from the arch brace above them
in the reference version. Their position and the analysis are unchanged.

Structural note: dropping the low tie is not automatically stronger. The arch
braces and collar share load well and stiffen the joint at the post head.
Without a tie at wall-plate level, though, the rafters push outward on the
posts and walls. A structural engineer has to size the members and the
pegged or bolted joints, and decide how that thrust is resisted. Options are
a slim steel tie rod at plate level, steel flitch plates in the joints, or
moment-resisting post heads. Member sections in this version are visual.

## Fans, ventilation, speakers and tower lighting (October 2026 revision)

Fans and ventilation:
- **Ceiling fans (F1).** A pair in the back bay by the towers (2′–3) and two in
  each 9–10 wing over the benches, in addition to the side-aisle fans.
- **Wall fans (F2, optional, hidden).** Six small oscillating fans on the
  side-wall pilasters at axes 4, 6 and 8, above the sconces. Show them for
  very hot days. Tested at low speed, they lift seated air speed from 0.36 to
  0.38 m/s, but raise background noise to about 46 dBA. Seats reaching STI
  0.60 then fall from 77 % to 66 %.
- **Entrance circulators (F4, trial, off).** Two 90 cm wall circulators on
  the inside of the entrance wall, blowing down the nave. Each is centred on
  the solid pier between the main door and a side door, 6.0 m up, clear of
  the fanlights and above the rear-row spotlights, and aimed 8° inward so
  the two throws meet over the centre blocks. Test result:
  - at medium speed: average seated air 0.41 m/s (from 0.36), noise 50 dBA,
    STI ≥ 0.60 at only about 45 % of seats
  - at low speed: air 0.39 m/s, STI ≥ 0.60 at 66 % of seats

  Use them before and after Mass, not during speech.
- **Exhaust ventilation (V1–V3).** Three circuits by zone: V1 front gable,
  V2 wing gables, V3 service room; every quick mode sets them alike.
  The fans draw out the hot air under the roof;
  fresh air enters through the open doors and windows. At low speed they move
  about 26 000 m³/h, roughly 3.5 air changes per hour of the hall. Fan
  positions:
  - four in an even row high in the front gable, clear of the roof timbers
  - two in each wing gable
  - one in the service room

Speakers:
- **Rear fill (A5, off by default).** Two slim columns on the inside of the
  entrance wall, on the piers between the main door and the side doors, for
  crowded feasts. With them on, clarity in
  the nave drops by several points, because they add reverberant sound.
- **Outdoor (A3, festivals).** A second horn on each tower front, and two
  horns on each side's outer arcade piers (axes 5 and 8).

Exterior lighting (L6):
- **Fittings.** Each tower stage has one wide centred flood from the cornice
  below it: stage 2 from +8.39 m, stage 3 from +15.84 m, and the belfry and
  dome from +23.14 m. Each tower also has a warm belfry glow inside and a
  wash on its outer side face. The central gable is lit from the inner tower
  corners.
- **Light budget.** The viewer gives its limited light budget to the side
  you are looking from: the exterior floods when the camera is outside, the
  interior lights when inside. The analysis always counts every light.

## Stage lighting, controls and navigation (October 2026 revision)

- **Exterior downlights (L5).** All are fixed high on the building:
  - four wide floods on the tower cornices light the front stage for events
  - path lights on the outer arcade piers (axes 4, 6, 11), the wing gables
    and the rear wall light the walkways around the church
- **Christmas tree and Nativity grotto.** Both now stand on the front stage
  in front of the towers. They stay hidden until Christmas; the Christmas
  scene shows them.
- **Simulator → Controls.** The equipment in the service room, drawn like the
  real thing:
  - a scene keypad
  - distribution board DB-1, with one breaker per circuit showing its current
  - fan regulators (0–1–2–3)
  - a sound mixer with a fader, meter and mute key per zone

  Every control changes the model and the analysis, and Ctrl+Z undoes it.
- **Explore mode movement.** W A S D or the arrow keys move forward, back
  and sideways; Q and E go down and up; Shift moves faster. Dragging still
  orbits, and scrolling still zooms.
- **Looking around inside (Walk mode).** Dragging now moves the picture the
  same way as outside: the scene follows the pointer. Drag up and the scene
  moves up; drag right and it moves right. (Before, the eye turned towards
  the drag and the picture slid the other way.)
- **Day after evening.** Switching back from evening to day used to leave the
  church as dark as at night until the page was reloaded. The day light level
  now returns at once.

### Balanced side-wall fittings (2026-10-14)
Every side pilaster (axes 3–9) now carries the same ordered column of fittings, with clear gaps between them:
- Station of the Cross plaque: 2.2–2.9 m
- Slim speaker: 3.45 m. This is the highest position that still keeps 75 % of seats at STI ≥ 0.60.
- Brass sconce: 4.6 m. A sconce was added at axis 9, so the sconce row now matches the seven Stations on each side.
- Optional wall fan: 5.55 m at axes 4, 6 and 8, tilted 38° down. It now sits about 0.5 m clear of the candles instead of touching them.

## System review (2026-10-15) · work in progress
Changes so far (not yet re-verified with the full check scripts):
- **Accuracy:** the reverberation time (Eyring) and the reflected-sound term (Barron) now use the speed of sound at the set temperature instead of the 20 °C constants. Power totals no longer show "NaN" when festival strings are on, and fan watts use the same default speed as the airflow.
- **Wings (choir and ministers):** the 80 wing seats are now part of the analysis. Each wing gets reading lights (new circuit L8) on its end gable: high heads for the back rows, and heads below the fan blades for the front rows, so no light passes through the blades. Each wing also gets two small pendant speakers, one over each bench block behind the fans, just below blade level and aimed at the front rows. A louder speaker facing the nave would have cost the altar microphones their feedback margin.
- **Outdoor speakers:** delays are now aligned to the indoor system at the nearest doors and windows, so they don't arrive inside as a late echo.
- **Scenes:**
  - Weekday Mass lights the outer blocks at 60 % and runs the fans at speed 2.
  - Prayer gives about 50 lux for reading.
  - Cleaning no longer runs the trial entrance fans.
  - The "Dim seats" check now uses each scene's own light target.
- **Electrical:** each breaker shows a C-curve MCB rating, sized for its full load at ≤ 80 % (230 V, power factor 0.9). The checks warn when a circuit exceeds 16 A or the board exceeds the 63 A main switch.

Still to do:
- re-run `scripts/verify_simulator.cjs`
- tune the outdoor horn levels (Christmas feedback margin was ~2.4 dB)
- confirm the wing speech clarity and light levels

**Verified 2026-10-15 (full service):**
- **Nave:** 79 % of seats at STI ≥ 0.60 (was 76 %), worst seat 0.46.
- **Wings:** speech clarity averages 0.54, worst seat 0.45 (was 0.40 with no wing speakers). Every wing seat gets at least 200 lux (front-row heads 4000 lm, back-row heads 3800 lm).
- **Feedback margin:** at least 3 dB at both microphones.
- **Echo:** no echo seats.
- **Checks:** `verify_simulator.cjs` now checks the nave and the wings separately.
- **Entrance façade added to the sound and light model**, with its main door and two side doors as openings. Before this, the tower horns and the exterior floods reached the nave straight through the solid façade. The front-row seats now come out a little darker (the darkest at about 194 lux); that is the accurate figure.
- **Christmas & festivals now runs indoors only:** courtyard horns off, rear fill off, ceiling fans at speed 2. Result: no echo seats, at least 3.1 dB feedback margin, 58 % of seats at STI ≥ 0.60 (was 0 %).
- **New scene "Festival · courtyard overflow"** switches the courtyard horns on. Use it only when people are standing outside: the horns' sound returns through the open windows late enough to blur speech for those inside.

## Two control boards (2026-10-16)
- **DB-1 · Main board**, in the service room behind the altar, has the 63 A main switch. Its breakers are grouped by area:
  - Nave: L1, L2, LA, LD
  - Sanctuary & wings: L3, L8
  - Verandas & paths: L4, L5, E1
  - Fans, ventilation and the sound amplifier rack
- **DB-2 · Towers & entrance**, a small sub-board in the ground-floor room of the H-side tower (left on site; inside the main doors until 25 October 2026), with the event board **EB-1** beside it for event power and festival lights. It is fed by one cable from DB-1 and switches the tower and façade floods (L6), the festival exterior lights (L7) and the entrance circulators (F4). It has three buttons: *Towers off*, *Towers · evening* (L6) and *Towers · festival* (L6 + L7).
- **Cable saving:** short circuit runs from the front of the church replace long ones to the altar end. The Controls tab shows the estimated saving in metres.
- **Breakers:** each one shows its rating (C-curve, sized for the full load at ≤ 80 %), its current now and a plain-language name.
- **Board hierarchy:** DB-1 carries a **DB-2 feeder breaker** (C32) that cuts power to the whole of DB-2. While it is off:
  - DB-2's breakers and tower buttons are greyed out
  - the scene keypad cannot switch on any DB-2 circuit
  - switching the feeder back on restores DB-2's own switch positions

  DB-1 decides whether the sub-board has power at all; DB-2 controls the detail.

## Stand-alone control panel (2026-10-17)
- **Bottom-right corner:** separate from the Simulator card. It has:
  - **Merged bottom stats, always visible:** light (lux), speech clarity (STI), speech level (dBA), air (m/s), background noise (dBA) and equipment power (kW). Six cells share one row on wide desktops and two rows of three on narrower screens. A value turns orange when it misses its target.
  - **Control panel button:** opens a fixed-size panel with tabs *Scenes · DB-1 Main · DB-2 Towers · Fans · Sound*. Switches update in place, so nothing moves while you use them. The fader moves a whole zone and keeps each speaker's own offset.
- **The towers are fully on DB-2:**
  - L6 tower and façade floods
  - L7 festival lights
  - L9, a new circuit: the stage floods on the tower cornices and the tower door lanterns
- **Tower buttons:** *Towers off / evening / festival* switch L6, L9 and L7 together.
- **Simulator card:** the old Controls tab is gone, and the descriptive text over the 3D view is hidden for a clearer picture.
- **Navigation and controls layout (2026-10-06):**
  - There is one centered bottom stats display, 20 px above the bottom on desktop (12 px on phones and short screens). It shows **At your position** while walking and **Church average · seating** while exploring. Floor light and book light have explicit labels; power always covers the whole church. The old top-left strip is removed, so local readings and church averages no longer appear as conflicting numbers. Monthly cost is removed from the HUD. The service electricity calculator remains in Analysis with explicit hours, service count and tariff inputs; it applies the current load to every service and excludes preparation, cleaning and other use between services, so it does not represent the complete monthly bill.
  - Discover is a vertical menu just below the header on the left (100 px from the top on desktop, 82 px on phones). Click its header to hide or expand it; the small Discover button stays available, and the choice is remembered. Enter/Space also toggles it, and Escape closes it while focused in the menu. Go inside, Leave walk mode and Guided walk share this menu. The expanded contents scroll together on short screens, keeping every action accessible. The floating scene title and walking-height card are removed.
  - Floating cards share one translucent glass surface: 20 px backdrop blur, the same tint, border, radius and shadow, with text colors adapted to day/evening views. The position stats, level meters, Discover, location, Controls, Simulator, settings, details and dialogs follow this style; inset controls and status colors also share theme variables. Physical distribution-board faces keep their equipment appearance.
  - Two vertical level meters sit in the bottom-left corner, with green and red segments filling upward. On phones they sit just above the full-width stats. Discover reserves space above the meters. **Noise estimate** uses exactly the same background-noise reading as the Noise stat, including running fans; its range is 25–85 dBA, with red above 45 dBA. **Sound estimate** shows the predicted speech level in dBA when playback is stopped. These estimates stay still unless their values change.
  - The walking joystick is centered 12 px above the stats, with four visible direction arrows and a consistent 108 px touch area. It keeps the same center line when menus open. In portrait, opening Simulator docks the stats and meters above its bottom drawer; in short landscape, Simulator stays beside the scene and its header remains visible while scrolling. Meters shorten when needed to leave usable space for editing.
  - During playback, the sound meter becomes **Audio output**, displaying actual RMS level in dBFS and a peak marker, sampled after headphone volume and the output limiter. It follows the audio signal and volume, with red above −6 dBFS. Acoustic dBA estimates and digital dBFS output levels are labeled separately. There are no generated waves or timer-driven variations, and the meter does not start audio or access the microphone.
  - The control panel is 224 px wide and 440 px tall on desktop. All five tabs retain the same dimensions and scroll internally. Smaller viewports use a shorter fixed height.
  - Breakers show their circuit name and On/Off state; hover for the breaker rating and current. Fan groups have direct Off/Low/Medium/High buttons. Sound zones have horizontal level sliders and labeled mute buttons.
  - Tab controls support arrow keys, Home and End. Escape closes the dock while focused inside it. The detailed Simulator temporarily replaces the compact dock.
  - Your location stays against the right edge, including when Controls or Simulator opens. Controls occupy the same right column below the map; switching tabs retains the same size. On short screens the right column scrolls and opening Controls brings its header into view. Closing it returns the column to the map. Bottom stats and the centered joystick retain their own space.
  - The tower buttons read *Off / Evening / Festival*.

## Local electrical review layers · 8 October 2026

Open **Simulator → Wiring**. Choose **Lights**, **Sound & microphones**, **Fans & ventilation**, **Exit signs**, **Powered decoration**, or **Distribution only**, then **Systems only** to isolate the corresponding 3D equipment and routes. Choose a **Circuit** or click an equipment row for a single-item trace. Upstream boards and shared supplies remain visible. The flat plan and vertex table use the same coordinates. **Controls · circuit** opens the corresponding simulator controls; **Restore building** restores the normal model. Filters do not change switches, layouts or analysis. Full instructions and outstanding engineering holds are in [routing](../electrical-grid/routing.md#local-engineering-review-layers--8-october-2026).

### Connection review and framing · 9 October 2026

Click an equipment row in **Wiring** to see its supply and branch relationships at the top of the panel. Click a linked route for its details. **Fit review** frames the current routes; **Show route** frames the selected run. **Export this review** saves only the displayed equipment and related upstream route/source context in a separate JSON review file. Full-design exports remain separate. Signal lines, shared-trunk lengths and unresolved electrical specifications are labeled explicitly; see [routing](../electrical-grid/routing.md#connection-inspector-and-review-snapshots--9-october-2026).

## Printable review and staged 3D coordination

Choose **Simulator → Wiring → Start 3D walkthrough** for nine proposed installation-planning stages. Previous, Next review step, Reset stage view and End walkthrough change display only. Each stage states the unverified work that requires a responsible specialist. Generate the matching A3 review drawings with `python3 scripts/build_review_drawings.py`; see the [print workflow](../electrical-grid/print-drawings.md). This uses the default model, not saved browser edits, and is not construction authorization.


## Reviewing a preserved wing layout · 9 October 2026

Open the current local `Thach_Bi_Viewer/OPEN_CHURCH.html`, then **Simulator → Wiring**. Each wing shows its actual visible chandeliers, wall fans and roof fans, source review, mismatching IDs and whether it matches the held review. A migration marker is history only. Older operating modes and deliberate imports can preserve the previous equipment; no automatic reset is implied.

Use **Use reviewed lights and fans · B/H** only to adopt that side's held fixture types, positions, aim and circuits. Existing light ON/dim values, other equipment and custom scenes/settings remain. F5 uses the low/off comparison setting of the current built-in mode. The action first stores a full browser backup, and Undo/Redo restores the equipment change. Failed backup/persistence or a reserved-ID conflict leaves the layout unchanged. Current sides have no adoption action. Export your layout JSON for a durable copy outside browser storage. These controls edit the local simulator only; the proposal and physical controls remain ENGINEERING HOLD.

## Wing saints and latest source review

The current default has two small brass chandeliers, two above-window wall fans, one entrance-facing wall speaker and one Peter/Paul picture pair perwing. **Simulator→Wiring** compares the actual saved layout separately for lights/fans, sound and saints. Adopt only the desired scope with **Use reviewed lights and fans**, **Use reviewed speaker** or **Use reviewed saints ·B/H**. These local actions write full backups, preserve unrelated records and support Undo/Redo. Deleted/moved/retuned saved items are not silently reset; a first-issue artwork marker prevents later deletions being recreated. The source remains an engineering hold: some seats are too dark, speech/feedback/air/noise and physical concealment/product/fixings remain unresolved. See [the coordinated review](../engineering/wing-review.md). Peter/Paul textures are local native generated concepts; modeled frame dimensions/height are review proxies.

## Cinematic tour · 9 October 2026, revised 13 December 2026

**Discover → ▶ Cinematic tour** plays a film of 8 min 28 s. It replaces the earlier guided walk, which only moved in a straight line from the courtyard to the sanctuary.

**Camera and music revision, 13 December 2026.** The [desktop review](../../review/tour-2026-12-13/README.md) follows 25 scenes. The first 68 seconds still show the whole approach. The next 48 seconds descend past the belfry on side B, follow Our Lady down to the three windows, climb the steps and pass across the stone entrance arches. After dark, the camera rises past the lit belfry and ends with both crosses above the courtyard.

Nine musical downbeats now coincide with specific views. For example, at 3 min 28 s the camera passes X 5.475 m at the inner face of the door wall as the solo organ begins the melody of *Ave Maria*. At 5 min 24 s the highest note coincides with the crucifix. Five new flute responses accompany the exterior views. The 41 bars of *Ave Maria* and the swinging bell cadence are unchanged. The figures below describing earlier reviews refer to their own revisions.

**Rebuilt 3 November 2026** at the owner's request: the five-minute film "flys too fast"; they asked to walk around the church and look closely at each part (tower, facade, veranda, nave, sanctuary), then go round the church after dark, "not only using flycam but also like a walking person". The film now moves at two paces:

- **Walking** (marked `walk` in the shot list, 9 of 25 scenes): the eye is 1.60 m above the modelled floor (courtyard −2.080, forecourt −0.480, veranda −0.320, nave 0, side sanctuary +0.160, platform +0.800 m, from `church.data.levels`), at 0.26–0.91 m/s on average per scene and below 1.4 m/s, with a 0.72 m step: the eye rises up to 25 mm in mid-stride and sways 15 mm to each side over a pair of steps, both fading out as the walker stops. The walker glances at windows, columns and pews while keeping an even pace.
- **Camera crane and flight** give a view of the roof, towers and church grounds. The opening descends along side B and rounds the towers into the forecourt. The evening flight circles the lit church.

| Part | Scenes | Pace | Light and roof |
| --- | --- | --- | --- |
| I · Around the church (48 bars) | Descending approach along side B, twin towers, belfry detail, Our Lady, steps, entrance arches, veranda, red roof, altar end and bay 9–10 on side H | Flight, crane and walks | Day, roof on |
| II · Inside (41 bars) | Walking in through the central door and up the nave; standing to look up, then rising into the carved beams; walking the side aisle; the two wings; walking up to the sanctuary; close at the altar, crucifix and side shrines; looking back | Mostly walked | Day, roof on |
| III · Evening (38 bars) | Walking up to the lit front from the courtyard; up the lit tower on side B; walking the side-H veranda; a wide orbit round the lit church; walking up the nave; the closing crane back from the front | Walks and flights | Evening, roof on |

The roof stays on throughout; the earlier plan view with the roof lifted away is no longer in the film (use **View settings → Roof** or the *Open roof overview* preset).

**Opening flight, 22 November 2026.** The owner found that the first minute stayed too close to the tower and asked for a drone-style flight from far to near, top to bottom and around the church; after a first version they found its first 30 s too slow and asked to fly from the head of the church out to the front and then near the towers. The first 68 s (scenes 1–3, same bars, captions, music and bells) are now one continuous aerial take: 0:00 about 105 m above and behind the altar end, under the title, flying forward over the red roof; 0:16 past the towers on side B; 0:30 out over the forecourt, swinging round onto the central axis about 85 m in front of the façade; 0:44 a slowing glide in, ending 26 m in front of the façade at 16 m height, looking up at both belfries, domes and crosses, which dissolves into the façade detail at 1:08. The fly-over travels at about 6 m/s (6.4 m/s at most) while it is more than 30 m up and wide of the towers, where what is seen is the slow sweep of the view; below that the 4.5 m/s limit of the rest of the film applies. During those first 68 seconds the camera never comes within 20 m of a tower's axis, descends throughout, and keeps both crosses clear of the player's letterbox bars (`verify_cinematic.cjs`). Scenes 2 and 3 are marked `flow`: their curve carries on from the scene before, so the flight keeps its speed and direction through the cuts. High up, the film moves the camera's near plane out to a quarter of its clearance from the site (at most 1.5 m) so the ground layers do not flicker from 100 m; the viewer's own near plane returns when the film ends.

**Studio pass, 21 November 2026.** The owner asked to review the film "from the music to every scene" and make it like a professional studio documentary. Same length, scene order, captions and cards as on 3 November; what changed:

- **Editing.** Inside a chapter, scenes now melt into each other in a 1.6 s cross-dissolve (the last picture of the scene before is held and faded out over the new one) instead of blinking through black between almost every scene. The three chapters still open through black, and only there do the light or roof change. Chapters II and III open on a chapter card (number and name, one language at a time), and the first caption follows it.
- **Captions** come in two beats: the heading first, its note 1.1 s later. A soft lens vignette darkens the corners of the film (not the technical tours, whose maps need the whole picture). The recorded video draws all of these.
- **Camera.** Opening: a low crane rising out of the courtyard trees on the axis of the front, under the bells, instead of a hazy high descent. Belfry: the orbit looks slightly up at the dome so that the edge of the modelled ground no longer shows on the horizon. Both veranda walks moved from Z ±8.9 to ±9.55 m: the open window shutters and side-door leaves reach Z ±8.54 m and used to fill half the picture. The side-aisle walk ends looking ahead to the wing, not into the open side door. The rise into the beams keeps to the clear centreline (fans hang at least 2 m off it) and tilts more slowly (fastest turn 18.8 °/s, was 26.5). The closing crane rises from the door up the lit front to the crosses against the night sky, instead of pulling back over the bare ground plane.
- **Music.** The homeland melody grows with the film instead of repeating one texture: an open fifth under the bells; the flute alone over a drone, long notes sliding up into pitch as a folk singer's voice does; the strings joining; the melody in the tenor under flowing flutes; fuller organ with the melody doubled below at the roof; the flute again round the altar end. The evening opens with the flute over the drone, as in the morning. The organ now speaks with a small breath of wind on each flue note, stands on two chests (neighbouring notes left and right), drifts a hair in tuning from note to note, and its echo has early reflections and a short pre-delay. Ave Maria and its transcription are unchanged.
- **Sounds of the place** (new, **◌ Ambience** button or **N**): a swinging bell rings from the first picture up the tower and round the belfry, then hands over to the organ (see the bell revisions below; the latest governs); birds and a breeze outside by day, rare and muffled inside; footsteps at the walker's own pace, one every 0.72 m step, on stone outside and on tiles on the veranda and inside, where the room answers them; a quiet room tone inside; crickets after dark, faint through the doors once inside. All synthesised in the browser from a fixed seed, so every playing is the same. Presentation sound only: not a prediction of the church's acoustics or noise.
- **Opening, revised the same day after the owner's first viewing** ("the entry must remove the text faster and add the bell's sound to it too"): the title *Nhà thờ Thạch Bi* now clears at 5.6 s instead of 9.5 s, leaving the rising picture to the bells. The bells call louder and longer: the tenor alone on the first picture, then tenor and treble in turn with the slightly uneven strokes of swinging bells, a slow beat in the hum, dying away as the camera reaches the tower (last stroke before 15 s). They ring whenever the organ **or** the ambience is switched on, because they open the music as well as the scene. The flute passages that follow the bells are a little louder (levels 0.46 and 0.62, were 0.40 and 0.54) so that the organ takes over without a sudden drop. Measured at the opening: −14.6 dBFS RMS, peak −5.3 dBFS; with the ambience off the bells still read −23.8 dBFS RMS.
- **Bells, revised again the same day** (owner: "keep the bell sound when showing the tower", make it "more higher like the Vietnamese tranditional bell sounds", then, of a high G5/C6 trial, "feel like toys, not strong enough"): the bells now ring through the opening, the rise up the tower and the orbit round the belfry, and are silent before the tower front (68 s); this replaces the 9 October rule of bells over the opening only. They are two cast-bronze bells struck at G4 and C5, an octave above the first version's deep tower bell (whose hum sat at about 100 Hz) and an octave below the rejected trial: a long, wavering ring (hum up to 12 s, with hum, strike note and tierce each a close pair that beats slowly), a strong nominal an octave up, quick bright upper partials and a clapper click for the clang. Heavy strokes every 1.3 s in turn, in phrases of eight with a breath between; quieter under the tower's caption, fullest beside the belfry; the last strokes are damped so nothing rings into the next scene. An original synthesised sound in the spirit of a Vietnamese village bronze bell, not a recording or a model of a particular bell. Measured by meter only (digital level): bells −19 to −22 dBFS RMS at the opening, −23 under the tower, −16 beside the belfry; whole mix there −13 to −16 dBFS RMS and −12 at the belfry, highest peak −2.5 dBFS (held by the limiter), no clipping.
- **Bell ringing, revised again the same day** (owner, of the bullet above: "the rythm is not good yet … feel like a clock not a natural melody of the church"; then, of trials with four freely swinging bells, a short bell tune and a ringing pattern in time with the music: "feel like a mess now", "not like a music melody like that. Must be like Ding Dong Ding Dong.... and must have độ vang, ngân"; the owner also described ringing for Mass as pulled "đều, liên hồi và rộn ràng", even, continuous and lively, and supplied a phone video of a swinging tower bell as the model). Measured from that recording (14.8 s, analysed here; the clip is the owner's reference and is not stored in the repository): one bell, strike note about 436 Hz with the hum an octave below, a minor-third tierce (×1.18), the nominal (×2.0) and upper partials at ×2.59, ×3.03, ×4.21 and ×5.52; a stroke every 1.17 s, 1.14 s after the bright side and 1.21 s after the dull side; the clapper alternating between a bright side ("ding") and a duller side ("dong"), on which the nominal is 10 to 15 dB weaker; hum ringing about 10 s, strike note and tierce about 7 s, upper partials 1.5 to 3.7 s. The film now has one bronze bell struck at A4 (440 Hz, a note of the music's scale) with those partial ratios and decay times (hum 12 s, strike note and tierce about 8 s, a little longer than recorded for the owner's "vang, ngân"), swung evenly and without a break from the first picture to 6 s into the belfry orbit, bright and dull side in turn at the recorded pace (±0.025 s and a little variation in force, fixed seed); quieter under the tower's caption, fuller beside the belfry. Then the ringer lets go: five strokes softening a little, the bright side alone twice more a full swing apart, and the bell rings on, damped so that it is gone before the tower front. 50 strokes. Measured by meter only (digital level, not acoustic): bell −18.5 dBFS RMS at the opening, −22.6 under the tower, −19.6 beside the belfry, −20.5 as the ringer lets go, −39 over the last ring and −43 at the front; whole mix −13 to −16 dBFS RMS, highest peak −1.2 dBFS (held by the limiter), no clipping. A presentation sound modelled on the owner's reference recording, not a model of this church's bells, which are not yet chosen; the owner has not yet listened to this version.
- **Mix,** measured with `CHURCH_CINEMA.musicOutput()` in the Browser pane (digital level, not an acoustic level): −18 to −28 dBFS RMS over three-second windows across the film, highest peak −4.4 dBFS at the opening bells, no clipping; footsteps peak about 10 dB under the music; the output is about 4 dB louder than before (it sat near −26 dBFS).

**Review after the open-veranda and tree changes, 21 November 2026.** The owner asked for the windows and doors to stand fully open along the veranda, for more realistic trees, and for the film to be reviewed. Same length, scene order, music and cards; every day and evening scene was checked frame by frame in headless desktop Chrome. What changed:

- **Veranda walk.** With the shutters now folded back ([design record](../design-excellence.md#open-doors-and-windows-21-november-2026)), the walk glances in through the first window and ends turned toward a window of bay 7–8, looking into the nave, instead of on a side-door leaf. The side doors still stand at 83° and are passed on the way. The note says the windows open onto the nave.
- **Side aisle.** The note says the shutters fold back beside each window (it said "timber shutters below").
- **Roof.** The taller trees (6.4–7.6 m) stood in the first camera position; the shot now starts as a crane just over the treetops. The end of *Widening like a cross* is lifted 2 m for the same reason.
- **Belfry.** The orbit looks 1–1.5 m lower with a slightly wider lens, so the louvred belfry stage named in the caption sits above the caption box with the dome over it.
- **Altar.** The two middle keys look higher, so the crucifix is no longer cut at the top of the frame.

Checks on 21 November 2026. `node scripts/verify_cinematic.cjs` passed; `CHURCH_CINEMA.audit({ step: 0.5 })` in the viewer with the doors open gives at least 0.59 m from the camera to any part on every walk (the porch pier on the evening veranda, as before) and no tree within 1.5 m of any camera. Not yet seen by the owner.

Controls: **Space** or a click pauses and continues, **←** and **→** change scene, **M** switches the organ music, **N** the sounds of the place, **F** fills the screen, **Esc** or **✕ Stop** ends the film. The buttons at the bottom appear when the pointer moves.

- Captions are in English and Vietnamese. The figures they quote (tower stages, cross apex, ridge, axis 1–12 length, sanctuary platform, central door) are the values in the model data. Since the second revision of 9 October 2026 they also describe what is shown: the red clay tiles (*ngói đỏ*) of the roof, the verandas and the no-air-conditioning brief, the carved and gilded beams, and the red-lacquer-and-gold sanctuary in the spirit of *sơn son thếp vàng*. Finishes are named as proposals, following `docs/church-view-renderings.md` and `docs/sanctuary-model.md`.
- The opening and closing cards carry a dedication chosen for the owner's request of 9 October 2026 ("An invitation to come home", "With love for our parish and our hometown", "Until we meet again at home", each with its Vietnamese). The closing card still states that the model is not a construction-approved design. The owner accepted the captions and card wording on 9 October 2026. The wording is in the `card` entries of `Thach_Bi_Viewer/cinematic-tour.js`.
- The film shows the layout that is open in the viewer, including any equipment you have moved or hidden. It changes nothing in the design and saves nothing.
- While it plays, the film sets day or evening light, shows or hides the roof, opens the doors and changes the lens angle. Doors and lens are put back when it ends. A film that runs to its end also restores the light and roof you had and returns to the overview. If you stop it part-way, the view stays where it is so that you can continue in Explore; a message names any evening light or hidden roof that is still on (change them in View settings).
- **The organ music is generated in the browser** on synthesised pipe tones with artificial reverberation, in three parts:
  - *Homeland* (outside, 48 bars): an original melody on the five notes C D E G A, growing from the flute over a drone to fuller organ and back (see the studio pass above). It quotes no existing song.
  - *Ave Maria* (41 bars, complete, the whole of the inside by day): Charles Gounod's melody of 1853 over J. S. Bach's Prelude in C, BWV 846. Both are in the public domain. The notes were transcribed from Mutopia Project edition no. 2167 (after Heugel, 1856) and checked against that edition's MIDI file. The prelude begins as the walker comes through the church door; the hush at bar 29 falls on the walk up to the altar; the "tutta forza" of bar 33 is the close view of the altar and crucifix.
  - *Homeland* again, quietly, for the evening walks (28 bars), then on full organ for the closing view (10 bars), ending quietly under the closing card.

  It is presentation music. It does not pass through the modelled loudspeakers or the room model, and it is not a prediction of how an organ or the sound system will sound in the church. For the room-based listening preview use **Simulator → Sound → Listen in the church**.
- Evening scenes show the proposed lighting as the viewer draws it. Screen brightness is not a lux measurement.
- Some browsers hold sound back until the page is clicked. The film then shows "Click once to switch the sound on".
- The route is fixed: the centre aisle and side-B aisle at eye height, the veranda walks (Z ±9.55 m since 21 November 2026), 1.5–2 m beside the centreline at 4–7.1 m under the roof, and the sanctuary platform to X 41.6 m. After placing equipment in those zones, run `CHURCH_CINEMA.audit()` in the browser console: it reports the nearest surface to the camera in each scene. On 3 November 2026 (recommended design, 127.0.0.1 scratch origin, 0.5 s steps, 1 m reach) the nearest surfaces were a tree's leaves at 0.32 m at the start of the roof flight, an open side-door leaf at 0.41–0.50 m on both veranda walks (a walker passing an open door), the Paschal candle at 0.54 m beside the altar and column 6/D at 0.73 m in the side aisle; every other scene had more than 1 m. After the studio pass of 21 November 2026 (this checkout's recommended design, 127.0.0.1 scratch origin, same settings) the nearest were the tree's leaves at 0.32 m (unchanged), the outer porch arcade at 0.59–0.60 m on the two veranda walks (the open leaves no longer come closer) and column 6/D at 0.72 m in the side aisle; every other scene had more than 1 m. `node scripts/verify_cinematic.cjs` checks the shot list, camera path, walking eye height and pace, scene changes, dissolves and chapter cards, the score and the sounds of the place without a browser. Record: `review/cinematic-tour-2026-10-09/` (the five-minute version).

### Short film removed · 11 October 2026

The separate 2 min 15 s film for sharing (added 9 October 2026: bells and organ, the wiring-only view and a request for engineering advice) was removed from the viewer at the owner's request on 11 October 2026. Its button, shot list, bell and toccata score and its checks are gone; the five-minute tour above is unchanged (same shot list, camera path and score, compared before and after the removal). The code remains in Git history up to commit `e3189c4`. Video files already exported to the ignored `exports/sharing/` folder are not affected.

### Technical tours · 11 October 2026

Owner's requests: on 11 October 2026, separate tours that introduce the lights, the fans and the sound system with the simulator, each with a plain explanation, and then the electrical grid (wiring) as well; on 13 October 2026, "more direct and specific detail than just moving around … how the lights system works rather than the position of objects (simulator turning on and off things, then the calculation showing the changing stats)". **Discover → ▶ Technical tours** has four buttons. A tour is no longer a fly-through of equipment: each scene demonstrates one thing the system does. The tour switches circuits on and off, dims them, changes the mixer level or cuts the feeder to DB-2 **in the simulator**, the simulator calculates its figures again after every switch, and a **live panel** at the upper right lists the circuits with their state, power and current and shows the figures that change, with the change from the step before. The caption explains each step in English and Vietnamese. The tours use the same player and keys as the cinematic tour and last 2 min 40 s (Lights, Fans, Sound; 40 bars of four seconds) and 2 min 56 s (Wiring; 44 bars).

| Button | Demonstrations (what is switched, and what the panel shows; figures for the recommended design on 13 October 2026) |
| --- | --- |
| **Lights** | **How the lights are organised** (13 circuits, 236 fittings, two boards). **Switch the circuits on, one at a time** over the light map: everything off 0 lux → L1 central pews 125 lux (39 % of seats at 200 lux) → L2 outer pews 237 lux → L8 wings 276 lux, the lowest seat rising from 21 to 84 lux → LA, LD and L3 307 lux for 0.95 kW more, nearly all of it not on the pews. **Dimming**: L1, L2, L8 at 50 % give 174 lux but save only about 0.7 kW of 5.59 kW; at 25 %, 105 lux. **Quick scenes**: Full service, Weekday Mass, Prayer & adoration, Night security with lux against each scene's own aim, kW and kWh for a service. **Two boards, one feeder**: DB-2 off, the towers, entrance and statues go dark in the 3D view, DB-2 draws 0 kW and the nave stays at 312 lux. |
| **Fans** | **Fans in groups**, each circuit with its own speed. **Ceiling fans, speed against comfort** over the air map: Low 0.20 m/s (7 % of seats in 0.3 to 0.8 m/s), Normal 0.30 m/s (72 %), High 0.42 m/s (76 %) while the noise at the seats rises 40.6 → 42.1 → 46.2 dBA and the power 0.25 → 0.48 → 0.84 kW. **The wings and the wall fans**: wings 0.10 m/s with ceiling fans only, 0.27 m/s with the F5 wall fans (+5.5 dBA), and the F2 nave wall fans add more air at 53.6 dBA, which is why no built-in scene uses them. **Exhaust fans**: 3.5 air changes an hour on Low, 5.2 on Normal. **Scenes**: Full service, Christmas & festivals, Cleaning, Prayer & adoration. |
| **Sound** | **From the voice to every seat**: microphones, rack AV-1, zones A1 to A5. **Loudspeaker zones, one at a time** over the speech-level map: A1 alone 68.5 dBA and STI 0.61; with the microphones on, a 1.0 dB margin before feedback against an aim of 3 dB; A2 changes almost nothing inside; the courtyard horns and rear fill drop STI to 0.57, flag 286 seats for echo and take the margin to −0.7 dB. **Mixer level against feedback**: 6 dB down gives 62.8 dBA and a 6.9 dB margin, 6 dB up gives 74.8 dBA and −5.1 dB (the microphones would howl) with the clarity unchanged. **Fan noise against speech** on the clarity map: fans off 40.0 dBA and STI 0.61; at their scene settings 45.2 and 0.60; on High 52.7 and 0.57 (42 % of seats at 0.60); with the nave wall fans 58.6 and 0.50 (none). |
| **Wiring** | **The main board and the controls** and **the wiring on its own** (370 routes, about 5.0 km as drawn). **What each scene draws** in the wiring-only view, with lighting, fan and sound power per system: Night security 0.76 kW and 3.7 A, Weekday Mass 3.74 kW and 18.1 A, Full service 5.59 kW and 27.0 A with 1.25 kW on DB-2, Christmas & festivals 6.75 kW and 32.6 A (current at 230 V, power factor 0.9 assumed). **Lighting circuits** and **fan circuits** with current against the breaker the model allows (a planning allowance, not a protection design): fan circuits 0.93 kW and 4.5 A on Low, 1.65 kW and 8.0 A on Normal. **Sound lines** (audio, not mains). **The feeder to DB-2**: only the DB-2 routes drawn; the feeder off, every circuit behind it shows “No power” and the load on DB-2 goes from 1.25 kW (6.0 A) to zero. It closes on loads and what needs an electrical engineer. |

What a tour shows, and where it comes from:

- **Switching is a rehearsal in memory.** The tour does not touch your design. It asks the simulator for a *rehearsal* (`CHURCH_SIMULATOR.rehearsal` in `simulator/engine.js`): `begin()` keeps every switch (on, dim, fan speed, level), the scene name, the DB-2 feeder and the borrowed settings; `scene()`, `circuits()`, `feeder()` and `setting()` change them; `reset()` and `end()` put everything back exactly. While a rehearsal lasts the simulator saves nothing and records no history step (`scheduleSave`, `saveNow` and `commit` return at once), so the stored layout is untouched even if the page is closed in the middle of a tour. The tour starts the rehearsal when it starts and ends it however it ends (to the end, Stop, Esc). The switches are those of the simulator's own scenes and **Controls**: a circuit behind the DB-2 feeder cannot be switched on while the feeder is off, as in the Controls dock. Rehearsal is also the only way the film module changes a switch; `verify_cinematic.cjs` lists every simulator call the module makes.
- **Figures are calculated again after every switch.** Each step switches, then runs the simulator's own analysis to the end (`CHURCH_SIMULATOR.analysis.run(undefined, { now: true })`, the same code as the Analysis tab, in one go instead of in time slices) and reads the seat statistics and the power summary. The panel moves from the old value to the new one over about a second and shows the change (+39, −0.07) beside it. A figure turns green when it meets the project aim the simulator itself uses (200 lux, 0.3 to 0.8 m/s, 68 to 76 dBA, STI 0.60, 4 to 6 air changes, 3 dB of margin, noise 40 dBA), amber when it does not; the aim is written under it. A figure the simulator cannot give for that state (speech level with no loudspeaker on, the margin before feedback with no microphone on) shows a dash. The margin before feedback is read only from microphones that are on while a loudspeaker is on, because the simulator updates it only then. The lux aim of a scene is that scene's own (for example 50 lux for Prayer & adoration), as `sceneLuxTarget()` gives it.
- **Pace.** A step stays at least 7 s on screen, its explanation has at most 32 words (a figure counts as one) and `verify_cinematic.cjs` rejects a step that asks for more than 4.8 words a second. Space pauses, the arrows change scene, and the panel is also drawn into **● Save as video** and the frame export. A scene played after a skip or a step back rebuilds its steps from the beginning of the scene, so the picture always matches the time shown.
- **The layout and scene that are open** are what the scenes that do not switch anything show (the opening card, and the closing scenes): the opening card names the scene. With everything switched off the maps are empty and the figures are zero: that is what the simulator calculates for that state; the captions of scenes that do not switch use plain wording in that case.
- **Rings** mark the placed fittings of the circuit a scene is about (for example the fourteen F1 ceiling fans). A ring is drawn when the fitting is in front of the camera, inside the picture and not behind a wall or column of the simulator's own geometry. A small key at the lower right names the circuit in both languages.
- **The simulator's map.** In the scenes from above, the roof is hidden and the tour switches on one of the simulator's analysis maps, the same one as **Simulator → Analysis** shows, so the map changes colour as circuits are switched. The colours, steps and aims are read from `simulator/analysis.js`. The plan is held in the left two thirds of the picture so that the panel does not cover it.
- **The simulator's wiring view.** In the Wiring tour the building is hidden and only the boards, the cable routes and the connected fittings remain, first all together, then by system and, for the feeder, only the routes of DB-2 (filters `systems` and `board`). The key names each colour (feeder, light, fan, audio, microphone, socket) and says that the lines are drawn thick to be seen and are not cable sizes. The tour says that route length is drawn route, not installed cable; that loudspeaker and microphone lines carry audio from the rack AV-1 and are not mains circuits; that the socket outlets are an allowance kept apart from the fixed load; that currents assume 230 V and a power factor of 0.9; and it closes on “A routing study, not a wiring design” with the list of what the electrical engineer still has to design. See [the routing study](../electrical-grid/routing.md) and the [safety and efficiency review](../electrical-grid/safety-efficiency-review.md) for what these do and do not establish.
- **Figures in the captions** of a step are those of that step; the other captions read the open model and the simulator's latest analysis as the scene starts (numbers of fittings by circuit and the like, `modelFigures()` in `Thach_Bi_Viewer/cinematic-tour.js`). If the simulator has no value for a figure the caption uses a plain wording without numbers. Figures are rounded for reading.
- **Status.** Every figure is a simulator estimate of a design proposal ([methods and limitations](methods-and-limitations.md)); none is a measurement or an approval. Each tour says so on its opening card (together with “switching is a rehearsal in memory”) and closes on “Estimates, not measurements · Số liệu là ước tính của mô phỏng, chưa phải số đo thực tế”, the design status and a list of what is still open for that discipline. The demonstrations name the aims the design does not meet (the lowest wing seats, still air in the wings, air changes on Low, the margin before feedback under 3 dB, clarity with the fans on High); they repeat the simulator's own checks and change none of them. The breaker sizes in the Wiring tour are the simulator's planning allowance (the smallest standard size that carries the rated load at 80 % or less) and the tour says they are not a protection design.
- **Display state.** A tour also changes day or evening, the roof, the doors, the lens, the analysis map on show and, in the Wiring tour, the wiring layer, its filters and the wiring-only view. It puts back the map and the whole wiring view you had when it ends or is stopped. The map on show is stored with the layout like any other click on an analysis map. In public visit mode the rehearsal and the map use the visit's own storage only and the engineering layout is neither read nor written.
- **Music.** The homeland melody of the cinematic tour, very quietly on strings and one flute. It is generated by the viewer and does not pass through the modelled loudspeakers; the sound tour's closing card says so. For the room-based listening preview use **Simulator → Sound → Listen in the church**.
- **Camera.** The routes are those of the cinematic tour or stay in the same clear zones (centre aisle, 1.5–2 m beside the centreline under the roof, the veranda sides, and above the building). `CHURCH_CINEMA.audit({ film: 'lighting' })` (or `'air'`, `'sound'`, `'grid'`) reports the nearest surface in each scene; on 13 October 2026 the nearest was 0.59 m (the vestment wardrobe in the service room, as before), and every other scene had at least 1.15 m.
- **Captions** are in English and Vietnamese; Vietnamese figures use the decimal comma and the minus sign is the true minus. The wording was written for this request and has not yet been reviewed by the owner or by the lighting, mechanical, sound and electrical designers.

Checks. `node scripts/verify_cinematic.cjs` checks the four tours without a browser: length, scene states, captions and plain wording in both languages, every figure a text quotes, the panel (rows, figures, steps spaced at least 7 s, reading pace), the aims against the simulator's targets, the wiring filters, enclosures and route kinds against `simulator/electrical.js`, the camera path, scene changes under black, the cards, the quiet score, and the exact list of simulator calls the module makes. `node scripts/verify_simulator.cjs` then plays every step of the four tours against the **real engine** (`CHURCH_CINEMA.rehearseAll(film)`): 17 + 15 + 14 + 12 steps with every figure read, the relations the captions state (each circuit adds light and power; dimming saves a smaller share of power than of light; High adds little comfort and much noise; each 6 dB of mixer level moves the margin 6 dB; the DB-2 feeder off leaves the nave lit; load by scene; current is power ÷ 230 V ÷ 0.9; a circuit stays below its breaker), and that the rehearsal leaves the items, settings, scene, history and the stored layout exactly as they were and writes nothing. Record: `review/technical-tours-2026-10-11/`.

### Saving a film as a video file

There are two ways:

1. **● Save as video** in the control bar of the cinematic tour or of a technical tour plays it from the start and records it in the browser: 1920 × 1080, captions, cards, map keys and rings drawn into the picture, with the music, as MP4 where the browser can (Chrome can). It records in real time, so the number of frames a second is whatever the computer manages. On the Mac this was built on it reached about 8 frames a second, which is jerky. Keep the window in front until the film ends.
2. **Frame by frame** with `scripts/film_export/` gives a smooth 30 frames a second on any computer. Follow `scripts/film_export/README.md`.

## Blue sky · 9 October 2026

At the owner's request the viewer now has a sky: blue overhead, paling to a light haze at the horizon by day, and a dark blue that deepens overhead in the evening. It replaces the flat pale background in every view of the project, not only in the films.

- It is a dome that travels with the camera (`Thach_Bi_Viewer/realism.js`, the `SKY` colours and "Sky dome · display only"). The horizon colour is also the fog colour, so the far ground meets the sky without a line.
- **Display only.** The dome gives no light and casts no shadow. Daylight, lamp outputs, the lux, sound and air calculations, the reflections on materials (which already used their own sky map), the GLB export and the registers are unchanged.
- Drawing views (elevations and roof plan) look along the horizon or straight down, so they keep a plain pale ground.
- **Wiring → Systems only** hides the dome with the rest of the building and shows the plain horizon colour.
- The sky does not represent a time of day, a season or the site's real surroundings.

## Public visit mode · 10 October 2026

Adding `?visit` to the address (`OPEN_CHURCH.html?visit`) opens the viewer as the website shows it. The Simulator button and panel are hidden and cannot be opened, so nothing can be added, moved or deleted. The viewer always shows the recommended design: it does not load the layout saved in this browser and does not change it. Explore, Walk, Discover, day and evening, the Controls dock, the films and the estimate read-outs work as usual, and a “Design in development · Not for construction” notice stays on screen.

The website copies the viewer files unchanged and opens them in this mode; see [the website viewer document](../web/viewer.md). Check a viewer change in this mode too before it is merged, because it reaches the public website.
