import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const host = process.env.QA_URL || 'http://localhost:4321';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
const issues = [],
  links = new Set(),
  captures = 'qa/screens';
fs.mkdirSync(captures, { recursive: true });
const paths = [
  '/',
  '/how-it-works',
  '/services',
  '/pricing',
  '/areas',
  '/about',
  '/poo-calculator',
  '/faqs',
  '/get-a-quote',
  '/contact',
  '/privacy',
  '/terms',
  '/404',
];
const widths = [1440, 320, 375, 390, 430, 768, 1024, 1280, 1920];
async function page() {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const p = await context.newPage();
  p.setDefaultTimeout(5500);
  p.on('pageerror', (e) => issues.push(p.url() + ': ' + e.message));
  return p;
}
const screenshot = async (p, name) =>
  p.screenshot({ path: captures + '/' + name + '.jpg', fullPage: true, quality: 82 });
async function dimensions(p, tag) {
  const problems = await p.evaluate(() => {
    const broken = [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src);
    if (document.documentElement.scrollWidth > innerWidth + 1)
      broken.push('overflow ' + document.documentElement.scrollWidth);
    for (const el of document.querySelectorAll(
      'h1,h2,h3,fieldset,.btn,.entry,.receipt,.paper,.big,nav a,main img, .art svg',
    )) {
      const r = el.getBoundingClientRect();
      if (r.width && (r.left < -1 || r.right > innerWidth + 1) && !el.closest('.ticker'))
        broken.push(el.className + ' ' + el.textContent.slice(0, 20) + ' ' + r.left + ' to ' + r.right);
    }
    return broken;
  });
  if (problems.length) issues.push([tag, problems]);
}
async function layouts() {
  const p = await page();
  for (const path of paths) {
    await p.setViewportSize({ width: 1440, height: 920 });
    const res = await p.goto(host + path);
    if (!res.ok() && path != '/404') issues.push([path, res.status()]);
    assert.equal(await p.locator('h1').count(), 1, path);
    for (const href of await p
      .locator('a[href^="/"]')
      .evaluateAll((nodes) => nodes.map((a) => a.getAttribute('href'))))
      links.add(href);
    await p.evaluate(async () => {
      await document.fonts.ready;
      for (const i of document.images) i.loading = 'eager';
    });
    for (const width of widths) {
      await p.setViewportSize({ width, height: width < 500 ? 844 : 950 });
      await p.evaluate(async () => {
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        await Promise.allSettled([...document.images].map((i) => i.decode()));
      });
      await dimensions(p, path + width);
      if (width === 390 || width === 1440) await screenshot(p, (path.slice(1) || 'home') + '-' + width);
    }
    const { violations } = await new AxeBuilder({ page: p })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    for (const v of violations)
      issues.push([path, v.id, v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary])]);
    console.log('Checked', path);
  }
  for (const href of links) {
    const url = new URL(href, host);
    if (!paths.includes(url.pathname)) issues.push('missing route ' + href);
    if (url.hash) {
      await p.goto(url.href);
      assert.ok(await p.locator(url.hash).count(), href);
    }
  }
  console.log(links.size, 'internal links', paths.length * widths.length, 'layouts');
}
async function audit(p, label) {
  const { violations } = await new AxeBuilder({ page: p })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  for (const v of violations)
    issues.push([label, v.id, v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])]);
}
async function help() {
  const p = await page();
  await p.setViewportSize({ width: 320, height: 820 });
  await p.goto(host + '/faqs');
  const search = (q) => p.fill('#find', q);
  for (const q of ['BIN', 'Rubbish', 'waste', 'where does my poo go']) {
    await search(q);
    assert.ok(await p.isVisible('#where-poo-goes'), q);
  }
  for (const q of ['Cancel', 'membership', 'subscription']) {
    await search(q);
    assert.ok(await p.isVisible('#cancel'), q);
  }
  await search('fake turf');
  assert.ok(await p.isVisible('#grass'));
  assert.match(await p.innerText('#matches'), /^1 answer$/);
  await p.keyboard.press('Escape');
  assert.equal(await p.inputValue('#find'), '');
  await p.click('[data-filter=waste]');
  assert.equal(await p.getAttribute('[data-filter=waste]', 'aria-pressed'), 'true');
  assert.equal(await p.locator('details:visible:not([data-topic=waste])').count(), 0);
  await search('cancellation');
  await p.waitForSelector('#empty');
  await dimensions(p, 'empty');
  await audit(p, 'empty');
  await p.click('#clear-search');
  assert.ok(await p.isHidden('#empty'));
  await p.click('#reset');
  assert.ok(await p.isVisible('#cancel'));
  await p.focus('#at-home summary');
  await p.keyboard.press('Enter');
  await p.waitForSelector('#at-home[open] .answer');
  await p.keyboard.press('Space');
  await p.waitForSelector('#at-home:not([open])');
  await p.click('a[href="#where-poo-goes"]');
  await p.waitForSelector('#where-poo-goes[open]');
  await p.goto(host + '/faqs#cancel');
  await p.waitForSelector('#cancel[open]');
  await p.reload();
  await p.waitForSelector('#cancel[open]');
  await audit(p, 'open answer');
  await p.click('#cancel .line');
  await p.waitForURL('**/contact*');
  await p.waitForSelector('#reference');
  assert.equal(await p.inputValue('#kind'), 'change');
  console.log('FAQ directory, search, reset, keyboard and deep links passed');
}
async function message(connected = false) {
  const p = await page();
  await p.setViewportSize({ width: 320, height: 820 });
  const calls = [];
  await p.route('**/api/test', async (route) => {
    calls.push(route.request());
    await new Promise((resolve) => setTimeout(resolve, 180));
    await route.fulfill({
      status: calls.length === 1 ? 503 : 200,
      json: calls.length === 2 ? { accepted: true, id: ' ' } : { accepted: true, id: 'sample' },
    });
  });
  await p.goto(host + '/contact');
  if (connected) {
    assert.equal(await p.locator('main [data-contact]').count(), 3);
    assert.ok(await p.isVisible('a[href="mailto:demo@example.com"]'));
    assert.match(await p.innerText('.direct'), /Test hours/);
  } else assert.equal(await p.locator('[data-contact]').count(), 0);
  const send = () => p.click('#message-slip button');
  await send();
  assert.equal(await p.locator('#message-slip [aria-invalid=true]').count(), 3);
  assert.equal(await p.evaluate(() => document.activeElement.id), 'sender');
  await p.fill('#sender', 'Sample Person');
  await p.fill('#email', 'invalid');
  await p.selectOption('#kind', 'once');
  await p.fill('#postcode', 'invalid');
  await p.fill('#message', 'Sample booking enquiry');
  await send();
  assert.equal(await p.locator('#message-slip [aria-invalid=true]').count(), 2);
  await dimensions(p, 'invalid message');
  await audit(p, 'invalid message');
  await p.fill('#email', 'sample@example.com');
  await p.fill('#postcode', 'm1 1aa');
  await p.selectOption('#kind', 'booking');
  assert.ok(await p.isHidden('#postcode'));
  await p.fill('#reference', 'DEMO-123');
  assert.equal(calls.length, 0);
  await send();
  if (!connected) {
    assert.match(await p.innerText('#sending'), /Nothing has been sent/);
    assert.ok(await p.isHidden('#delivered'));
    assert.equal(calls.length, 0);
  } else {
    await p.evaluate(() => document.querySelector('#message-slip').requestSubmit());
    for (let i = 0; i < 2; i++) {
      await p.waitForSelector('.notice:visible');
      assert.equal(calls.length, i + 1);
      assert.equal(await p.inputValue('#message'), 'Sample booking enquiry');
      assert.ok(await p.isHidden('#delivered'));
      await send();
    }
    await p.waitForSelector('#delivered');
    assert.equal(calls.length, 3);
    assert.equal(new Set(calls.map((c) => c.headers()['idempotency-key'])).size, 1);
    assert.deepEqual(calls[2].postDataJSON(), {
      kind: 'contact',
      answers: {
        type: 'booking',
        customer: 'Sample Person',
        email: 'sample@example.com',
        reference: 'DEMO-123',
        message: 'Sample booking enquiry',
        website: '',
      },
    });
    await audit(p, 'contact receipt');
    await dimensions(p, 'contact receipt');
  }
  assert.doesNotMatch(
    await p.evaluate(
      () => location.href + JSON.stringify(sessionStorage) + JSON.stringify(localStorage),
    ),
    /Sample|DEMO-123|example.com/,
  );
  console.log('Contact passed', connected ? 'test receipts' : 'preview');
}
async function interactions() {
  const p = await page();
  await p.goto(host + '/');
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(() => document.activeElement.className), 'skip');
  await p.focus('#toggle');
  await p.keyboard.press('Enter');
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('href')), '/about');
  await p.keyboard.press('Escape');
  assert.equal(await p.getAttribute('#toggle', 'aria-expanded'), 'false');
  await p.setViewportSize({ width: 390, height: 840 });
  await p.click('#burger');
  assert.ok(await p.isVisible('#extra'));
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('href')), '/how-it-works');
  await p.keyboard.press('Escape');
  const checker = p.locator('.checker').first();
  await checker.locator('input').fill('bad');
  await checker.locator('button').click();
  assert.match(await checker.innerText(), /full UK/);
  await checker.locator('input').fill('sw1a1aa');
  await checker.locator('button').click();
  assert.match(await checker.innerText(), /confirm coverage/);
  await checker.locator('a').click();
  await p.waitForURL('**/get-a-quote*');
  await p.waitForFunction(() => document.querySelector('[name=postcode]').value === 'SW1A 1AA');
  await p.waitForSelector('#dogs');
  await p.click('#back');
  assert.equal(await p.inputValue('[name=postcode]'), 'SW1A 1AA');
  await p.goto(host + '/faqs');
  await p.fill('#find', 'bin');
  assert.ok((await p.locator('details:visible').count()) > 0);
  await p.fill('#find', 'xxxzzz');
  assert.equal(await p.locator('details:visible').count(), 0);
  await p.goto(host + '/pricing');
  assert.match(await p.innerText('#amount'), /Personalised/);
  await p.click('[aria-label="Increase number of dogs"]');
  await p.check('[value=once]');
  await p.check('[value=large]');
  await p.selectOption('[name=load]', 'heavy');
  await p.selectOption('[name=layout]', 'extra');
  await p.click('button[form=price]');
  await p.waitForURL('**/get-a-quote*');
  assert.equal(await p.inputValue('#dogs'), '2');
  assert.equal(await p.inputValue('[name=load]'), 'heavy');
  assert.equal(await p.inputValue('[name=layout]'), 'extra');
  assert.ok(await p.isChecked('[value=once]'));
  assert.ok(await p.isChecked('[value=large]'));

  await p.goto(host + '/how-it-works');
  await p.focus('#clear');
  await p.keyboard.press('End');
  assert.equal(await p.locator('.deposit.gone').count(), 5);
  await p.click('.ends button:first-child');
  assert.equal(await p.locator('.deposit.gone').count(), 0);
  await p.goto(host + '/');
  await p.fill('#dogs', '2');
  await p.selectOption('#size', 'large');
  await p.selectOption('#period', 'week');
  assert.equal(await p.innerText('#weight'), '4.2');
  await p.click('#full');
  await p.waitForURL('**/poo-calculator*');
  assert.equal(await p.inputValue('#dogs'), '2');
  const proceed = () => p.click('#calculator [type=submit]');

  await p.fill('[name=pet]', 'Bertie');
  await p.fill('#dogs', '3');
  await proceed();
  assert.ok(await p.isChecked('[value=large]'));
  await p.fill('[name=grams]', '250');
  await proceed();
  await p.fill('#trips', '4');
  await proceed();
  await p.fill('[name=seconds]', '30');
  await proceed();
  await p.fill('[name=backlog]', '8');
  await proceed();
  await p.waitForSelector('#download');
  assert.equal(await p.innerText('#deposits'), '84');
  await p.click('[data-period=year]');
  assert.equal(await p.innerText('#deposits'), '4,380');
  assert.equal(await p.innerText('#kg'), '1,095');
  assert.equal(await p.innerText('#minutes'), '37 hours');
  assert.match(await p.innerText('#existing'), /96 poos/);
  const waiting = p.waitForEvent('download');
  await p.click('#download');
  const download = await waiting;
  await download.saveAs('qa/award.png');
  assert.equal(fs.readFileSync('qa/award.png').subarray(1, 4).toString(), 'PNG');
  await dimensions(p, 'results');
  await screenshot(p, 'calculator-result');
  await p.click('#carry');
  await p.waitForURL('**/get-a-quote*');
  assert.equal(await p.inputValue('#dogs'), '3');
  console.log('Navigation, coverage, search, pricing, calculator and download passed');
}
async function quote(connected = false) {
  const p = await page();
  await p.setViewportSize({ width: 320, height: 740 });
  const calls = [];
  await p.route('**/api/test', async (route) => {
    calls.push(route.request());
    await new Promise((r) => setTimeout(r, 100));
    await route.fulfill({
      status: calls.length === 1 ? 503 : 200,
      json: calls.length === 2 ? { accepted: true } : { accepted: true, id: 'test-only' },
    });
  });
  await p.goto(host + '/get-a-quote?service=weekly');
  const next = () => p.click('#next'),
    fill = (k, v) => p.fill('[name=' + k + ']', v);
  await next();
  assert.match(await p.innerText('#error'), /postcode/);
  await fill('postcode', 'm1 1aa');
  await next();
  await p.fill('#dogs', '2');
  await fill('names', 'Bertie');
  await next();
  await dimensions(p, 'garden');
  await p.check('[value=small]');
  await fill('access', 'Side gate');
  await p.check('[value=Yes]');
  await next();
  assert.ok(await p.isChecked('[value=weekly]'));
  await p.click('#back');
  await next();
  await next();
  await fill('customer', 'Test Person');
  await fill('email', 'abc');
  await next();
  assert.match(await p.innerText('#error'), /email/);
  await fill('email', 'test@example.com');
  await fill('tel', '07700 900123');
  await p.check('[value=Email]');
  await next();
  await p.click('[aria-label="Edit Dogs"]');
  await p.fill('#dogs', '4');
  await next();
  await dimensions(p, 'review');
  assert.match(await p.innerText('#review'), /Bertie/);
  assert.doesNotMatch(
    await p.evaluate(() => JSON.stringify(sessionStorage)),
    /Bertie|07700|Side gate|example.com/,
  );
  if (!connected) {
    await screenshot(p, 'quote-review');
    assert.ok(await p.isDisabled('#next'));
    await p.evaluate(() => document.querySelector('#quote').requestSubmit());
    assert.ok(await p.isHidden('#received'));
    assert.equal(calls.length, 0);
    await p.reload();
    assert.equal(await p.inputValue('#dogs'), '4');
    assert.equal(await p.inputValue('[name=email]'), '');
  } else {
    await p.click('[aria-label="Edit Contact"]');
    await fill('email', '');
    await p.click('#back');
    await next();
    await next();
    assert.match(await p.innerText('#error'), /email/);
    assert.equal(calls.length, 0);
    await fill('email', 'test@example.com');
    await next();
    for (let i = 0; i < 2; i++) {
      await next();
      await p.waitForFunction(() =>
        document.querySelector('#error').textContent.includes('confirm receipt'),
      );
      assert.ok(await p.isHidden('#received'));
    }
    await next();
    await p.evaluate(() => document.querySelector('#quote').requestSubmit());
    await p.waitForSelector('#received');
    assert.equal(calls.length, 3);
    assert.equal(new Set(calls.map((c) => c.headers()['idempotency-key'])).size, 1);
    assert.equal(calls[2].postDataJSON().answers.dogs, '4');
  }
  console.log('Quote passed', connected ? 'mock backend' : 'offline');
}
try {
  if (process.env.TEST_RECEIPTS) {
    await Promise.all([quote(true), message(true)]);
    const p = await page();
    await p.goto(host + '/pricing');
    await p.fill('#dogs', '2');
    await p.selectOption('[name=layout]', 'simple');
    assert.match(await p.innerText('#amount'), /15.50/);
    assert.match(await p.innerText('.receipt'), /Demo only/);
    await p.goto(host + '/areas');
    await p.fill('[name=postcode]', 'm1 1aa');
    await p.click('.entry button');
    assert.match(await p.innerText('.result'), /We cover/);
    await p.fill('[name=postcode]', 'm11 1aa');
    await p.click('.entry button');
    await p.click('.checker a');
    await p.waitForURL('**/get-a-quote*');
    await p.click('#next');
    await p.waitForSelector('[name=interest]');
    let payload;
    await p.route('**/api/test', (route) => {
      payload = route.request().postDataJSON();
      return route.fulfill({ json: { accepted: true, id: 'test-interest' } });
    });
    await p.fill('[name=interest]', 'test@example.com');
    await p.click('#next');
    await p.waitForSelector('#received');
    assert.deepEqual(payload, {
      kind: 'interest',
      answers: { postcode: 'M11 1AA', interest: 'test@example.com', website: '' },
    });
    console.log('Demo pricing, configured coverage and interest passed');
  } else {
    await Promise.all([layouts(), interactions(), quote(), help(), message()]);
  }
} finally {
  await browser.close();
  fs.writeFileSync(
    process.env.TEST_RECEIPTS ? 'qa/connected-issues.json' : 'qa/issues.json',
    JSON.stringify(issues, null, 2),
  );
  console.log(JSON.stringify(issues).slice(0, 2000));
}
assert.equal(issues.length, 0);
