import { test, expect } from '../fixtures';

test.describe('TC03', () => {
  test('a guest can buy 3 random products from a random category', async ({
    headerMenu,
    homePage,
    productPage,
    cartPage,
    orderPage,
    orderInfo,
    pickRandom,
    text,
  }) => {
    // Long flow against the live site; the default 30 seconds leaves too little margin.
    test.setTimeout(120_000);

    // Picked up front so the step names show which category this run used.
    const category = pickRandom(['phones', 'laptops', 'monitors'] as const);
    const categoryName = text.categories[category];

    await test.step('Step 1: Open the site without logging in - Log in and Sign up are shown', async () => {
      await homePage.goto();
      await expect.poll(() => headerMenu.isLoginDisplayed()).toBe(true);
      await expect.poll(() => headerMenu.isSignUpDisplayed()).toBe(true);
    });

    const products = await test.step(`Step 2: Select ${categoryName} in CATEGORIES - its product list appears`, async () => {
      const listed = await homePage.selectCategory(category);
      expect(listed.length).toBeGreaterThan(0);
      await expect.poll(() => homePage.getDisplayedProducts()).toEqual(listed);
      return listed;
    });

    const pickedProducts = await test.step(`Step 3: Add 3 random products from ${categoryName} - "Product added" popup appears each time`, async () => {
      // The same product may be picked more than once.
      const picked = [pickRandom(products), pickRandom(products), pickRandom(products)];

      for (const product of picked) {
        await homePage.goto();
        await homePage.selectCategory(category);
        await expect.poll(() => homePage.getDisplayedProducts()).toEqual(products);
        await homePage.openProduct(product);
        expect(await productPage.getProduct()).toEqual(product);
        // For guests the site shows this message without the final full stop.
        expect(await productPage.addToCart()).toBe(text.product.addedMessageAsGuest);
      }
      return picked;
    });

    const total = await test.step('Step 4: Open the cart - the 3 products are listed and Total is correct', async () => {
      // The cart lists products in no fixed order, so both sides are sorted by name.
      const sortByName = <T extends { name: string }>(items: T[]) =>
        [...items].sort((a, b) => a.name.localeCompare(b.name));

      await headerMenu.openCart();
      await expect
        .poll(async () => sortByName(await cartPage.getProducts()))
        .toEqual(sortByName(pickedProducts));

      const expectedTotal = pickedProducts.reduce((sum, product) => sum + product.price, 0);
      expect(await cartPage.getTotal()).toBe(expectedTotal);
      return expectedTotal;
    });

    await test.step('Step 5: Pay for all products - "Thank you for your purchase!" popup appears', async () => {
      await cartPage.openOrderForm();
      await orderPage.purchase(orderInfo);
      await expect.poll(() => orderPage.isConfirmationDisplayed()).toBe(true);
      expect(await orderPage.getConfirmedAmount()).toBe(total);
    });
  });
});
