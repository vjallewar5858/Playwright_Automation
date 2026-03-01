const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductPage = require('../pages/ProductPage');
const testData = require('../test-data/testData');

test.describe('Product Page Tests', () => {
  let loginPage;
  let productPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    
    // Login before each test
    await loginPage.navigate();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
  });

  test('TC007 - Should display all products after login', async () => {
    const productCount = await productPage.getProductCount();
    expect(productCount).toBe(6); // Sauce Demo has 6 products
  });

  test('TC008 - Should add single product to cart', async () => {
    await productPage.addFirstProductToCart();
    
    const cartCount = await productPage.getCartItemCount();
    expect(cartCount).toBe('1');
  });

  test('TC009 - Should add multiple products to cart', async () => {
    await productPage.addMultipleProductsToCart(3);
    
    const cartCount = await productPage.getCartItemCount();
    expect(cartCount).toBe('3');
  });

  test('TC010 - Should sort products by name (A to Z)', async () => {
    await productPage.sortProducts('az');
    
    const productNames = await productPage.getAllProductNames();
    const sortedNames = [...productNames].sort();
    
    expect(productNames).toEqual(sortedNames);
  });

  test('TC011 - Should sort products by name (Z to A)', async () => {
    await productPage.sortProducts('za');
    
    const productNames = await productPage.getAllProductNames();
    const sortedNames = [...productNames].sort().reverse();
    
    expect(productNames).toEqual(sortedNames);
  });

  test('TC012 - Should sort products by price (Low to High)', async () => {
    await productPage.sortProducts('lohi');
    
    const prices = await productPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    
    expect(prices).toEqual(sortedPrices);
  });

  test('TC013 - Should sort products by price (High to Low)', async () => {
    await productPage.sortProducts('hilo');
    
    const prices = await productPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    
    expect(prices).toEqual(sortedPrices);
  });

  test('TC014 - Should add specific product by name', async () => {
    await productPage.addProductToCart(testData.products.backpack);
    
    const cartCount = await productPage.getCartItemCount();
    expect(cartCount).toBe('1');
  });

  test('TC015 - Should logout successfully', async ({ page }) => {
    await productPage.logout();
    
    // Verify redirected back to login page
    await expect(page).toHaveURL(testData.urls.baseUrl);
    
    // Verify login button is visible
    await expect(loginPage.loginButton).toBeVisible();
  });
});