import { test as base } from '@playwright/test';
import { User } from '../models/User';
import { contactMessage } from '../test-data/contact-message';
import { errorMessages } from '../test-data/error-messages';
import { orderInfo } from '../test-data/order-info';
import { users } from '../test-data/users';
import { randomItem, randomPassword, randomUsername } from '../utils/random';

type DataFixtures = {
  users: typeof users;
  errorMessages: typeof errorMessages;
  orderInfo: typeof orderInfo;
  contactMessage: typeof contactMessage;
  /** Fresh random credentials for each test. The account does not exist until the test signs up. */
  newUser: User;
  /** Picks a random item from a list, so tests can choose products without importing utils. */
  pickRandom: typeof randomItem;
};

export const test = base.extend<DataFixtures>({
  // Playwright requires the first argument to be a destructuring pattern, even when empty.
  users: async ({}, use) => {
    await use(users);
  },

  errorMessages: async ({}, use) => {
    await use(errorMessages);
  },

  orderInfo: async ({}, use) => {
    await use(orderInfo);
  },

  contactMessage: async ({}, use) => {
    await use(contactMessage);
  },

  newUser: async ({}, use) => {
    await use(new User(randomUsername(), randomPassword()));
  },

  pickRandom: async ({}, use) => {
    await use(randomItem);
  },
});
