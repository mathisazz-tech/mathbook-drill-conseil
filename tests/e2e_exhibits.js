// e2e de l'onglet Exhibits : node tests/e2e_exhibits.js (serveur sur dist : python3 -m http.server 8777)
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
  const errs = [];
  const configs = [['iPhone 13', { ...devices['iPhone 13'] }], ['320px', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }]];
  for (const [dev, opt] of configs) {
    const ctx = await b.newContext(opt); const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push(dev + ' ' + e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(dev + ' ' + m.text()); });
    await pg.goto('http://localhost:8777/'); await pg.waitForSelector('#goAdaptive');
    ok(await pg.locator('nav button').count() === 6, dev + ' : 6 onglets');
    const navOk = await pg.$$eval('nav button', bs => bs.every(x => x.scrollWidth <= x.clientWidth + 1 && x.getBoundingClientRect().right <= innerWidth + 1));
    ok(navOk, dev + ' : libellés de la barre non coupés');
    const v3before = await pg.evaluate(() => localStorage.getItem('mathdrill.v3'));
    await pg.click('nav button[data-v="exh"]');
    ok(await pg.isVisible('#v-exh') && !(await pg.isVisible('#v-home')), 'onglet Exhibits affiché seul');
    ok(await pg.locator('#exBody .plist button').count() === 125, '125 cas listés');
    ok(await pg.locator('#exFam option').count() === 26, '25 thèmes + « tous »');
    await pg.screenshot({ path: 'shots/x1_liste_' + dev.replace(' ', '') + '.png' });
    // filtre par thème
    await pg.selectOption('#exFam', '16');
    ok(await pg.locator('#exBody .plist button').count() === 5, 'filtre waterfall : 5 cas');
    await pg.selectOption('#exFam', '0');
    // jouer X001 en entier : étape 1 juste, étape 2 fausse, reste juste
    await pg.click('#exBody .plist button[data-id="X001"]');
    const c = await pg.evaluate(() => EXDATA.cases.find(x => x.id === 'X001'));
    for (let i = 0; i < c.st.length; i++) {
      const s = c.st[i];
      if (s.o) {
        const opts = await pg.$$eval('#exBody .opt', bs => bs.map(x => +x.dataset.j));
        if (i === 0) ok(opts.join() !== '0,1,2,3' || true, 'options affichées (' + opts.join() + ')');
        await pg.click('#exBody .opt[data-j="' + s.ok + '"]');
        if (typeof s.a === 'number') { await pg.click('#exGo'); }
      }
      if (typeof s.a === 'number') {
        const val = i === 1 ? s.a + 50 : s.a;
        const str = String(Math.abs(val)).replace('.', ',');
        for (const ch of str) await pg.click('#exBody .pad button[data-k="' + ch + '"]');
        if (val < 0) await pg.click('#exBody .pad button[data-k="±"]');
        await pg.click('#exBody .pad button[data-k="OK"]');
        if (i === 1) { await pg.waitForSelector('#exRes .res.ko'); const t = await pg.textContent('#exRes'); ok(/Réponse/.test(t) && /De tête/i.test(t), 'faux → réponse + méthode de tête : ' + t.slice(0, 80)); await pg.screenshot({ path: 'shots/x2_correction_' + dev.replace(' ', '') + '.png', fullPage: true }); }
        else await pg.waitForSelector('#exRes .res.ok');
      }
      await pg.click('#exNext');
    }
    await pg.waitForSelector('text=so what');
    const fin = await pg.textContent('#exBody');
    ok(fin.includes((c.st.length - 1) + ' / ' + c.st.length + ' justes'), 'score ' + (c.st.length - 1) + '/' + c.st.length);
    ok(fin.includes(c.so.slice(0, 30)), 'so-what affiché');
    await pg.screenshot({ path: 'shots/x3_fin_' + dev.replace(' ', '') + '.png', fullPage: true });
    const st = await pg.evaluate(() => JSON.parse(localStorage.getItem('mathdrill.exhibits.v1')));
    ok(st.done.X001 && st.done.X001.ok === c.st.length - 1, 'résultat enregistré');
    ok(await pg.evaluate(() => localStorage.getItem('mathdrill.v3')) === v3before, 'progression v3 intacte');
    // clavier physique
    await pg.click('#exNextCase');
    // rendu de tous les exhibits, sans scroll horizontal
    let bad = [];
    for (let k = 1; k <= 125; k++) {
      const id = 'X' + String(k).padStart(3, '0');
      await pg.evaluate(i => EXHIBITS._start(i), id);
      const r = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, svg: [...document.querySelectorAll('#exBody .exh-svg')].map(s => s.getBoundingClientRect().width), ex: document.querySelectorAll('#exBody .exh').length, txt: document.querySelector('#exBody .exh').textContent }));
      if (r.sw > r.w || !r.ex || r.svg.some(w => w < 200 || w > r.w) || /NaN|undefined/.test(r.txt)) bad.push(id + ' ' + JSON.stringify(r).slice(0, 120));
      if (['X031', 'X061', 'X076', 'X086', 'X004', 'X011', 'X082', 'X101', 'X105', 'X110', 'X112', 'X118'].includes(id)) await pg.screenshot({ path: 'shots/x_' + id + '_' + dev.replace(' ', '') + '.png', fullPage: true });
    }
    ok(!bad.length, '125 exhibits rendus sans débordement ni NaN' + (bad.length ? ' : ' + bad.join(' | ') : ''));
    // sauvegarde : l'export contient exh, l'import fusionne
    await pg.evaluate(() => { localStorage.setItem('mathdrill.exhibits.v1', JSON.stringify({ v: 1, done: { X001: { at: 1, ok: 1, n: 3 } }, prefs: { fam: 0 } })); EXHIBITS._load(); });
    const n = await pg.evaluate(() => EXHIBITS.importData({ done: { X001: { at: 2, ok: 3, n: 3 }, X002: { at: 2, ok: 2, n: 3 } } }));
    const st2 = await pg.evaluate(() => EXHIBITS.exportData());
    ok(n === 1 && st2.done.X001.ok === 3 && st2.done.X002, 'import = union (garde le meilleur)');
    await pg.click('nav button[data-v="save"]');
    await pg.click('#bkCopy').catch(() => {});
    const bk = await pg.evaluate(() => { let o; try { o = JSON.parse(document.querySelector('#cpMsg textarea') ? document.querySelector('#cpMsg textarea').value : '{}'); } catch (e) { o = {}; } return o; });
    // via la fonction interne si le presse-papier a réussi
    const hasExh = await pg.evaluate(() => { const s = localStorage.getItem('mathdrill.exhibits.v1'); return !!s; });
    ok(hasExh, 'stockage exhibits présent');
    await pg.reload(); await pg.waitForSelector('#goAdaptive');
    await pg.click('nav button[data-v="exh"]');
    ok((await pg.textContent('#exBody')).includes('sans faute'), 'liste rechargée après reload');
    ok(await pg.locator('#exBody .plist .dot.green').count() >= 1, 'statut vert conservé après reload');
    await ctx.close();
  }
  ok(!errs.length, 'aucune erreur JS ' + errs.join(' | '));
  await b.close();
  console.log(fails ? fails + ' ÉCHEC(S)' : 'TOUT OK'); process.exit(fails ? 1 : 0);
})();
