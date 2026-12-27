import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import { BasePage } from './BasePage';

/** The top menu, shared by every page of the site. */
export class HeaderMenu extends BasePage {
  private readonly welcomeLink: Locator;
  private readonly cartLink: Locator;
  private readonly logoutLink: Locator;
  private readonly loginLink: Locator;
  private readonly signUpLink: Locator;

  constructor(page: Page, text: LocaleText) {
    super(page);
    this.welcomeLink = page.getByRole('link', { name: text.menu.welcome });
    // Exact, because product pages also have an "Add to cart" link.
    this.cartLink = page.getByRole('link', { name: text.menu.cart, exact: true });
    this.logoutLink = page.getByRole('link', { name: text.menu.logout });
    this.loginLink = page.getByRole('link', { name: text.menu.login });
    this.signUpLink = page.getByRole('link', { name: text.menu.signUp });
  }

  /** Waits for the greeting shown after login and returns it, e.g. "Welcome alice". */
  async getWelcomeMessage(): Promise<string> {
    return (await this.welcomeLink.innerText()).trim();
  }

  async isWelcomeMessageDisplayed(): Promise<boolean> {
    return this.welcomeLink.isVisible();
  }

  async isLoginDisplayed(): Promise<boolean> {
    return this.loginLink.isVisible();
  }

  async isSignUpDisplayed(): Promise<boolean> {
    return this.signUpLink.isVisible();
  }

  /** Logs out and waits for the home page the site then loads. */
  async logout(): Promise<void> {
    await Promise.all([this.page.waitForEvent('load'), this.logoutLink.click()]);
    // A new page always shows "Sign up" first and only swaps it for "Welcome" if the session
    // cookie exists. Waiting for the cookie to be gone keeps a failed logout from looking successful.
    await this.page.waitForFunction(() => !/(^|; )tokenp_=./.test(document.cookie));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
