import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import { Product } from '../models/Product';
import { BasePage } from './BasePage';

/** The details page of a single product. */
export class ProductPage extends BasePage {
  private readonly nameHeading: Locator;
  private readonly priceHeading: Locator;
  private readonly addToCartLink: Locator;

  constructor(page: Page, text: LocaleText) {
    super(page);
    this.nameHeading = page.getByRole('heading', { level: 2 });
    this.priceHeading = page.getByRole('heading', { level: 3 });
    this.addToCartLink = page.getByRole('link', { name: text.product.addToCart });
  }

  /** Waits for the details to load and returns the product shown. */
  async getProduct(): Promise<Product> {
    return Product.fromText(await this.nameHeading.innerText(), await this.priceHeading.innerText());
  }

  /** Adds the product to the cart. Returns the text of the alert the site answers with. */
  async addToCart(): Promise<string> {
    return this.getAlertMessage(() => this.addToCartLink.click());
  }
}
