export class Product {
  constructor(
    readonly name: string,
    readonly price: number,
  ) {}

  /** Builds a product from text shown on the site, e.g. "Nexus 6" and "$650 *includes tax". */
  static fromText(name: string, priceText: string): Product {
    const amount = priceText.match(/\$(\d+(?:\.\d+)?)/)?.[1];
    return new Product(name.trim(), Number(amount));
  }
}
