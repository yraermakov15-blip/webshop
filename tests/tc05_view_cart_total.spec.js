// TC-05 — Просмотр содержимого корзины с несколькими позициями
// Пользовательская история: как покупатель, я хочу открыть корзину и увидеть
// список добавленных товаров с итоговой суммой, чтобы проверить заказ перед оформлением.
const { test, expect } = require('@playwright/test');

test('TC-05: корзина показывает все добавленные товары и верный итог', async ({ page }) => {
  await page.goto('/');

  await page.click('[data-testid="add-to-cart-1"]'); // Наушники, 2990
  await page.click('[data-testid="add-to-cart-4"]'); // Внешний аккумулятор, 1890
  await page.click('[data-testid="add-to-cart-4"]'); // второй аккумулятор

  await page.click('[data-testid="open-cart-btn"]');

  const cartItems = page.locator('[data-testid="cart-items"] li');
  await expect(cartItems).toHaveCount(2);
  await expect(cartItems.nth(0)).toContainText('Беспроводные наушники — 1 шт. × 2990 ₽');
  await expect(cartItems.nth(1)).toContainText('Внешний аккумулятор 20000 мАч — 2 шт. × 1890 ₽');

  // Итог: 2990 + 2*1890 = 6770
  await expect(page.locator('#cart-modal-total')).toHaveText('6770');
});
