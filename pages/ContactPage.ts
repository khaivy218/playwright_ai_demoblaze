import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import type { ContactMessage } from '../models/ContactMessage';
import { BasePage } from './BasePage';

/** The "New message" form, which opens as a dialog from the Contact link in the top menu. */
export class ContactPage extends BasePage {
  private readonly contactMenuLink: Locator;
  private readonly contactDialog: Locator;
  private readonly emailInput: Locator;
  private readonly nameInput: Locator;
  private readonly messageInput: Locator;
  private readonly sendButton: Locator;

  constructor(page: Page, text: LocaleText) {
    super(page);
    this.contactMenuLink = page.getByRole('link', { name: text.menu.contact, exact: true });
    this.contactDialog = page.getByRole('dialog', { name: text.contact.title });

    // The site's "Contact Email:" label points at the name input, so getByLabel is unreliable.
    // The inputs are matched by order inside the dialog: email, name, message.
    const inputs = this.contactDialog.getByRole('textbox');
    this.emailInput = inputs.nth(0);
    this.nameInput = inputs.nth(1);
    this.messageInput = inputs.nth(2);

    this.sendButton = this.contactDialog.getByRole('button', { name: text.contact.send });
  }

  async openContactForm(): Promise<void> {
    await this.contactMenuLink.click();
    await this.contactDialog.waitFor({ state: 'visible' });
  }

  async isContactFormDisplayed(): Promise<boolean> {
    return this.contactDialog.isVisible();
  }

  /**
   * Fills in and sends the open form. Returns the text of the alert the site answers with,
   * once the page has finished the reload that follows the alert.
   */
  async sendMessage(contactMessage: ContactMessage): Promise<string> {
    await this.emailInput.fill(contactMessage.email);
    await this.nameInput.fill(contactMessage.name);
    await this.messageInput.fill(contactMessage.message);

    const [alertMessage] = await Promise.all([
      this.getAlertMessage(() => this.sendButton.click()),
      this.page.waitForEvent('load'),
    ]);
    return alertMessage;
  }
}
