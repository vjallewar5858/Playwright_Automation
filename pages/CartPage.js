class CartPage {
  constructor(page) {
    this.page = page;
    
    // Locators
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.removeButtons = page.locator('button[class*="cart_button"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.pageTitle = page.locator('.title');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  async removeItem(productName) {
    const item = this.page.locator('.cart_item', { hasText: productName });
    await item.locator('button').click();
  }

  async removeAllItems() {
    const count = await this.getCartItemCount();
    for (let i = 0; i < count; i++) {
      await this.removeButtons.first().click();
    }
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async isCartEmpty() {
    const count = await this.getCartItemCount();
    return count === 0;
  }
}

module.exports = CartPage;