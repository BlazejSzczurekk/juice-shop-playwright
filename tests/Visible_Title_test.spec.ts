import {test, expect} from '@playwright/test'

test('strona główna OWASP Juice Shop ładuje się poprawnie', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/OWASP Juice Shop/);
});