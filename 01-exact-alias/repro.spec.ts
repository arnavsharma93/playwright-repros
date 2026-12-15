import { test, expect } from '@playwright/test';
import { label } from '@ui';

test('load the exact alias', () => {
  expect(label).toBe('button');
});
