const { test, expect } = require('@playwright/test');

test('Mock and validate a network request', async ({ page }) => {
  await page.route('https://example.test/api/users', async (route) => {
    const request = route.request();

    if (request.method() === 'OPTIONS') {
      await route.fulfill({
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'content-type',
          'Access-Control-Allow-Methods': 'POST',
        },
      });
      return;
    }

    expect(request.method()).toBe('POST');
    expect(request.postDataJSON()).toEqual({
      name: 'John Doe',
    });

    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({ id: 1, name: 'John Doe' }),
    });
  });

  await page.setContent('<div>Network mock test</div>');

  const responseBody = await page.evaluate(async () => {
    const response = await fetch('https://example.test/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'John Doe' }),
    });

    return response.json();
  });

  expect(responseBody).toEqual({ id: 1, name: 'John Doe' });
});
