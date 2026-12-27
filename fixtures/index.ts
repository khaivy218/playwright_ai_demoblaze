import { mergeTests } from '@playwright/test';
import { test as dataTest } from './data.fixture';
import { test as localeTest } from './locale.fixture';
import { test as pagesTest } from './pages.fixture';

export const test = mergeTests(localeTest, pagesTest, dataTest);
export { expect } from '@playwright/test';
