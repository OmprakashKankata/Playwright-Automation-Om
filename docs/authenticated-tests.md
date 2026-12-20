# Authenticated Playwright tests

Set `AMAZON_EMAIL` and `AMAZON_PASSWORD` in `.env` or the test environment, then run:

```sh
npm run test:authenticated
```

The `auth-setup` project signs in through the browser UI, verifies the account greeting, and saves Playwright storage state to `playwright/.auth/amazon-user.json`. That directory is git-ignored. Authenticated specs must be placed under `tests/api` and use the `*.auth.spec.js` filename pattern; they receive the saved state through the `page` fixture. The setup runs again for each authenticated test run and removes any previous state before attempting login.

Amazon may require CAPTCHA, MFA, or another verification step. In that case setup fails without saving state; it does not bypass the challenge.
