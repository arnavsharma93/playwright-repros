const { test, expect } = require('@playwright/test');

test('check the saved link destination', async ({ page }) => {
  await page.setContent('<a href="/orders/">Orders</a>');
  const link = page.getByRole('link');
  const saved = await link.ariaSnapshot();
  console.log(saved);
  await link.evaluate(a => a.setAttribute('href', '/old/orders/'));
  console.log(await link.ariaSnapshot());
  await expect(link).not.toMatchAriaSnapshot(saved, { timeout: 500 });
});
