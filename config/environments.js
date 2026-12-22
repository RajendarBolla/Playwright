const environments = {
  local: 'https://www.saucedemo.com',
  qa: process.env.QA_BASE_URL,
  staging: process.env.STAGING_BASE_URL,
};

function getEnvironment() {
  const environmentName = process.env.TEST_ENV || 'local';
  const configuredBaseURL =
    process.env.BASE_URL || environments[environmentName];

  if (!configuredBaseURL) {
    throw new Error(
      `No base URL configured for environment "${environmentName}".`
    );
  }

  return {
    name: environmentName,
    baseURL: configuredBaseURL,
  };
}

module.exports = { getEnvironment };
