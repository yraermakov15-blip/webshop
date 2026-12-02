// TC-04 — Сортировка товаров по возрастанию цены
// Пользовательская история: как покупатель, я хочу сортировать товары по цене,
// чтобы быстро найти самые дешёвые варианты.
const { test, expect } = require('@playwright/test');

test('TC-04: сортировка "сначала дешевле" упорядочивает товары по возрастанию цены', async ({ page }) => {
  await page.goto('/');

  await page.selectOption('[data-testid="sort-select"]', 'price-asc');

  const prices = await page.locator('[data-testid="product-list"] .product-card .price').allTextContents();
  const numericPrices = prices.map((p) => parseInt(p.replace(/\D/g, ''), 10));

  const sorted = [...numericPrices].sort((a, b) => a - b);
  expect(numericPrices).toEqual(sorted);
});
