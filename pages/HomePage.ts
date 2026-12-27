import type { Locator, Page } from '@playwright/test';
import type { LocaleText } from '../locales';
import { Product } from '../models/Product';
import { BasePage } from './BasePage';

export type Category = 'phones' | 'laptops' | 'monitors';

/** Category ids the site sends to its API. */
const CATEGORY_IDS: Record<Category, string> = {
  phones: 'phone',
  laptops: 'notebook',
  monitors: 'monitor',
};

type CategoryResponse = {
  Items: { title: string; price: number }[];
};

export class HomePage extends BasePage {
  private readonly categoryLinks: Record<Category, Locator>;
  private readonly productTitles: Locator;
  private readonly productPrices: Locator;

  constructor(page: Page, text: LocaleText) {
    super(page);
    this.categoryLinks = {
      phones: page.getByRole('link', { name: text.categories.phones, exact: true }),
      laptops: page.getByRole('link', { name: text.categories.laptops, exact: true }),
      monitors: page.getByRole('link', { name: text.categories.monitors, exact: true }),
    };
    // The footer also has level 4 headings, but only product titles contain a link.
    this.productTitles = page
      .getByRole('heading', { level: 4 })
      .filter({ has: page.getByRole('link') });
    this.productPrices = page.getByRole('heading', { level: 5 }).filter({ hasText: /^\s*\$\d/ });
  }

  /** Selects Phones and returns the products the server sent for it. */
  async selectPhones(): Promise<Product[]> {
    return this.selectCategory('phones');
  }

  /** Selects Laptops and returns the products the server sent for it. */
  async selectLaptops(): Promise<Product[]> {
    return this.selectCategory('laptops');
  }

  /**
   * Returns the products on screen right now. The list is redrawn shortly after a category
   * is selected, so poll this method until it shows the expected products.
   */
  async getDisplayedProducts(): Promise<Product[]> {
    const names = await this.productTitles.allInnerTexts();
    const prices = await this.productPrices.allInnerTexts();
    return names.map((name, index) => Product.fromText(name, prices[index] ?? ''));
  }

  async openProduct(product: Product): Promise<void> {
    await this.productTitles.getByRole('link', { name: product.name, exact: true }).click();
  }

  /** Selects any category and returns the products the server sent for it. */
  async selectCategory(category: Category): Promise<Product[]> {
    // The site appends the initial list whenever it arrives. Selecting a category before that
    // would leave both lists on screen.
    await this.productTitles.first().waitFor();

    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().endsWith('/bycat') &&
        response.request().method() === 'POST' &&
        response.request().postDataJSON()?.cat === CATEGORY_IDS[category],
    );
    await this.categoryLinks[category].click();
    const body = (await (await responsePromise).json()) as CategoryResponse;
    return body.Items.map((item) => new Product(item.title.trim(), Number(item.price)));
  }
}
