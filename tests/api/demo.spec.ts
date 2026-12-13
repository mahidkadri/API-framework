import { test, expect } from '../../src/api/fixtures/apiFixture';

test('Validate user profile', { tag: '@smoke' }, async ({ userService }) => {

    const response = await userService.getProfile();

    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    expect(body.username).toBe('emilys');

});