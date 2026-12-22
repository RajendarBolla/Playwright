const http = require('http');

function startApiServer() {
  const users = [{ id: 1, name: 'John Doe' }];
  const posts = [{ id: 1, userId: 1, title: 'First post' }];

  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    response.setHeader('Content-Type', 'application/json');

    if (url.pathname === '/users/1') {
      response.end(JSON.stringify(users[0]));
      return;
    }

    if (url.pathname === '/posts') {
      const userId = Number(url.searchParams.get('userId'));
      response.end(
        JSON.stringify(posts.filter((post) => post.userId === userId))
      );
      return;
    }

    response.statusCode = 404;
    response.end(JSON.stringify({ message: 'Not found' }));
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({
        server,
        baseURL: `http://127.0.0.1:${address.port}`,
      });
    });
  });
}

function closeApiServer(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

module.exports = { startApiServer, closeApiServer };
