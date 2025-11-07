// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Index.html');

  // Expect a title "to contain" a substring.
 // await expect(page).toHaveTitle();
 await expect(page).toHaveTitle('Index');
    const title = await page.title();
  console.log('Page title is:', title);
//await page.pause();
await page.waitForTimeout(3000);
});


