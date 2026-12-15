const { test, expect } = require('@playwright/test');

test('match an unnamed button', async ({ page }) => {
  await page.setContent('<button></button>');
  const button = page.getByRole('button');
  await expect(button).toHaveAccessibleName(/^$/);
  await expect(button).toMatchAriaSnapshot('- button /^$/', { timeout: 500 });
});
