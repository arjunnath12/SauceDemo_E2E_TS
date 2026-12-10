# SauceDemo – Playwright TypeScript Automation Framework

## Project Overview

This project is an end-to-end (E2E) test automation framework for the SauceDemo web application, developed using **Playwright and TypeScript**.

It supports UI automation, REST API testing, reusable Page Object Model (POM), custom fixtures, data-driven testing, and automated test execution through GitHub Actions.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright API Testing
- Custom Fixtures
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
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Features

### UI Automation

- Login and negative login testing
- Product and inventory validation
- Shopping cart validation
- End-to-end checkout workflow
- Page Object Model (POM)
- Reusable custom fixtures
- Data-driven testing
- Environment-based configuration
- Test hooks and test tagging

### API Automation

- GET – Retrieve objects
- POST – Create objects
- PUT – Update objects
- PATCH – Partially update objects
- DELETE – Delete objects
- Query parameter testing
- API response validation

### Reporting and CI/CD

- Playwright HTML reporting
- Screenshot capture on test failure
- Trace recording on first retry
- Video recording on test failure
- GitHub Actions integration
- Automated test execution on push and pull requests

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/arjunnath12/SauceDemo_E2E_TS.git
```

### 2. Navigate to the project directory

```bash
cd SauceDemo_E2E_TS
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Install Playwright Chromium

```bash
npx playwright install chromium
```

## Environment Configuration

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following environment variables:

```env
BASE_URL=https://www.saucedemo.com
SAUCE_USERNAME=your_username
SAUCE_PASSWORD=your_password
API_BASE_URL=https://api.restful-api.dev
```

**Note:** Never commit your actual `.env` file or sensitive credentials to GitHub.

## Test Execution

### Run all tests

```bash
npx playwright test
```

### Run UI tests

```bash
npx playwright test --grep-invert "@api"
```

### Run API tests

```bash
npx playwright test --grep "@api"
```

### Run smoke tests

```bash
npx playwright test --grep "@smoke"
```

### Run regression tests

```bash
npx playwright test --grep "@regression"
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

## HTML Report

Generate and view the Playwright HTML report:

```bash
npx playwright show-report
```

## CI/CD Integration – GitHub Actions

GitHub Actions is integrated with this framework to support continuous integration and automated test execution.

The configured workflow:

- Triggers on push and pull request events.
- Checks out the source code.
- Sets up Node.js.
- Installs project dependencies.
- Installs Playwright Chromium.
- Executes the automation test suite.
- Uploads the Playwright HTML report as a workflow artifact.

## Author

**Arjun Nath**

