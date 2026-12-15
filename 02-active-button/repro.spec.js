const { test, expect } = require('@playwright/test');

test('check the active button', async ({ page }) => {
  await page.setContent('<button>Save</button><button>Cancel</button>');
  const save = page.getByRole('button', { name: 'Save' });
  await page.getByRole('button', { name: 'Cancel' }).focus();
  await expect(save).not.toBeFocused();
  await expect(save).not.toMatchAriaSnapshot('- button "Save" [active]', { timeout: 500 });
});
