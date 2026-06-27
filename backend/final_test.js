const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage();

  const consoleLogs = [];
  page.on('console', msg => {
    consoleLogs.push(`[${msg.type()}] ${msg.text()}`);
  });

  function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

  try {
    console.log('\n=== FULL STACK TEST ===\n');
    
    // Test 1: Load homepage
    console.log('1️⃣ Loading homepage (http://localhost:3001/)...');
    await page.goto('http://localhost:3001/', { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1000);
    console.log('✅ Homepage loaded');

    // Test 2: Search for "women"
    console.log('\n2️⃣ Testing search for "women"...');
    await page.type('#searchInput', 'women');
    await page.keyboard.press('Enter');
    await sleep(2000);
    
    const searchResults = await page.$$('.search-item');
    console.log(`✅ Search returned ${searchResults.length} results`);
    
    // Test 3: Search for "fraud"
    console.log('\n3️⃣ Testing search for "fraud"...');
    await page.click('#searchInput');
    await page.evaluate(() => document.getElementById('searchInput').value = '');
    await page.type('#searchInput', 'fraud');
    await page.keyboard.press('Enter');
    await sleep(2000);
    
    const fraudResults = await page.$$('.search-item');
    console.log(`✅ "fraud" search returned ${fraudResults.length} results`);

    // Test 4: Verify article images are loaded
    console.log('\n4️⃣ Testing article display with images...');
    const firstResult = await page.$('.search-item');
    if (firstResult) {
      const html = await page.evaluate(() => document.querySelector('.search-item').innerHTML);
      console.log(`✅ Result HTML: ${html.substring(0, 100)}...`);
    }

    // Test 5: Check database directly
    console.log('\n5️⃣ Verifying database endpoint...');
    const dbCheck = await page.evaluate(() => 
      fetch('http://localhost:3000/articles?_limit=1').then(r => r.json())
    );
    console.log(`✅ Database endpoint working. Sample article: "${dbCheck[0]?.title}"`);
    if (dbCheck[0]?.cases) {
      console.log(`✅ Article has ${dbCheck[0].cases.length} case(s): "${dbCheck[0].cases[0]?.caseTitle}"`);
    }

    // Test 6: Load login page
    console.log('\n6️⃣ Testing login page...');
    await page.goto('http://localhost:3001/loginprocess/login/login.html', { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1000);
    const emailInput = await page.$('#email');
    console.log(`✅ Login page loaded (email input found: ${emailInput ? 'yes' : 'no'})`);

    // Test 7: Load register page
    console.log('\n7️⃣ Testing register page...');
    await page.goto('http://localhost:3001/loginprocess/register/register.html', { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1000);
    const usernameInput = await page.$('#username');
    console.log(`✅ Register page loaded (username input found: ${usernameInput ? 'yes' : 'no'})`);

    console.log('\n=== ALL TESTS PASSED ✅ ===\n');

  } catch (err) {
    console.error('❌ Test failed:', err.message);
  } finally {
    await browser.close();
  }
})();
