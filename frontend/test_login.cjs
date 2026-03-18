const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // Capture console messages
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('BROWSER ERROR:', msg.text());
    }
  });

  page.on('pageerror', error => {
    console.log('PAGE ERROR:', error.message);
  });

  try {
    console.log('Navigating to signup...');
    await page.goto('http://localhost:5173/signup');
    
    console.log('Filling form...');
    await page.type('input[name="name"]', 'Puppeteer Test');
    await page.type('input[name="email"]', 'puppeteer' + Date.now() + '@test.com');
    await page.type('input[name="password"]', 'password123');
    
    console.log('Submitting signup...');
    await page.click('button[type="submit"]');
    
    // Wait for the URL to change to dashboard
    await page.waitForFunction(() => window.location.href.includes('dashboard'), { timeout: 10000 });
    
    // Wait an extra 2 seconds for API calls to resolve
    await new Promise(r => setTimeout(r, 2000));
    
    console.log('Creating a vehicle via UI...');
    // The button text is "+ Add Vehicle"
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const addBtn = btns.find(b => b.textContent.includes('+ Add Vehicle'));
      if (addBtn) addBtn.click();
    });

    
    await new Promise(r => setTimeout(r, 1000));
    
    // Fill vehicle form
    await page.type('input[placeholder="e.g. ABC 1234"]', 'PUP-123');
    await page.type('input[placeholder="e.g. Honda Civic"]', 'Civic');
    await page.type('input[placeholder="e.g. White"]', 'Blue');
    
    console.log('Saving vehicle...');
    // Click "Save Vehicle"
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const saveBtn = btns.find(b => b.textContent.includes('Save Vehicle'));
      if (saveBtn) saveBtn.click();
    });
    
    // Wait 2 seconds for API and re-render
    await new Promise(r => setTimeout(r, 2000));

    console.log('Current URL:', page.url());
    
    // Check if body is empty (white screen)
    const bodyHTML = await page.evaluate(() => document.body.innerHTML);
    if (!bodyHTML || bodyHTML.length < 50) {
      console.log('White screen detected!');
    } else {
      console.log('Page loaded successfully. Length:', bodyHTML.length);
      console.log((await page.$('h2')) ? 'Heading found' : 'No heading');
      console.log('BODY HTML START\n', bodyHTML, '\nBODY HTML END');
    }

  } catch (error) {
    console.error('Script Error:', error);
  } finally {
    await browser.close();
  }
})();
