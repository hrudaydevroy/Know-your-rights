const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    page.setDefaultTimeout(20000);

    await page.goto('http://localhost:3001/');
    await page.waitForSelector('#searchInput');

    await page.type('#searchInput', 'eviction rights');
    await page.click('#aiBtn');

    // wait for AI result element
    await page.waitForSelector('.ai-result, .ai-loading', { visible: true });

    // wait until loading disappears and ai-result is present
    await page.waitForFunction(() => {
      const loading = document.querySelector('.ai-loading');
      const result = document.querySelector('.ai-result');
      return (!loading && !!result) || (!!result && !loading);
    }, { timeout: 15000 });

    const ans = await page.$eval('.ai-result p', el => el.innerText);
    console.log('AI Answer:');
    console.log(ans);

    await browser.close();
    process.exit(0);
  } catch (err) {
    console.error('TEST ERROR', err);
    process.exit(2);
  }
})();
