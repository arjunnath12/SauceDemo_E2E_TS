
import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL!;

test('GET - Retrieve one object by ID @api ', async ({ request }) => {

    // Object ID
    const objectId = 7;

    // Send GET request
    const response = await request.get(
        `${API_BASE_URL}/objects/${objectId}`
    );

    // Verify status code
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseBody = await response.json();

    // Verify object ID
    expect(responseBody.id).toBe(String(objectId));

    // Verify object name
    expect(responseBody.name).toBe('Apple MacBook Pro 16');

    // Print response
    console.log(responseBody);

});


test('GET - Retrieve object with invalid ID @api ', async ({ request }) => {

    const invalidId = 'invalid-object-id';

    const response = await request.get(
        `${API_BASE_URL}/objects/${invalidId}`
    );

    // Verify not found
    expect(response.status()).toBe(404);

    console.log('Status:', response.status());

});