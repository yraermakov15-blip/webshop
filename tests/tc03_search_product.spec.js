// TC-03 — Поиск товара по названию
// Пользовательская история: как покупатель, я хочу искать товар по названию,
// чтобы быстро найти нужный мне товар.
const { test, expect } = require('@playwright/test');

test('TC-03: поиск по названию показывает только подходящие товары', async ({ page }) => {
  await page.goto('/');

  await page.fill('[data-testid="search-input"]', 'клавиатура');

  await expect(page.locator('[data-testid="product-2"]')).toBeVisible();
  await expect(page.locator('[data-testid="product-1"]')).toHaveCount(0);
  await expect(page.locator('[data-testid="product-list"] .product-card')).toHaveCount(1);
});
