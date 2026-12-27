import type { Page } from '@playwright/test';

/** Shared behaviour for every page object. */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Opens a path relative to `baseURL` in playwright.config.ts. */
  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /** Runs an action that opens a browser alert, accepts the alert and returns its text. */
  protected async getAlertMessage(action: () => Promise<void>): Promise<string> {
    // Listening starts before the action: an open alert blocks the page until it is accepted.
    const alertMessage = this.page.waitForEvent('dialog').then(async (dialog) => {
      const message = dialog.message();
      await dialog.accept();
      return message;
    });
    const [message] = await Promise.all([alertMessage, action()]);
    return message;
  }
}
