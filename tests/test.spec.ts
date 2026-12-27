import { test, expect } from '../fixtures';

test.describe('Login', () => {
  test('opens the login form from the menu', async ({ loginPage }) => {
    await loginPage.goto();
    expect(await loginPage.isLoginFormDisplayed()).toBe(false);

    await loginPage.openLoginForm();

    expect(await loginPage.isLoginFormDisplayed()).toBe(true);
  });
});
