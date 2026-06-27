const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage();

  const logs = [];
  page.on('console', msg => {
    logs.push({ type: 'console', text: msg.text(), location: msg.location() });
    console.log('[console]', msg.type(), msg.text());
  });
  page.on('pageerror', err => {
    logs.push({ type: 'pageerror', error: err.toString() });
    console.error('[pageerror]', err.toString());
  });
  page.on('response', res => {
    if (!res.ok()) console.warn('[response-fail]', res.status(), res.url());
  });

  function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }
  try {
    console.log('Loading http://localhost:3001/');
    await page.goto('http://localhost:3001/', { waitUntil: 'networkidle2', timeout: 20000 });

    // Wait for search input
    await page.waitForSelector('#searchInput', { timeout: 5000 });

    // Type a query and press Enter
    await page.type('#searchInput', 'upi fraud');
    await page.keyboard.press('Enter');

    // Wait a bit for results to appear
    await sleep(1500);

    // Click AI Assist if present
    const aiBtn = await page.$('#aiBtn');
    if (aiBtn) {
      console.log('Clicking AI Assist');
      await aiBtn.click();
      await sleep(1500);
    }

    // Also load login page to capture login.js console
    console.log('Loading login page');
    await page.goto('http://localhost:3001/loginprocess/login/login.html', { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1000);

    // Load register page
    console.log('Loading register page');
    await page.goto('http://localhost:3001/loginprocess/register/register.html', { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1000);

  } catch (err) {
    console.error('Error during check:', err);
  } finally {
    await browser.close();
    console.log('\nSummary of captured logs:');
    console.log(logs.slice(0, 200));
  }
})();
