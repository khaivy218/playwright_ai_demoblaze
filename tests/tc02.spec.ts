import { test, expect } from '../fixtures';

test.describe('TC02', () => {
  // Precondition: a new account. Every run creates a real one, and the site cannot delete it.
  test.beforeEach(async ({ signUpPage, newUser, text }) => {
    await signUpPage.goto();
    await signUpPage.openSignUpForm();
    const message = await signUpPage.signUp(newUser.username, newUser.password);
    expect(message).toBe(text.signUp.successMessage);
  });

  test('sends a message both logged in and logged out', async ({
    loginPage,
    headerMenu,
    contactPage,
    newUser,
    contactMessage,
    text,
  }) => {
    await test.step('Step 1: Log in - "Welcome [username]" appears', async () => {
      await loginPage.openLoginForm();
      await loginPage.login(newUser.username, newUser.password);
      expect(await headerMenu.getWelcomeMessage()).toBe(
        `${text.menu.welcome} ${newUser.username}`,
      );
    });

    await test.step('Step 2: Select Contact - the "New message" popup appears', async () => {
      await contactPage.openContactForm();
      expect(await contactPage.isContactFormDisplayed()).toBe(true);
    });

    await test.step('Step 3: Send a message - "Thanks for the message!!" appears', async () => {
      expect(await contactPage.sendMessage(contactMessage)).toBe(text.contact.successMessage);
    });

    await test.step('Step 4: Log out - Welcome disappears and Sign up appears', async () => {
      await headerMenu.logout();
      await expect.poll(() => headerMenu.isSignUpDisplayed()).toBe(true);
      expect(await headerMenu.isWelcomeMessageDisplayed()).toBe(false);
    });

    await test.step('Step 5: Select Contact - the "New message" popup appears', async () => {
      await contactPage.openContactForm();
      expect(await contactPage.isContactFormDisplayed()).toBe(true);
    });

    await test.step('Step 6: Send a message - "Thanks for the message!!" appears', async () => {
      expect(await contactPage.sendMessage(contactMessage)).toBe(text.contact.successMessage);
    });
  });
});
