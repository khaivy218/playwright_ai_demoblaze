import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import type { OrderInfo } from '../models/OrderInfo';
import { BasePage } from './BasePage';

/** The "Place order" form, which opens as a dialog from the cart, and its confirmation popup. */
export class OrderPage extends BasePage {
  private readonly orderDialog: Locator;
  private readonly nameInput: Locator;
  private readonly countryInput: Locator;
  private readonly cityInput: Locator;
  private readonly creditCardInput: Locator;
  private readonly monthInput: Locator;
  private readonly yearInput: Locator;
  private readonly purchaseButton: Locator;
  private readonly confirmationHeading: Locator;
  private readonly confirmationDetails: Locator;

  constructor(
    page: Page,
    private readonly text: LocaleText,
  ) {
    super(page);
    this.orderDialog = page.getByRole('dialog', { name: text.order.title });
    this.nameInput = this.orderDialog.getByLabel(text.order.name);
    this.countryInput = this.orderDialog.getByLabel(text.order.country);
    this.cityInput = this.orderDialog.getByLabel(text.order.city);
    this.creditCardInput = this.orderDialog.getByLabel(text.order.creditCard);
    this.monthInput = this.orderDialog.getByLabel(text.order.month);
    this.yearInput = this.orderDialog.getByLabel(text.order.year);
    this.purchaseButton = this.orderDialog.getByRole('button', { name: text.order.purchase });
    this.confirmationHeading = page.getByRole('heading', { name: text.order.successMessage });
    this.confirmationDetails = page.getByText(text.order.amount);
  }

  /** Fills in and submits the open form. */
  async purchase(info: OrderInfo): Promise<void> {
    await this.nameInput.fill(info.name);
    await this.countryInput.fill(info.country);
    await this.cityInput.fill(info.city);
    await this.creditCardInput.fill(info.creditCard);
    await this.monthInput.fill(info.month);
    await this.yearInput.fill(info.year);
    await this.purchaseButton.click();
  }

  async isConfirmationDisplayed(): Promise<boolean> {
    return this.confirmationHeading.isVisible();
  }

  /** Returns the amount in the confirmation popup, e.g. 1960 from "Amount: 1960 USD". */
  async getConfirmedAmount(): Promise<number> {
    const details = await this.confirmationDetails.innerText();
    return Number.parseInt(details.split(this.text.order.amount)[1], 10);
  }
}
