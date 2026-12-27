import { test, expect } from '../fixtures';

test.describe('TC01', () => {
  // Every run creates a real account on demoblaze, and the site has no way to delete it.
  test('a new user signs up, logs in and buys 3 random phones', async ({
    signUpPage,
    loginPage,
    headerMenu,
    homePage,
    productPage,
    cartPage,
    orderPage,
    newUser,
    orderInfo,
    pickRandom,
    text,
  }) => {
    // Long flow against the live site; the default 30 seconds leaves too little margin.
    test.setTimeout(120_000);

    await test.step('Step 1: Create an account - "Sign up successful." popup appears', async () => {
      await signUpPage.goto();
      await signUpPage.openSignUpForm();
      const message = await signUpPage.signUp(newUser.username, newUser.password);
      expect(message).toBe(text.signUp.successMessage);
    });

    await test.step('Step 2: Log in with that account - "Welcome [username]" appears', async () => {
      await loginPage.openLoginForm();
      await loginPage.login(newUser.username, newUser.password);
      expect(await headerMenu.getWelcomeMessage()).toBe(
        `${text.menu.welcome} ${newUser.username}`,
      );
    });

    const laptops = await test.step('Step 3: Select Laptops in CATEGORIES - the laptop list appears', async () => {
      const products = await homePage.selectLaptops();
      expect(products.length).toBeGreaterThan(0);
      await expect.poll(() => homePage.getDisplayedProducts()).toEqual(products);
      return products;
    });

    await test.step('Step 4: Open a random laptop - its name matches the laptop list', async () => {
      const laptop = pickRandom(laptops);
      await homePage.openProduct(laptop);
      expect((await productPage.getProduct()).name).toBe(laptop.name);
    });

    const phones = await test.step('Step 5: Select Phones in CATEGORIES - the phone list appears', async () => {
      await homePage.goto();
      const products = await homePage.selectPhones();
      expect(products.length).toBeGreaterThan(0);
      await expect.poll(() => homePage.getDisplayedProducts()).toEqual(products);
      return products;
    });

    const pickedPhones = await test.step('Step 6: Add 3 random phones - "Product added." popup appears each time', async () => {
      // The same phone may be picked more than once.
      const picked = [pickRandom(phones), pickRandom(phones), pickRandom(phones)];

      for (const phone of picked) {
        await homePage.goto();
        await homePage.selectPhones();
        await expect.poll(() => homePage.getDisplayedProducts()).toEqual(phones);
        await homePage.openProduct(phone);
        expect(await productPage.getProduct()).toEqual(phone);
        expect(await productPage.addToCart()).toBe(text.product.addedMessage);
      }
      return picked;
    });

    const total = await test.step('Step 7: Open the cart - the 3 phones are listed and Total is correct', async () => {
      // The cart lists products in no fixed order, so both sides are sorted by name.
      const sortByName = <T extends { name: string }>(products: T[]) =>
        [...products].sort((a, b) => a.name.localeCompare(b.name));

      await headerMenu.openCart();
      await expect
        .poll(async () => sortByName(await cartPage.getProducts()))
        .toEqual(sortByName(pickedPhones));

      const expectedTotal = pickedPhones.reduce((sum, phone) => sum + phone.price, 0);
      expect(await cartPage.getTotal()).toBe(expectedTotal);
      return expectedTotal;
    });

    await test.step('Step 8: Pay for all products - "Thank you for your purchase!" popup appears', async () => {
      await cartPage.openOrderForm();
      await orderPage.purchase(orderInfo);
      await expect.poll(() => orderPage.isConfirmationDisplayed()).toBe(true);
      expect(await orderPage.getConfirmedAmount()).toBe(total);
    });
  });
});
