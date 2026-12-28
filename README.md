# Demoblaze Test Automation

End-to-end tests for the demo store [demoblaze.com](https://www.demoblaze.com), built with
Playwright and TypeScript using the Page Object Model.

## Tech stack

- [Playwright Test](https://playwright.dev) 1.66
- TypeScript 7
- Node.js 24
- Desktop Chromium at 1920x1080

## Getting started

```
npm install
npx playwright install chromium
```

## Running the tests

```
npx playwright test                              # all tests
npx playwright test tests/tc01.spec.ts           # one test case
npx playwright test tests/tc01.spec.ts --headed  # with a visible browser
npx playwright show-report                       # open the HTML report
npx tsc --noEmit                                 # type check
```

The tests run against the live site and leave data behind that cannot be deleted. The table shows
what each run creates. All accounts and order details are made up.

## Continuous integration

GitHub Actions (`.github/workflows/playwright.yml`) type-checks the code on every push to `main`.
The tests only run on demand: open **Actions > Playwright > Run workflow**. The HTML report is
attached to the run as `playwright-report` for 14 days.

## Test cases

| File | Scenario | Creates per run |
|---|---|---|
| `tests/tc01.spec.ts` | Sign up, log in, open a random laptop, buy 3 random phones | 1 account, 1 fake order |
| `tests/tc02.spec.ts` | Send a contact message while logged in, log out, send another | 1 account |
| `tests/tc03.spec.ts` | Buy 3 random products from a random category as a guest | 1 fake order |
| `tests/test.spec.ts` | Open the login form (scratch file for trying things out) | Nothing |

## Project structure

```
├── .github/workflows/     # GitHub Actions workflow
├── pages/                 # Page objects: locators and actions
├── fixtures/              # Fixtures by purpose; tests import only from index.ts
├── tests/                 # Test cases
├── locales/               # Text shown on the site, by language
├── models/                # Data models (User, Product, OrderInfo, ContactMessage)
├── test-data/             # Test data and expected error messages
├── utils/                 # Shared helpers
├── docs/                  # Vibe coding log (in Vietnamese)
├── playwright.config.ts
└── CLAUDE.md              # Working rules for Claude (in Vietnamese)
```

## Known issues

- `tc03` failed once in its first 6 runs: one of the 3 products was missing from the cart page. The
  cause is unknown. `tc01` checks the cart the same way, so it could be affected too.
