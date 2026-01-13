import { test, expect, request } from "@playwright/test";

test("API Request Context Example", async () => {
    //create user via API request context
    const Response = await request.post('https://reqres.in/api/users', {data: {username: 'morpheus'}});
    const {token} = await Response.json();

    await context.addCookies([{ name: 'auth_token', value: token, domain: 'example.com', path: '/' }]);

  // 3. Verify UI
  await page.goto('/dashboard');
  await expect(page.locator('#user-name')).hasText('test_2026');
});