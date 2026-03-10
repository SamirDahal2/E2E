import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173'; // Your frontend URL

test.describe('E2E Tests for Dog App', () => {
  // Test 3: Image loads on page load
  test('should load a dog image when page loads', async ({ page }) => {
    const responsePromise = page.waitForResponse('**/api/dogs/random');
    await page.goto(BASE_URL);
    await responsePromise;

    const imgSrc = await page.getAttribute('img', 'src');
    expect(imgSrc).toBeDefined();
    expect(imgSrc).toMatch(/^https:\/\//);
  });

  // Test 4: Image loads on button click
  test('should load a new dog image when button is clicked', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForResponse('**/api/dogs/random');

    // Updated button selector
    const button = page.locator('.fetch-button');
    await expect(button).toBeVisible();

    const responsePromise = page.waitForResponse('**/api/dogs/random');
    await button.click();
    await responsePromise;

    const imgSrc = await page.getAttribute('img', 'src');
    expect(imgSrc).toBeDefined();
    expect(imgSrc).toMatch(/^https:\/\//);
  });

  // Test 5: Error handling when API call fails
  test('should display an error message when API call fails', async ({ page }) => {
    await page.route('**/api/dogs/random', route => route.abort());

    await page.goto(BASE_URL);

    // Correct error selector based on your HTML
    const errorElement = page.locator('.error');
    await expect(errorElement).toBeVisible({ timeout: 5000 });
    await expect(errorElement).toHaveText(/error/i);
  });
});