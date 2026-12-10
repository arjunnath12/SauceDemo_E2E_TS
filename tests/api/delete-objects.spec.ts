
import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL!;

test('DELETE - Delete an existing object', async ({ request }) => {

    // Step 1: Create an object
    const newObject = {
        name: 'Playwright Laptop',
        data: {
            year: 2025,
            price: 1500,
            color: 'Silver'
        }
    };

    const postResponse = await request.post(
        `${API_BASE_URL}/objects`,
        {
            data: newObject
        }
    );

    expect(postResponse.status()).toBe(200);

    const createdObject = await postResponse.json();

    // Get generated ID
    const objectId = createdObject.id;

    console.log('Created ID:', objectId);

    // Step 2: Send DELETE request
    const deleteResponse = await request.delete(
        `${API_BASE_URL}/objects/${objectId}`
    );

    // Step 3: Verify DELETE status
    expect(deleteResponse.status()).toBe(200);

    // Step 4: Print deletion response
    const deleteResponseBody = await deleteResponse.json();

    console.log('Delete Response:', deleteResponseBody);

    // Step 5: Verify object is deleted using GET
    const getResponse = await request.get(
        `${API_BASE_URL}/objects/${objectId}`
    );

    // Verify object no longer exists
    expect(getResponse.status()).toBe(404);

});
