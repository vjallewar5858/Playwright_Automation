class ProductPage {
  constructor(page) {
    this.page = page;
    
    // Locators
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.addToCartButtons = page.locator('.btn_inventory');
    this.removeButtons = page.locator('button[class*="btn_secondary"]');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('.product_sort_container');
    this.inventoryItemName = page.locator('.inventory_item_name');
    this.inventoryItemPrice = page.locator('.inventory_item_price');
    this.hamburgerMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  async getProductCount() {
    return await this.inventoryItems.count();
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    await product.locator('.btn_inventory').click();
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async addMultipleProductsToCart(count) {
    for (let i = 0; i < count; i++) {
      await this.addToCartButtons.nth(i).click();
    }
  }

  async getCartItemCount() {
    try {
      return await this.shoppingCartBadge.textContent();
    } catch {
      return '0';
    }
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }

  async sortProducts(option) {
    // Options: 'az', 'za', 'lohi', 'hilo'
    await this.sortDropdown.selectOption(option);
  }

  async getAllProductNames() {
    return await this.inventoryItemName.allTextContents();
  }

  async getAllProductPrices() {
    const pricesText = await this.inventoryItemPrice.allTextContents();
    return pricesText.map(price => parseFloat(price.replace('$', '')));
  }

  async logout() {
    await this.hamburgerMenu.click();
    await this.logoutLink.click();
  }
}

module.exports = ProductPage;