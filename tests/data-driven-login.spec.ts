import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { testUsers } from '../utils/testData';

const loginData = [
    {
        username: testUsers.invalidUser.username,
        password: testUsers.invalidUser.password,
        scenario: 'Invalid username and password'
    },
    {
        username: testUsers.emptyUser.username,
        password: testUsers.emptyUser.password,
        scenario: 'Empty username'
    }
];

for (const data of loginData) {

    test(`Login validation - ${data.scenario}`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            data.username,
            data.password
        );

        await expect(loginPage.errorMessage)
            .toBeVisible();

    });
}