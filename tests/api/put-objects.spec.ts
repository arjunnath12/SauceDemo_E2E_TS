
import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL!;

test('PUT - Update an existing object', async ({ request }) => {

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

    // Step 2: Updated object data
    const updatedObject = {
        name: 'Updated Playwright Laptop',
        data: {
            year: 2026,
            price: 2000,
            color: 'Black'
        }
    };

    // Step 3: Send PUT request
    const putResponse = await request.put(
        `${API_BASE_URL}/objects/${objectId}`,
        {
            data: updatedObject
        }
    );

    // Step 4: Verify status code
    expect(putResponse.status()).toBe(200);

    // Step 5: Read response
    const responseBody = await putResponse.json();

    // Step 6: Verify updated data
    expect(responseBody.id).toBe(objectId);
    expect(responseBody.name).toBe(updatedObject.name);
    expect(responseBody.data.year).toBe(2026);
    expect(responseBody.data.price).toBe(2000);
    expect(responseBody.data.color).toBe('Black');

    console.log('Updated Object:', responseBody);

});
