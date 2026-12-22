function getCredentials() {
  return {
    username: process.env.SAUCE_USERNAME || 'visual_user',
    password: process.env.SAUCE_PASSWORD || 'secret_sauce',
  };
}

module.exports = { getCredentials };
