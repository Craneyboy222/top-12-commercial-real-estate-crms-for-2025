import { test, expect } from '@playwright/test';

test.describe('Database End-to-End Tests', () => {
  test('User can register, login, and add a CRM to bookmarks', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'newuser');
    await page.fill('#email', 'newuser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('text=Register');

    await page.goto('/login');
    await page.fill('#email', 'newuser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('text=Login');

    await expect(page).toHaveURL('/dashboard');

    await page.goto('/crms');
    await page.click('text=Add to Bookmarks');

    await page.goto('/bookmarks');
    const bookmarkList = await page.locator('.bookmark-item').count();
    expect(bookmarkList).toBeGreaterThan(0);
  });
});