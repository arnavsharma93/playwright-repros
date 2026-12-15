const { test } = require('@playwright/test');

test('log decoded text', async () => {
  console.log('sample\uFFFFend');
});
