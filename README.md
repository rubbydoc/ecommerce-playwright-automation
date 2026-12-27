# NovaShop – E-commerce Test Automation

End-to-end UI test automation for the NovaShop practice website using **Playwright** and **TypeScript**. This project automates selected existing test cases for common e-commerce workflows.

**Practice website:** https://www.practiceqaautomation.com/

## Tools and Technologies

- **Playwright Test** – browser automation and test execution
- **TypeScript** – test and framework code
- **Page Object Model (POM)** – reusable page actions and locators
- **JSON** – test data
- **GitHub Actions** – automated test runs
- **HTML Reporter and Trace Viewer** – test result review and debugging

## Automated Test Areas

The current automated tests cover selected scenarios for:

- User login
- Product search
- Product sorting
- Cart and coupon flow
- Checkout and purchase flow

The project uses existing test cases as its basis. Not all test cases have been automated yet.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── playwright/
│   └── .auth/
├── test-data/
│   ├── users.json
│   ├── products.json
│   ├── contact.json
│   └── payment.json
├── tests/
│   ├── ui/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── products/
│   └── auth.setup.ts
├── fixtures/
│   └── test-fixtures.ts
├── playwright.config.ts
└── package.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rubbydoc/ecommerce-playwright-automation.git
cd ecommerce-playwright-automation
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Run the tests

Run the full test suite:

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a specific test file:

```bash
npx playwright test tests/ui/auth/login.spec.ts
```

## Test Reports and Debugging

Open the HTML report after a test run:

```bash
npx playwright show-report
```

The Playwright configuration collects a trace when a test is retried for the first time.

To inspect a trace file:

```bash
npx playwright show-trace path/to/trace.zip
```

## GitHub Actions

The workflow in `.github/workflows/playwright.yml` is configured to run the Playwright test suite when code is pushed to, or a pull request targets, the `main` or `master` branch.

It installs dependencies and browsers, runs the tests, and uploads the HTML report as a workflow artifact.

## Notes

- The configured browser projects are Chromium, Firefox, and WebKit.
- The authentication setup currently uses demo accounts for the practice website.
- This is a personal learning project and is being improved as more test scenarios are automated.
