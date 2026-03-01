const { test, expect } = require('@playwright/test');

test('Assertion Demo', async ({ page }) => {
    // Navigate to the page
    await page.goto('https://kitchen.applitools.com/');
    
    // Wait for page to load
    await page.waitForLoadState('domcontentloaded');
    
    // Assertions examples:
    
    // 1. Check page title
    await expect(page).toHaveTitle(/Kitchen/);
    
    // 2. Check URL
    await expect(page).toHaveURL('https://kitchen.applitools.com/');
    
    // 3. Check if element is visible
    await expect(page.locator('h1')).toBeVisible();
    
    // 4. Check text content (contains)
    await expect(page.locator('h1')).toContainText('Kitchen');
    
    // 5. Check exact text
    // await expect(page.locator('h1')).toHaveText('The Kitchen');
    
    // 6. Check element count
    // await expect(page.locator('div')).toHaveCount(5);
    
    // 7. Check if element is enabled
    // await expect(page.locator('button')).toBeEnabled();
    
    // 8. Check if element is disabled
    // await expect(page.locator('button')).toBeDisabled();
    
    // 9. Check if checkbox is checked
    // await expect(page.locator('#checkbox')).toBeChecked();
    
    // 10. Check attribute value
    // await expect(page.locator('a')).toHaveAttribute('href', '/login');
    
    // 11. Check CSS class
    // await expect(page.locator('.container')).toHaveClass('active');
    
    // 12. Check input value
    // await expect(page.locator('input')).toHaveValue('test');
    
    await page.pause();
});

test('Multiple Assertions Example', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // Title assertion
    await expect(page).toHaveTitle(/Playwright/);
    
    // URL assertion
    await expect(page).toHaveURL(/playwright.dev/);
    
    // Element visibility
    await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    
    // Multiple elements count
    const links = page.locator('a');
    await expect(links).toHaveCount(await links.count());
});

test('Soft Assertions Example', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    // Soft assertions continue even if they fail
    await expect.soft(page).toHaveTitle(/Playwright/);
    await expect.soft(page.locator('h1')).toContainText('Playwright');
    
    // This will still run even if above soft assertions fail
    await expect(page).toHaveURL(/playwright.dev/);
});