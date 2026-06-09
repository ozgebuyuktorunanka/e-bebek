# e-bebek Test Automation

English documentation for the e-bebek Playwright-based test automation repository.

## Overview

This repository contains end-to-end UI tests for the e-bebek website using Playwright. Tests are written in JavaScript and use a small set of project utilities for assertions, logging, and waiting.

## Tech stack

- Node.js (>=16 recommended)
- Playwright (test runner + browsers)
- JavaScript (CommonJS modules)

## Prerequisites

- Install Node.js and npm (or use nvm)
- Install Playwright browsers (if not already installed by the setup step below)

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. (Optional) Install Playwright browsers if needed:

```bash
npx playwright install
```

## Running tests

Run the Playwright test runner from the project root:

```bash
npx playwright test
```

If the project defines npm scripts, you may also be able to run:

```bash
npm run test
```

Open the generated HTML report after a run:

```bash
# open Playwright HTML report (if generated) in default browser
open playwright-report/index.html
```

Test results and artifacts are also stored under `test-results/` and logs under `logs/`.

## Project structure (important files/folders)

- `package.json` – project metadata and scripts
- `playwright.config.js` – Playwright configuration (timeouts, projects, retries, reporter)
- `runScript.md` – any run instructions included in repo
- `tests/` – test files; current sample: `tests/test.spec.js`
- `src/config/urls.js` – configuration values such as `BASE_URL`
- `src/utils/Assertion.js` – custom assertion helpers used by tests
- `src/utils/Logger.js` – logging helper used in tests
- `src/utils/Wait.js` – waiting utilities used by tests
- `logs/` – runtime logs
- `playwright-report/` – Playwright HTML report output
- `test-results/` – saved test artifacts and results

## How tests are organized

- Tests live in the `tests/` folder. Example test file: `tests/test.spec.js`.
- Helper utilities are under `src/utils/` and config under `src/config/`.
- Tests call utility wrappers like `Assertion.hasTitle(page, title)` and `Assertion.isVisible(locator)` to keep tests readable and consistent.

## Writing new tests

1. Add a new `*.spec.js` file under `tests/`.
2. Use Playwright's test fixtures:

```js
const { test } = require('@playwright/test');
const { Assertion } = require('../src/utils/assertion');

test('example test', async ({ page }) => {
  await page.goto(BASE_URL);
  await Assertion.hasTitle(page, 'expected title');
});
```

3. Use the helpers in `src/utils/` for logging and assertions to match existing style.

## Reporting and logs

- Playwright's HTML report is written to `playwright-report/` by default. Open `playwright-report/index.html` to view interactive results.
- Additional logs are written to the `logs/` folder. Check recent log files for debugging details.

## Troubleshooting

- If tests fail immediately on startup, ensure Playwright browsers are installed: `npx playwright install`.
- If Playwright types or function signatures cause TypeScript/IDE errors, the repo uses plain JS; adjust tooling or ignore type hints in JS mode.
- For flaky tests, check the `src/utils/Wait.js` implementation and prefer stable selectors (roles, data-testids) over brittle CSS/XPath.

## Extending utilities

- `src/utils/Assertion.js` centralizes common checks — add new assertion helpers here to keep tests DRY.
- `src/utils/Logger.js` centralizes logging format — update to change log behavior globally.
