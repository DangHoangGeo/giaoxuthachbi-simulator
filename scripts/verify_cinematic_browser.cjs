/* Desktop Chrome. Exercise the real audio clock and camera after discontinuous
 * seeks, in fresh contexts. Mute the browser sink, measure before the sink. */
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: process.env.HEADED !== '1', args: ['--mute-audio'] });
  try {
    for (const visit of [true, false]) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      const entry = pathToFileURL(path.join(__dirname, '../Thach_Bi_Viewer/OPEN_CHURCH.html'));
      entry.search = visit ? '?visit&lang=en' : '?lang=vi';
      await page.goto(entry.href);
      await page.waitForFunction(() => window.church?.ready, null, { timeout: 180000 });
      assert.equal(await page.evaluate(() => CHURCH_SIMULATOR.visitOnly), visit);
      await page.evaluate(() => document.getElementById('tourButton').click());
      await page.waitForFunction(() => CHURCH_CINEMA.state().sound === 'running' && CHURCH_CINEMA.state().time > .2);
      const readings = await page.evaluate(async () => {
        const c = CHURCH_CINEMA, camera = church.orbitCamera, readings = [];
        c.setAmbience(false);
        // Force an immediate redraw during the scheduler's lead-in. A seek to
        // the start of a shot must not briefly go back across the cut.
        c.seek(68); c.frame(0);
        if (c.state().shot !== 'facade') throw Error('Previous shot flashed on seek');
        c.setPaused(true);
        c.skip(1);
        if (c.state().shot !== 'grace') throw Error('Next scene');
        c.skip(-1);
        if (c.state().shot !== 'facade') throw Error('Previous scene');
        c.setMusic(false);
        if (c.state().music) throw Error('Music switch');
        c.setMusic(true);
        const cues = c.shots.filter(s => s.sync);
        for (const shot of cues) {
          const t = shot.sync.time;
          c.seek(t);
          const expected = c.pose(t);
          if (Math.hypot(...camera.position.toArray().map((v,i) => v - expected.eye[i])) > .001 ||
              Math.abs(camera.fov - expected.lens) > .002) throw Error('Camera at ' + t);
        }
        c.setPaused(false);
        for (const shot of cues) {
          c.seek(shot.sync.time - .4);
          const until = performance.now() + 10000;
          while (c.state().time < shot.sync.time + .35) {
            if (performance.now() > until) throw Error('Stopped at ' + shot.id);
            await new Promise(requestAnimationFrame);
          }
          const { rmsDbfs, peakDbfs } = c.musicOutput();
          readings.push({ id: shot.id, rmsDbfs, peakDbfs });
        }
        church.stopTour();
        return readings;
      });
      assert.equal(readings.length, 9);
      for (const { id, rmsDbfs, peakDbfs } of readings) assert(rmsDbfs > -60 && peakDbfs < 0, id + ' organ level');
      assert.equal(await page.evaluate(() => CHURCH_CINEMA.state().running), false);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify({ visit, readings }));
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
