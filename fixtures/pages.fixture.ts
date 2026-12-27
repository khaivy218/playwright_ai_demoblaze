import { CartPage } from '../pages/CartPage';
import { ContactPage } from '../pages/ContactPage';
import { HeaderMenu } from '../pages/HeaderMenu';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { OrderPage } from '../pages/OrderPage';
import { ProductPage } from '../pages/ProductPage';
import { SignUpPage } from '../pages/SignUpPage';
import { test as localeTest } from './locale.fixture';

type PageFixtures = {
  cartPage: CartPage;
  contactPage: ContactPage;
  headerMenu: HeaderMenu;
  homePage: HomePage;
  loginPage: LoginPage;
  orderPage: OrderPage;
  productPage: ProductPage;
  signUpPage: SignUpPage;
};

/** Builds on the locale fixture because page objects need `text`. Only creates objects. */
export const test = localeTest.extend<PageFixtures>({
  cartPage: async ({ page, text }, use) => {
    await use(new CartPage(page, text));
  },

  contactPage: async ({ page, text }, use) => {
    await use(new ContactPage(page, text));
  },

  headerMenu: async ({ page, text }, use) => {
    await use(new HeaderMenu(page, text));
  },

  homePage: async ({ page, text }, use) => {
    await use(new HomePage(page, text));
  },

  loginPage: async ({ page, text }, use) => {
    await use(new LoginPage(page, text));
  },

  orderPage: async ({ page, text }, use) => {
    await use(new OrderPage(page, text));
  },

  productPage: async ({ page, text }, use) => {
    await use(new ProductPage(page, text));
  },

  signUpPage: async ({ page, text }, use) => {
    await use(new SignUpPage(page, text));
  },
});
