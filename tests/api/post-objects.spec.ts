
import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL!;

test('POST - Create a new object', async ({ request }) => {

    // Request body
    const newObject = {
        name: 'Playwright Automation Laptop',
        data: {
            year: 2025,
            price: 1500,
            color: 'Silver'
        }
    };

    // Send POST request
    const response = await request.post(
        `${API_BASE_URL}/objects`,
        {
            data: newObject
        }
    );

    // Verify status code
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseBody = await response.json();

    // Verify generated ID
    expect(responseBody.id).toBeTruthy();

    // Verify object name
    expect(responseBody.name).toBe(newObject.name);

    // Verify object data
    expect(responseBody.data.year).toBe(2025);
    expect(responseBody.data.price).toBe(1500);
    expect(responseBody.data.color).toBe('Silver');

    // Print created object
    console.log('Created Object:', responseBody);

});
