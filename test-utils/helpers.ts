export const createTestUser = async (email, password) => {
  // Function to create a test user in the database
};

export const loginTestUser = async (page, email, password) => {
  await page.goto('/login');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
};