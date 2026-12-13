import { test, expect } from '@playwright/test';

test('GET /users returns the full user collection', async ({ playwright }) => {
  const request = await playwright.request.newContext();

  try {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/application\/json/i);

    const users: unknown = await response.json();

    expect(Array.isArray(users)).toBe(true);
    if (!Array.isArray(users)) {
      throw new Error('Expected the /users response body to be an array');
    }

    expect(users).toHaveLength(10);

    const ids: number[] = [];
    const requiredFields = [
      'id',
      'name',
      'username',
      'email',
      'address',
      'phone',
      'website',
      'company',
    ];

    for (const [index, user] of users.entries()) {
      expect(user, `User at index ${index} must not be null`).not.toBeNull();
      expect(typeof user, `User at index ${index} must be an object`).toBe('object');
      expect(Array.isArray(user), `User at index ${index} must not be an array`).toBe(false);

      for (const field of requiredFields) {
        expect(user, `User at index ${index} must contain ${field}`).toHaveProperty(field);
      }

      expect(typeof user.id, `User at index ${index} id must be numeric`).toBe('number');
      ids.push(user.id);

      for (const field of ['name', 'username', 'email', 'phone', 'website']) {
        expect(typeof user[field], `User at index ${index} ${field} must be a string`).toBe('string');
      }

      for (const field of ['address', 'company']) {
        expect(typeof user[field], `User at index ${index} ${field} must be an object`).toBe('object');
        expect(user[field], `User at index ${index} ${field} must not be null`).not.toBeNull();
        expect(Array.isArray(user[field]), `User at index ${index} ${field} must not be an array`).toBe(false);
      }
    }

    expect(new Set(ids).size).toBe(ids.length);
  } finally {
    await request.dispose();
  }
});
