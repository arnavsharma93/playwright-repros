const { test, expect } = require('@playwright/test');

test('distinguish an empty name from an omitted name', async ({ page }) => {
  await page.setContent('<button>Send</button>');
  const button = page.getByRole('button');
  await expect(button).toHaveAccessibleName('Send');
  await expect(button).not.toMatchAriaSnapshot('- button ""', { timeout: 500 });
});
