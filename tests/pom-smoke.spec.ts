
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('Verify SauceDemo Page Objects', async ({ page }) => {

    // Create Page Objects
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Open website
    await loginPage.goto();

    // Step 2: Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Step 3: Verify inventory page
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    // Step 4: Verify product count
    const productCount = await inventoryPage.getProductCount();

    expect(productCount).toBe(6);

    // Step 5: Add product to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Step 6: Open cart
    await inventoryPage.openCart();

    // Step 7: Verify cart item count
    const cartCount = await cartPage.getCartItemCount();

    //expect(cartCount).toBe(1);

});
