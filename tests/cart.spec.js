const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const testData = require('../test-data/testData');

test.describe('Shopping Cart Tests', () => {
  let loginPage;
  let productPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    
    // Login and navigate to products
    await loginPage.navigate();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
  });

  test('TC016 - Should navigate to cart page', async ({ page }) => {
    await productPage.goToCart();
    
    await expect(page).toHaveURL(/.*cart.html/);
  });

  test('TC017 - Should show added product in cart', async () => {
    // Add product
    await productPage.addProductToCart(testData.products.backpack);
    
    // Go to cart
    await productPage.goToCart();
    
    // Verify product is in cart
    const cartItems = await cartPage.getCartItemNames();
    expect(cartItems).toContain(testData.products.backpack);
  });

  test('TC018 - Should show correct count of items in cart', async () => {
    // Add 3 products
    await productPage.addMultipleProductsToCart(3);
    
    // Go to cart
    await productPage.goToCart();
    
    // Verify count
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(3);
  });

  test('TC019 - Should remove item from cart', async () => {
    // Add product
    await productPage.addProductToCart(testData.products.backpack);
    await productPage.goToCart();
    
    // Remove product
    await cartPage.removeItem(testData.products.backpack);
    
    // Verify cart is empty
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBeTruthy();
  });

  test('TC020 - Should continue shopping from cart', async ({ page }) => {
    await productPage.goToCart();
    await cartPage.continueShopping();
    
    // Verify back on products page
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('TC021 - Should navigate to checkout', async ({ page }) => {
    // Add product first
    await productPage.addFirstProductToCart();
    await productPage.goToCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    // Verify on checkout page
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('TC022 - Should remove all items from cart', async () => {
    // Add multiple products
    await productPage.addMultipleProductsToCart(3);
    await productPage.goToCart();
    
    // Remove all
    await cartPage.removeAllItems();
    
    // Verify cart is empty
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBeTruthy();
  });
});