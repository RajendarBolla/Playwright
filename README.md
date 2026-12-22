# Advanced Playwright Framework

This project demonstrates advanced Playwright topics using JavaScript:

- Role-based, test-id, and chained locators
- Auto-waiting and polling assertions
- Custom test fixtures and worker-scoped credentials
- Authentication with generated storage state
- APIRequestContext, request chaining, and a local API server
- Route interception, request validation, and response mocking
- Environment variables and project-specific configuration
- Chromium, Firefox, and WebKit projects
- Parallel execution, CI retries, and test isolation
- HTML, JUnit, and Allure reporting
- Screenshots, videos, and failure traces
- Environment and credential configuration

## Commands

```bash
npm test
npm run test:headed
npm run test:chromium
npm run test:api
```

## Environment variables

```bash
TEST_ENV=local
BASE_URL=https://www.saucedemo.com
SAUCE_USERNAME=visual_user
SAUCE_PASSWORD=secret_sauce
```

Use `QA_BASE_URL` or `STAGING_BASE_URL` with `TEST_ENV=qa` or
`TEST_ENV=staging`. Credentials should be supplied through environment
variables in CI.
