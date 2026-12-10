
import { test, expect } from '../fixtures/test-fixtures';

test('Complete SauceDemo checkout successfully', async ({
    loggedIn,
    inventoryPage,
    cartPage,
    checkoutPage,
    overviewPage
}) => {

    // Step 1: Verify inventory page
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    // Step 2: Verify product count
    const productCount = await inventoryPage.getProductCount();

    expect(productCount).toBe(6);

    // Step 3: Add product to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Step 4: Open cart
    await inventoryPage.openCart();

    // Step 5: Verify cart
    const cartCount = await cartPage.getCartItemCount();

    //expect(cartCount).toBe(1);

    // Step 6: Click checkout
    await cartPage.clickCheckout();

    // Step 7: Enter customer information
    await checkoutPage.enterCheckoutInformation(
        'Arjun',
        'Nath',
        '670101'
    );

    // Step 8: Verify order total
    await expect(overviewPage.itemTotal).toHaveText('Item total: $29.99');

    await expect(overviewPage.tax).toHaveText('Tax: $2.40');

    await expect(overviewPage.total).toHaveText('Total: $32.39');

    // Step 9: Finish order
    await overviewPage.finishOrder();

    // Step 10: Verify order confirmation
    await expect(overviewPage.confirmationMessage).toHaveText('Thank you for your order!');

});


test('Checkout should show error when first name is missing', async ({
    loggedIn,
    inventoryPage,
    cartPage,
    checkoutPage
}) => {

    // Add product
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Open cart
    await inventoryPage.openCart();

    // Go to checkout
    await cartPage.clickCheckout();

    // Enter incomplete information
    await checkoutPage.enterCheckoutInformation(
        '',
        'Nath',
        '670101'
    );

    // Verify validation message
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');

});
