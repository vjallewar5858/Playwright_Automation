class Helpers {
  /**
   * Wait for element and get text
   */
  async getElementText(page, selector) {
    await page.waitForSelector(selector);
    return await page.locator(selector).textContent();
  }

  /**
   * Take screenshot with timestamp
   */
  async takeScreenshot(page, name) {
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    await page.screenshot({ 
      path: `screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for page load
   */
  async waitForPageLoad(page) {
    await page.waitForLoadState('networkidle');
  }

  /**
   * Generate random email
   */
  generateRandomEmail() {
    const timestamp = Date.now();
    return `testuser${timestamp}@example.com`;
  }

  /**
   * Format currency - removes $ and converts to number
   */
  parseCurrency(priceString) {
    return parseFloat(priceString.replace('$', ''));
  }

  /**
   * Wait for specific time (use sparingly!)
   */
  async wait(milliseconds) {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }
}

module.exports = new Helpers();