import { test, expect } from '@playwright/test';

test.describe('User Dashboard End-to-End Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('View User Bookmarks', async ({ page }) => {
    await page.goto('/dashboard/bookmarks');
    const bookmarks = await page.locator('.bookmark-item');
    await expect(bookmarks).toHaveCount(3); // Assuming 3 bookmarks for the test
  });

  test('Submit a Review', async ({ page }) => {
    await page.goto('/crms/1');
    await page.fill('#review-text', 'Great CRM with excellent features!');
    await page.selectOption('#review-rating', '5');
    await page.click('button[type="submit"]');
    const review = await page.locator('.review-item').first();
    await expect(review).toContainText('Great CRM with excellent features!');
  });
});