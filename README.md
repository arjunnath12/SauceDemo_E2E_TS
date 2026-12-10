# SauceDemo – Playwright TypeScript Automation Framework

## Project Overview

This project is an end-to-end test automation framework for the SauceDemo web application, built using Playwright and TypeScript.

It covers UI automation, API testing, reusable Page Object Model (POM), custom fixtures, and automated execution through GitHub Actions.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright API Testing
- dotenv
- JSON Test Data
- Git and GitHub
- GitHub Actions (CI/CD)

## Project Structure

```text
SauceDemo_E2E_TS/
├── .github/
│   └── workflows/
├── fixtures/
├── pages/
├── test-data/
├── tests/
│   └── api/
├── utils/
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Features

- Login and negative login testing
- Product and inventory validation
- Cart and checkout workflows
- Page Object Model
- Custom Playwright fixtures
- Environment-based configuration
- JSON-based test data
- REST API testing (GET, POST, PUT, PATCH, DELETE)
- API query parameter testing
- HTML test reporting
- GitHub Actions CI pipeline

## Installation

Clone the repository:

```bash
git clone https://github.com/arjunnath12/SauceDemo_E2E_TS.git
```

Navigate to the project:

```bash
cd SauceDemo_E2E_TS
```

Install dependencies:

```bash
npm install
```

Install Playwright Chromium:

```bash
npx playwright install chromium
```

## Environment Configuration

Create a `.env` file in the project root using `.env.example` as a reference.

Configure:

```env
BASE_URL=https://www.saucedemo.com
SAUCE_USERNAME=your_username
SAUCE_PASSWORD=your_password
API_BASE_URL=https://api.restful-api.dev
```

Never commit your actual `.env` file.

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run UI tests:

```bash
npx playwright test tests
```

Run API tests:

```bash
npx playwright test tests/api
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## HTML Report

Generate and view the Playwright HTML report:

```bash
npx playwright show-report
```

## CI/CD

GitHub Actions automatically executes Playwright tests on configured push and pull request events.

The workflow installs dependencies, installs Chromium, runs the tests, and uploads the HTML report as an artifact.

## Author

Arjun Nath