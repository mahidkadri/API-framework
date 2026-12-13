
import { test, expect } from '@playwright/test';

test('Get all users', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users'
    );

    // Verify response status code
    expect(response.status()).toBe(200);

    // Get the response body
    const data = await response.json();

    // Verify response contains users
    expect(data.length).toBeGreaterThan(0);

});
