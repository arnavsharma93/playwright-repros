const { test, expect } = require('@playwright/test');

test('compare a JSON object', async ({ page }) => {
  await page.setContent('<div></div>');
  const row = page.locator('div');
  const data = { valueOf: 'sale', amount: 42 };
  await row.evaluate((el, value) => el.record = value, data);
  expect(await row.evaluate(el => el.record)).toEqual(data);
  await expect(row).toHaveJSProperty('record', data, { timeout: 500 });
});
