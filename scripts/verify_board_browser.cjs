/* Real desktop viewer, disposable Chrome profile, no physical equipment. */
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: process.env.HEADED !== '1' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } }), errors = [];
  const shot = async name => {
    if (process.argv[2]) await page.locator('#ctlPanel').screenshot({ path: path.join(process.argv[2], name + '.png') });
  };
  const click = selector => page.locator(selector).click();
  const ready = () => page.waitForFunction(() => window.church?.ready, null, { timeout: 180000 });
  const entry = pathToFileURL(path.join(__dirname, '../Thach_Bi_Viewer/OPEN_CHURCH.html'));
  const feeder = '#ctlBody [data-act=feeder]', rear = '#ctlBody [data-rear=true]';
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', e => { if (e.type() === 'error') errors.push(e.text()); });
  try {
    await page.goto(entry.href + '?lang=en');
    await ready();
    await page.evaluate(() => church.setLighting('evening'));
    await click('#ctlToggle');
    await click('#ctlBody [data-scene="Evening Mass · balanced"]');
    await click('#ctl-tab-DB1');
    await shot('main');
    assert.equal(await page.locator(rear).inputValue(), '40');
    assert(await page.locator('#ctlBody [data-circuit=E1]').isDisabled());
    await page.locator(rear).scrollIntoViewIfNeeded();
    await shot('dimmers');
    await page.locator(rear).press('ArrowRight');
    assert(await page.evaluate(() => {
      const s = CHURCH_SIMULATOR;
      return !s.state.scene && s.item('L59').dim === .41 && s.item('L3').dim === 1;
    }));
    await click(feeder);
    await click('#ctl-tab-DB2');
    assert(await page.locator('#ctlBody [data-circuit=L6][data-act=trim]').isDisabled());
    await shot('isolated');
    await page.evaluate(() => CHURCH_SIMULATOR.saveNow());
    await page.reload();
    await ready();
    assert(await page.evaluate(() => CHURCH_SIMULATOR.powerSummary().boards.db2 === 0 &&
      CHURCH_SIMULATOR.state.settings.db2Feed === false));
    await click('#ctl-tab-DB1');
    await click(feeder);
    await click('#ctl-tab-DB2');
    await shot('tower');
    assert(await page.evaluate(() => CHURCH_SIMULATOR.powerSummary().boards.db2 > 0));
    // Simulate an existing personalised layout that predates the aim change.
    const before = await page.evaluate(() => {
      const key = 'thachbi.simulator.v1', s = CHURCH_SIMULATOR, d = CHURCH_SIM_DESIGN;
      const obj = s.exportLayout();
      delete obj.settings.readingAimRevision;
      obj.items = obj.items.filter(i => i.id !== 'L11');
      const prev = d.readingPlacement(s.GEO.axes, 3, -1, 'central', 1, d.BEAMS, false);
      const orig = s.item('L3').yaw;
      Object.assign(s.item('L3'), { yaw: prev.yaw, tilt: prev.tilt });
      s.item('L5').yaw = 13;
      localStorage.setItem(key, JSON.stringify(obj));
      return { orig, old: prev.yaw };
    });
    await page.reload();
    await ready();
    await page.evaluate(({ orig, old }) => {
      const key = 'thachbi.simulator.v1', s = CHURCH_SIMULATOR;
      const backup = JSON.parse(localStorage.getItem(key + '.before-reading-aim'));
      if (backup?.items.find(i => i.id === 'L3').yaw !== old || s.item('L3').yaw !== orig ||
          s.item('L5').yaw !== 13 || s.item('L11') || s.item('L59').dim !== .41) throw Error('Saved aim migration');
    }, before);
    // Snapshot at document start, after any final save by the departing editor.
    await page.addInitScript(() => {
      const key = 'thachbi.simulator.v1', read = Storage.prototype.getItem;
      window.layoutBeforeVisit = read.call(localStorage, key);
      window.privateAccess = [];
      for (const op of ['getItem', 'setItem', 'removeItem']) {
        const method = Storage.prototype[op];
        Storage.prototype[op] = function (k, ...args) {
          if (String(k).startsWith(key)) window.privateAccess.push(op);
          return method.call(this, k, ...args);
        };
      }
      window.layoutIntact = () => !!window.layoutBeforeVisit && read.call(localStorage, key) === window.layoutBeforeVisit;
    });
    await page.goto(entry.href + '?visit&lang=vi');
    await ready();
    assert(await page.locator('#simPanel').isHidden());
    assert(await page.evaluate(() => window.layoutIntact()));
    assert.deepEqual(await page.evaluate(() => window.privateAccess), []);
    await click('#ctl-tab-DB1');
    await shot('visit');
    assert.deepEqual(errors, []);
    console.log('Desktop day/evening, board dimming, isolation, reload, aim migration and visit storage passed.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
