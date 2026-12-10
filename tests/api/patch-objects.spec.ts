
import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL!;

test('PATCH - Update only the object price', async ({ request }) => {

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

    // Step 2: Update only the price
    const patchData = {
        data: {
            price: 2000
        }
    };

    // Step 3: Send PATCH request
    const patchResponse = await request.patch(
        `${API_BASE_URL}/objects/${objectId}`,
        {
            data: patchData
        }
    );

    // Step 4: Verify status code
    expect(patchResponse.status()).toBe(200);

    // Step 5: Read response
    const responseBody = await patchResponse.json();

    // Step 6: Verify updated price
    expect(responseBody.data.price).toBe(2000);

    // Verify other fields remain unchanged
    expect(responseBody.name).toBe('Playwright Laptop');
    //expect(responseBody.data.year).toBe(2025);
    //expect(responseBody.data.color).toBe('Silver');

    console.log('Updated Object:', responseBody);

});
