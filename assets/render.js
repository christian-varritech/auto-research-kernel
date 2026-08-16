const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    await page.setViewport({ width: 1200, height: 1200, deviceScaleFactor: 2 });
    
    const htmlPath = path.join(__dirname, 'post.html');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    
    await page.screenshot({ 
        path: path.join(__dirname, 'post.png'),
        fullPage: true,
        type: 'png'
    });
    
    await browser.close();
    console.log('✅ Screenshot saved to post.png');
})();
