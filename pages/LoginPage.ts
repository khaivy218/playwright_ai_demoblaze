import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import { BasePage } from './BasePage';

/** The "Log in" form, which opens as a dialog from the top menu. */
export class LoginPage extends BasePage {
  private readonly loginMenuLink: Locator;
  private readonly loginDialog: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page, text: LocaleText) {
    super(page);
    this.loginMenuLink = page.getByRole('link', { name: text.menu.login });
    this.loginDialog = page.getByRole('dialog', { name: text.login.title });

    // The site's labels are not linked to these inputs, so getByLabel cannot find them.
    // They are matched by order inside the dialog: username first, password second.
    const inputs = this.loginDialog.getByRole('textbox');
    this.usernameInput = inputs.nth(0);
    this.passwordInput = inputs.nth(1);

    this.submitButton = this.loginDialog.getByRole('button', { name: text.login.submit });
  }

  async openLoginForm(): Promise<void> {
    await this.loginMenuLink.click();
    await this.loginDialog.waitFor({ state: 'visible' });
  }

  /** Fills in and submits the form. The form must already be open. */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async isLoginFormDisplayed(): Promise<boolean> {
    return this.loginDialog.isVisible();
  }
}
