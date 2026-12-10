
import { test, expect } from '@playwright/test';

test('GET objects API test', async ({ request }) => {

    const response = await request.get('https://api.restful-api.dev/objects');

    expect(response.status()).toBe(200);

    const data = await response.json();

    console.log(data);

});
