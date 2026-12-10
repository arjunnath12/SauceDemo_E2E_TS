
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../utils/testData';

test.describe('Negative Login Tests', () => {

    // Runs before every test
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    // Runs after every test
    test.afterEach(async ({}, testInfo) => {
        console.log(`Test: ${testInfo.title}`);
        console.log(`Status: ${testInfo.status}`);
    });

    // Negative login test
    test('Invalid login using JSON test data @regression', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login(
            testUsers.invalidUser.username,
            testUsers.invalidUser.password
        );

        await expect(loginPage.errorMessage).toBeVisible();

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');

    });

});
