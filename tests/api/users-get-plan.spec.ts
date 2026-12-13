import { test, expect } from '@playwright/test';

test('GET /users returns the expected known user fields', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');

  expect(response.status()).toBe(200);

  const users: unknown = await response.json();

  expect(Array.isArray(users)).toBe(true);

  const user = (users as Array<{
    id: number;
    name: string;
    username: string;
    email: string;
    address: { city: string };
    company: { name: string };
  }>).find((record) => record.id === 1);

  expect(user).toBeDefined();
  expect(user).toMatchObject({
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: { city: 'Gwenborough' },
    company: { name: 'Romaguera-Crona' },
  });
});
