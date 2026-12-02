
const { test, expect } = require('@playwright/test');

test('TC-01: добавление доступного товара отображает его в корзине с верной ценой и количеством', async ({ page }) => {
  await page.goto('/');

  // Товар с id=1 ("Беспроводные наушники") в наличии.
  await page.click('[data-testid="add-to-cart-1"]');

  await expect(page.locator('#cart-count')).toHaveText('1');
  await expect(page.locator('#cart-total')).toHaveText('2990');

  await page.click('[data-testid="open-cart-btn"]');
  await expect(page.locator('[data-testid="cart-items"]')).toContainText('Беспроводные наушники — 1 шт. × 2990 ₽');
});
