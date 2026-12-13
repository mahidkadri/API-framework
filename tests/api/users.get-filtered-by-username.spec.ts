import { test, expect } from '@playwright/test';

test('GET /users filters users by username', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users', {
    params: { username: 'Bret' },
  });

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/application\/json/i);

  const users: unknown = await response.json();

  expect(Array.isArray(users)).toBe(true);
  if (!Array.isArray(users)) {
    throw new Error('Expected the /users response body to be an array');
  }

  expect(users).toHaveLength(1);
  expect(users[0]).toMatchObject({
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
  });

  for (const user of users) {
    expect(user.username).toBe('Bret');
  }
});
