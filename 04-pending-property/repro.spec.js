const { test, expect } = require('@playwright/test');

test('wait for data', async ({ page }) => {
  await page.setContent('<div></div>');
  const row = page.locator('div');
  await row.evaluate(el => {
    el.record = null;
    setTimeout(() => el.record = { amount: 42 }, 300);
  });
  await expect(row).toHaveJSProperty('record.amount', 42, { timeout: 2000 });
});
