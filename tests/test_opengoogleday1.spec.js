import {test, expect} from '@playwright/test';
/*
test('Open Google.com Day 1', async ({page}) => { 
    // Navigate to Google.com
    await page.goto('https://www.google.com/');
    
    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Google/);
});
*/
test('has title', async ({ page }) => {
  await page.goto('https://google.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Google/);
});