const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
  const errs = [];
  for (const dev of ['iPhone 13', 'iPhone SE']) {
  const ctx = await b.newContext({ ...devices[dev] }); const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto('http://localhost:8777/'); await pg.waitForSelector('#goAdaptive');
  await pg.evaluate(() => localStorage.setItem('mathdrill.v3', localStorage.getItem('mathdrill.v3') || ''));
  const before = await pg.evaluate(() => localStorage.getItem('mathdrill.v3'));
  ok(await pg.locator('nav button').count() === 6, dev + ' : 6 onglets dans la barre');
  await pg.click('nav button[data-v="tables"]');
  ok(await pg.isVisible('#v-tables') && !(await pg.isVisible('#v-home')), 'onglet Tables affiché seul');
  ok((await pg.getAttribute('nav button[data-v="tables"]', 'class')) === 'on', 'onglet Tables surligné');
  await pg.selectOption('#tbLo', '5'); await pg.selectOption('#tbHi', '16');
  const on = await pg.$$eval('#tbGrid button.on', bs => bs.map(x => +x.dataset.t));
  ok(on.join() === '5,6,7,8,9,10,11,12,13,14,15,16', 'De 5 à 16 sélectionne 5→16 (' + on.join() + ')');
  await pg.click('#tbGrid button[data-t="10"]'); // retirer la 10
  await pg.click('#tbMx button[data-m="20"]'); await pg.click('#tbN button[data-n="10"]');
  ok((await pg.textContent('#tbSum')).includes('11 tables'), 'résumé : ' + await pg.textContent('#tbSum'));
  const w = await pg.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
  ok(w[1] <= w[0], 'pas de scroll horizontal ' + w);
  await pg.screenshot({ path: 'shots/t1_reglage_' + dev.replace(' ', '') + '.png', fullPage: true });
  await pg.click('#tbGo');
  let seen = [], wrongDone = false, steps = 0;
  while (steps++ < 30) {
    const q = await pg.$('.tq'); if (!q) break;
    const t = (await q.textContent()).split('×').map(s => +s.trim()); seen.push(t);
    const inSel = (x, y) => x >= 5 && x <= 16 && x !== 10 && y >= 1 && y <= 20;
    if (!(inSel(t[0], t[1]) || inSel(t[1], t[0]))) ok(false, 'question hors sélection ' + t);
    const ans = wrongDone ? t[0] * t[1] : t[0] * t[1] + 1;
    for (const ch of String(ans)) await pg.click('.tpad button[data-k="' + ch + '"]');
    await pg.click('.tpad button[data-k="OK"]');
    if (!wrongDone) { wrongDone = true; await pg.waitForSelector('.res.ko'); const txt = await pg.textContent('.res.ko'); ok(txt.includes(String(t[0] * t[1])) && txt.length > 30, 'faux → bonne réponse + astuce : ' + txt.slice(0, 90)); await pg.screenshot({ path: 'shots/t2_erreur_' + dev.replace(' ', '') + '.png' }); await pg.click('#tbNext'); }
    else { await pg.waitForSelector('.res.ok'); await pg.waitForTimeout(650); }
  }
  ok(seen.length === 11, '10 questions + 1 retour de l’erreur (' + seen.length + ')');
  ok(await pg.isVisible('text=Série terminée'), 'écran de fin');
  ok((await pg.textContent('#tbBody')).includes('10 / 11'), 'score 10 / 11');
  await pg.screenshot({ path: 'shots/t3_fin_' + dev.replace(' ', '') + '.png', fullPage: true });
  // clavier physique
  await pg.click('#tbRedo'); const t2 = (await pg.textContent('.tq')).split('×').map(s => +s.trim());
  await pg.keyboard.type(String(t2[0] * t2[1])); await pg.keyboard.press('Enter'); await pg.waitForSelector('.res.ok');
  ok(true, 'saisie au clavier acceptée');
  // persistance + progression principale intacte
  const st = await pg.evaluate(() => JSON.parse(localStorage.getItem('mathdrill.tables.v1')));
  ok(st.sessions.length === 1 && Object.keys(st.facts).length >= 5 && st.prefs.sel.length === 11 && st.prefs.mx === 20, 'stockage Tables séparé OK');
  ok(await pg.evaluate(() => localStorage.getItem('mathdrill.v3')) === before, 'progression mathdrill.v3 non modifiée');
  await pg.reload(); await pg.click('nav button[data-v="tables"]');
  ok((await pg.$$eval('#tbGrid button.on', bs => bs.length)) === 11, 'choix des tables gardé après rechargement');
  ok(await pg.isVisible('#tbWeak'), 'bouton « Revoir mes erreurs » présent');
  await pg.click('[data-pre="1-25"]'); await pg.click('#tbN button[data-n="0"]'); await pg.click('#tbMx button[data-m="25"]');
  ok((await pg.textContent('#tbSum')).includes('625 questions'), 'Toutes ×25 = 625 questions');
  await pg.click('#tbLook'); ok((await pg.$$('.tlook')).length === 25, 'affichage des 25 tables');
  await pg.click('nav button[data-v="home"]'); ok(await pg.isVisible('#goAdaptive'), 'retour Séance OK');
  await ctx.close();
  }
  ok(errs.length === 0, 'aucune erreur console ' + errs.join('|'));
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); await b.close(); process.exit(fails ? 1 : 0);
})();
