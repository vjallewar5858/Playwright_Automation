const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductPage = require('../pages/ProductPage');
const testData = require('../test-data/testData');

test.describe('Login Functionality Tests', () => {
  let loginPage;
  let productPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    await loginPage.navigate();
  });

  test('TC001 - Should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    
    // Verify redirected to products page
    await expect(page).toHaveURL(/.*inventory.html/);
    
    // Verify products page title
    const title = await productPage.getPageTitle();
    expect(title).toBe('Products');
    
    // Verify products are displayed
    const productCount = await productPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('TC002 - Should show error with invalid username', async () => {
    await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);
    
    // Verify error message is displayed
    const isErrorVisible = await loginPage.isErrorDisplayed();
    expect(isErrorVisible).toBeTruthy();
    
    // Verify error message text
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username and password do not match');
  });

  test('TC003 - Should show error when username is empty', async () => {
    await loginPage.login('', testData.validUser.password);
    
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username is required');
  });

  test('TC004 - Should show error when password is empty', async () => {
    await loginPage.login(testData.validUser.username, '');
    
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Password is required');
  });

  test('TC005 - Should show error for locked out user', async () => {
    await loginPage.login(testData.lockedUser.username, testData.lockedUser.password);
    
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Sorry, this user has been locked out');
  });

  test('TC006 - Should clear error message when clicked', async () => {
    await loginPage.login('', '');
    
    // Error should be visible
    let isErrorVisible = await loginPage.isErrorDisplayed();
    expect(isErrorVisible).toBeTruthy();
    
    // Clear error
    await loginPage.clearError();
    
    // Error should not be visible
    isErrorVisible = await loginPage.isErrorDisplayed();
    expect(isErrorVisible).toBeFalsy();
  });
});