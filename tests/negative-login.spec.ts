
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { testUsers } from '../utils/testData';

//import { test, expect } from '../fixtures/test-fixtures';


// test('Login should fail with invalid credentials', async ({loginPage}) => {

//     // Open website
//     await loginPage.goto();

//     // Enter invalid credentials
//     await loginPage.login('wrong_user','wrong_password');

//     // Verify error message
//     await expect(loginPage.errorMessage).toBeVisible();

//     await expect(loginPage.errorMessage).toContainText('Username and password do not match');

// });
test('Invalid login using JSON test data', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
        testUsers.invalidUser.username,
        testUsers.invalidUser.password
    );

    await expect(loginPage.errorMessage)
        .toBeVisible();

});