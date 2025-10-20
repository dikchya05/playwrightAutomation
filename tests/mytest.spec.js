import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('cell', { name: 'Pic' }).click();
  await page.getByRole('cell', { name: 'Title' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('testing');
  await page.locator('#loginpassword').click();
  await page.locator('#loginusername').fill('testingt');
  await page.locator('#loginpassword').fill('esting');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Log in' }).click();
});