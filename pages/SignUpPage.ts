import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import { BasePage } from './BasePage';

/** The "Sign up" form, which opens as a dialog from the top menu. */
export class SignUpPage extends BasePage {
  private readonly signUpMenuLink: Locator;
  private readonly signUpDialog: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page, text: LocaleText) {
    super(page);
    this.signUpMenuLink = page.getByRole('link', { name: text.menu.signUp });
    this.signUpDialog = page.getByRole('dialog', { name: text.signUp.title });
    this.usernameInput = this.signUpDialog.getByLabel(text.signUp.username);
    this.passwordInput = this.signUpDialog.getByLabel(text.signUp.password);
    this.submitButton = this.signUpDialog.getByRole('button', { name: text.signUp.submit });
  }

  async openSignUpForm(): Promise<void> {
    await this.signUpMenuLink.click();
    await this.signUpDialog.waitFor({ state: 'visible' });
  }

  /** Fills in and submits the open form. Returns the text of the alert the site answers with. */
  async signUp(username: string, password: string): Promise<string> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    return this.getAlertMessage(() => this.submitButton.click());
  }
}
