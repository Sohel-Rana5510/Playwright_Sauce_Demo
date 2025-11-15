

const { test, expect } = require('@playwright/test');

test.describe('SauceDemo', () => {
 
  test('User logs in, adds product to cart, verifies name, logs out', async ({ page }) => {
    // Step 1: Login with valid credentials
    await page.goto('/');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.waitForTimeout(3000);
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.waitForTimeout(3000);
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL('/inventory.html');
    await page.waitForTimeout(4000);

    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    await expect(page.locator('[data-test="shopping-cart-link"]')).toContainText('1');
    await page.waitForTimeout(3000);

    // Step 3: Navigate to cart and verify product name
    await page.click('[data-test="shopping-cart-link"]');
    //await expect(page).toHaveURL('/cart.html');
    const productName = await page.locator('[data-test="inventory-item-name"]').textContent();
   // expect(productName).toBe('Sauce Labs Backpack'); 
    expect(productName).toBe('Sauce Labs Bolt T-Shirt'); 
   

    // Step 4: Logout
     await page.waitForTimeout(3000);
    await page.goto('/inventory.html'); 
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('/');
  });
});







