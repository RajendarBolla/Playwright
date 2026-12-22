const { test, expect, request } = require('@playwright/test');
const { ApiClient } = require('../api/ApiClient');
const { startApiServer, closeApiServer } = require('../api/TestServer');

test('API request context supports chained requests', async () => {
  const { server, baseURL } = await startApiServer();
  const apiContext = await request.newContext({ baseURL });

  try {
    const apiClient = new ApiClient(apiContext);
    const user = await apiClient.getUser(1);
    const posts = await apiClient.getPostsByUser(user.id);

    expect(user.name).toBe('John Doe');
    expect(posts).toHaveLength(1);
    expect(posts[0].title).toBe('First post');
  } finally {
    await apiContext.dispose();
    await closeApiServer(server);
  }
});
