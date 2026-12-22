class ApiClient {
  constructor(request) {
    this.request = request;
  }

  async getUser(userId) {
    return this.getJson(`/users/${userId}`);
  }

  async getPostsByUser(userId) {
    return this.getJson(`/posts?userId=${userId}`);
  }

  async getJson(path) {
    const response = await this.request.get(path);

    if (!response.ok()) {
      throw new Error(
        `API request failed: ${response.status()} ${response.url()}`
      );
    }

    return response.json();
  }
}

module.exports = { ApiClient };
