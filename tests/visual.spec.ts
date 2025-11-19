import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://commitquality.com/');
  await expect(page).toHaveScreenshot('computers.png');
});

test('Full Page', async ({ page }) => {
  await page.goto('https://commitquality.com/');
  await expect(page).toHaveScreenshot('computers-full-page.png', { 
    fullPage: true 
  });
});

test('Full Page with masking', async ({ page }) => {
  await page.goto('https://commitquality.com/');
  await expect(page).toHaveScreenshot('computers-full-mask.png', { 
    fullPage: true, 
    mask: [page.getByTestId('name')] 
  });
});

test.only('Table Locator', async ({ page }) => {
  await page.goto('https://commitquality.com/');
  await expect(page.locator('.product-list-table')).toHaveScreenshot(
    'computers-table-locator-with-mask.png',
    {
      mask: [page.getByTestId('name')] 
    }
  );
});



