
import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL!;

test('GET - Filter objects by ID using query parameter', async ({ request }) => {

    // Query parameter
    const response = await request.get(
        `${API_BASE_URL}/objects`,
        {
            params: {
                id: '7'
            }
        }
    );

    // Verify status code
    expect(response.status()).toBe(200);

    // Read JSON response
    const responseBody = await response.json();

    // Verify response is an array
    expect(Array.isArray(responseBody)).toBeTruthy();

    // Verify at least one object is returned
    expect(responseBody.length).toBeGreaterThan(0);

    // Verify requested object ID
    expect(responseBody[0].id).toBe('7');

    // Print response
    console.log('Filtered Objects:', responseBody);

});
