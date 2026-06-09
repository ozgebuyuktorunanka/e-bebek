
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.e-bebek.com/');
  const title = "ebebek | Anne ve Bebek Ürünleri - Bebek Mağazaları";
  await expect(page).toHaveTitle(title);
});
