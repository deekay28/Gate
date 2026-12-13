// Renders www/icons/icon.svg to PNG icons with Playwright Chromium.
// Run: NODE_PATH=$(npm root -g) node tools/make-icons.cjs
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
(async () => {
  const svg = readFileSync('www/icons/icon.svg', 'utf8');
  const browser = await chromium.launch();
  for (const size of [192, 512]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(`<style>html,body{margin:0}</style>${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}`);
    await page.screenshot({ path: `www/icons/icon-${size}.png`, omitBackground: true });
  }
  await browser.close();
  console.log('icons written');
})();
