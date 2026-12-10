
import { test, expect } from '../fixtures/test-fixtures';

test.describe('SauceDemo Checkout Tests', () => {

    // Runs once before all tests in this group
    test.beforeAll(async () => {
        console.log('Starting Checkout Test Suite');
    });

    // Runs before every test
    test.beforeEach(async () => {
        console.log('Preparing checkout test');
    });

    // Runs after every test
    test.afterEach(async ({}, testInfo) => {
        console.log(`Test: ${testInfo.title}`);
        console.log(`Status: ${testInfo.status}`);
    });

    // Runs once after all tests in this group
    test.afterAll(async () => {
        console.log('Checkout Test Suite Completed');
    });

    test('Complete SauceDemo checkout successfully @smoke @ui', async ({
        loggedIn,
        inventoryPage,
        cartPage,
        checkoutPage,
        overviewPage
    }) => {

        // Verify inventory page
        await expect(inventoryPage.pageTitle).toHaveText('Products');

        // Verify product count
        const productCount = await inventoryPage.getProductCount();
        expect(productCount).toBe(6);

        // Add product to cart
        await inventoryPage.addProductToCart('Sauce Labs Backpack');

        // Open cart
        await inventoryPage.openCart();

        // Verify cart
        const cartCount = await cartPage.getCartItemCount();
        await expect(cartPage.cartItems).toHaveCount(1);

        // Click checkout
        await cartPage.clickCheckout();

        // Enter customer information
        await checkoutPage.enterCheckoutInformation(
            'Arjun',
            'Nath',
            '670101'
        );

        // Verify order total
        await expect(overviewPage.itemTotal).toHaveText('Item total: $29.99');
        await expect(overviewPage.tax).toHaveText('Tax: $2.40');
        await expect(overviewPage.total).toHaveText('Total: $32.39');

        // Finish order
        await overviewPage.finishOrder();

        // Verify order confirmation
        await expect(overviewPage.confirmationMessage)
            .toHaveText('Thank you for your order!');

    });

    test('Checkout should show error when first name is missing @regression @ui', async ({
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
        await expect(checkoutPage.errorMessage)
            .toContainText('First Name is required');

    });

});
