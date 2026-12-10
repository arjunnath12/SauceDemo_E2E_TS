
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OverviewPage } from '../pages/OverviewPage';



type MyFixtures = {

    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    overviewPage: OverviewPage;

    loggedIn: void;
    failureScreenshot: void;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {

        await use(new LoginPage(page));
    },

    inventoryPage: async ({ page }, use) => {

        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {

        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {

        await use(new CheckoutPage(page));
    },

    overviewPage: async ({ page }, use) => {


        await use(new OverviewPage(page));
    },

    loggedIn: async ({ loginPage }, use) => {
        const username = process.env.SAUCE_USERNAME!;
        const password = process.env.SAUCE_PASSWORD!;

        

        await loginPage.goto();

        //await loginPage.login('standard_user', 'secret_sauce');
        await loginPage.login(username, password);
        await use();
    },







});

export { expect };
