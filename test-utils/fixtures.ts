import { chromium } from 'playwright';

export const setupFixtures = async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('http://localhost:3000');
  return { browser, page };
};