# Thạch Bi · Camera and music review · 13 December 2026

**CONCEPT · In development / Đang phát triển · Not for construction / Không dùng để thi công.**

Open [the desktop viewer](../../Thach_Bi_Viewer/OPEN_CHURCH.html) and choose **Discover → Cinematic tour**. The [guide](../../docs/simulator/guide.md) covers playback and the existing score sources. The film keeps the same 127 four-second bars and the long approach requested on 22 November. The camera comes closer only after the first 68 seconds. Two new scenes give the façade more time within the same 8 min 28 s.

| Film time | Where to look | Musical landmark |
| --- | --- | --- |
| 1:12 | [Side B rose and louvres](72.jpg) | First flute response begins on A4 |
| 1:24 | [Our Lady of Grace](84.jpg) | Higher answer from the other side |
| 1:52 | [Entrance orders](112.jpg) | Rising flute figure under the arch |
| 3:28 | [Nave from the door](208.jpg) | First E5 of the solo line in *Ave Maria* |
| 4:08 | [Carved beam](248.jpg) | B4 on the lift |
| 4:48 | Centre between the wings | A5 on the axis |
| 5:24 | [Crucifix](324.jpg) | E6, the high point of the melody |
| 6:28 | [Tower at night](388.jpg) | Quieter answer as the lit belfry comes into view |
| 8:08 | [Both crosses](488.jpg) | Flute returns as the camera draws back |

## How to check

- `node scripts/verify_cinematic.cjs` samples at 30 Hz. The quickest turn fell from 24.8°/s at `2a0a054` to 10.9°/s. Maximum flight speeds are 6.4 m/s high above the roofs and 3.9 m/s below. Nine walking scenes stay below 1.4 m/s. Each of the six continuous joins is checked for speed and direction. Technical tours retain their separate paths and scores.
- In `cinematic-tour.js`, each cue names an elapsed bar and camera key. The adjustment adds the difference between that key's travel fraction and the old timing fraction, eased from zero at each end. A slope bound guards against reversal. Picture, lens, footfalls, seeking and export use the same timing function. The sound clock drives live playback. The 60 ms scheduling lead is held on the requested frame after seeking.
- `HEADED=1 PLAYWRIGHT_MODULE="$PWD/web/node_modules/playwright" node scripts/verify_cinematic_browser.cjs` checks visit-only English and offline Vietnamese, scene navigation, seeking, pause, music, resume and stop. With ambience off, Chrome 158.0.8127.109 produced non-silent organ samples across all nine cues in both modes. The largest sampled peak was −6.8 dBFS. These are short digital samples, with no measurement of loudspeakers, acoustic response or device output delay.
- The linked frames come from the viewer's 1920 × 1080 still exporter in desktop Chrome. The English review uses four seating blocks and the Vietnamese review uses two. The captures mask eleven materials on publication hold H8, leaving plain lunettes. The viewer retains its source art. The local-only 48 s MP4 excerpt covers 1:08 to 1:56 with 1,152 frames at 24 fps. Its stereo audio comes from the viewer's synthesis graph rendered offline at 44.1 kHz with short edge fades. The clip is excluded from Git. No external recording was added.
- The new phrase uses the existing flute stop. The 41 bars of Bach–Gounod and the bell swing remain unchanged. No equipment, sound-system setting, route, opening, floor or engineering layout changed. Register and plan exports are unaffected. Earlier tour stills predate this edit. Live frame rate depends on the device.
- With the doors open, `CHURCH_CINEMA.audit({ step: 0.25 })` sampled 26 directions to 1.5 m. The closest sampled intersection in both layouts was 0.59 m at the evening veranda pier at 6 min 54 s. The side aisle minimum was 0.73 m with four blocks and 0.60 m with two. The four-block pass preceded the final 4 m pullback at 8 min 08 s. The two-block pass includes that revision, with no intersection within reach on the closing flight. This is a camera check only.
