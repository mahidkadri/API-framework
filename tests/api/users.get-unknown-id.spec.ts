import { test, expect } from '@playwright/test';

test.describe('User GET endpoints', () => {
    test('Get unknown user', async ({ request }) => {

        // 1. Send a GET request for an unknown user ID.
        const response = await request.get('https://jsonplaceholder.typicode.com/users/999');

        // 2. Verify the endpoint responds with HTTP 404.
        expect(response.status()).toBe(404);

    });
});