import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwrightlabs.com/practice/login.html');
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('admin123');
  
  


});