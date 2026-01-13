import {test, expect} from '@playwright/test';

test('Add to cart item Day 2', async ({page}) => {
  await page.goto('https://www.saucedemo.com/');
    await page.getByLabel('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    const product = await page.getByText('Sauce Labs Backpack').click();
    await page.locator('button:has-text("Add to cart")').filter({ hasText: 'Add to cart' }).click();
  });
