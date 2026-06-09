// tests/home.spec.js
const { test } = require('@playwright/test');
const { logger } = require('../src/utils/logger');
const { Assertion } = require('../src/utils/assertion');
const { BASE_URL } = require('../src/config/urls');

test('has title', async ({ page }) => {
  try {
    await page.goto(BASE_URL);

    const title = 'ebebek | Anne ve Bebek Ürünleri - Bebek Mağazaları';
    await Assertion.hasTitle(page, title);

    logger.info('Title is correct');
  } catch (e) {
    logger.error(`Error in test "has title": ${e.message}`);
    throw e;
  }
});

test('should display the correct logo', async ({ page }) => {
  try {
    await page.goto(BASE_URL);

    await Assertion.isVisible(
      page.getByRole('link', { name: 'ebebek logo', description: 'ebebek', exact: true }),
    );
    await Assertion.isVisible(page.locator('#top-header'));
    await Assertion.isVisible(page.getByTitle('Favorilerim'));
    await Assertion.isVisible(page.getByTitle('SEPETİM'));

    logger.info('All elements are visible');
  } catch (e) {
    logger.error(`Error in test "should display the correct logo": ${e.message}`);
    throw e; // hatayı yut(ma) — testin fail olması için yeniden fırlat
  }
});