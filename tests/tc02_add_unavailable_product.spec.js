// TC-02 — Попытка добавить недоступный товар (негативный)
// Пользовательская история: как покупатель, я хочу видеть, что товара нет
// в наличии, чтобы не пытаться добавить его в корзину.
const { test, expect } = require('@playwright/test');

test('TC-02: товар с нулевым остатком нельзя добавить в корзину', async ({ page }) => {
  await page.goto('/');

  // Товар с id=3 ("Смарт-часы") имеет stock = 0.
  const card = page.locator('[data-testid="product-3"]');
  await expect(card.locator('.stock')).toHaveText('Нет в наличии');

  const button = card.locator('[data-testid="add-to-cart-3"]');
  await expect(button).toBeDisabled();

  // Счётчик корзины должен остаться нулевым.
  await expect(page.locator('#cart-count')).toHaveText('0');
});
