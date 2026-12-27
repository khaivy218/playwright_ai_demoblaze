import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import { Product } from '../models/Product';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly columnHeaders: Locator;
  private readonly productRows: Locator;
  private readonly totalHeading: Locator;
  private readonly placeOrderButton: Locator;

  constructor(
    page: Page,
    private readonly text: LocaleText,
  ) {
    super(page);
    this.columnHeaders = page.getByRole('columnheader');
    // Only product rows have a Delete link; the header row does not.
    this.productRows = page
      .getByRole('row')
      .filter({ has: page.getByRole('link', { name: text.cart.delete }) });
    this.totalHeading = page.getByRole('heading', { level: 3 });
    this.placeOrderButton = page.getByRole('button', { name: text.cart.placeOrder });
  }

  /**
   * Returns the products in the cart right now. The site adds rows one at a time in no fixed
   * order, so poll this method until it shows the expected products.
   */
  async getProducts(): Promise<Product[]> {
    const headers = (await this.columnHeaders.allInnerTexts()).map((header) => header.trim());
    const nameColumn = headers.indexOf(this.text.cart.titleColumn);
    const priceColumn = headers.indexOf(this.text.cart.priceColumn);

    const products: Product[] = [];
    for (const row of await this.productRows.all()) {
      const cells = await row.getByRole('cell').allInnerTexts();
      products.push(new Product(cells[nameColumn].trim(), Number(cells[priceColumn])));
    }
    return products;
  }

  /** Returns the total on screen. It grows with each row, so read it once every row is shown. */
  async getTotal(): Promise<number> {
    return Number(await this.totalHeading.innerText());
  }

  async openOrderForm(): Promise<void> {
    await this.placeOrderButton.click();
  }
}
