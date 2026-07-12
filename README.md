# Playwright Automation Assignment

This project automates the creation of a Task Bot in the Automation Anywhere Community Edition using Playwright, JavaScript, and the Page Object Model (POM) pattern.

---

## Framework & Tools Used

| Tool / Library         | Version   | Purpose                                         |
|------------------------|-----------|-------------------------------------------------|
| **Node.js**            | v16+      | JavaScript runtime                              |
| **Playwright**         | ^1.42.1   | End-to-end browser automation framework         |
| **@playwright/test**   | ^1.42.1   | Built-in test runner, assertions, and reporting |
| **dotenv**             | ^16.4.5   | Loads environment variables from `.env` file    |
| **Chromium**           | bundled   | Browser used for test execution (via Playwright)|

> **Design Pattern**: Page Object Model (POM) — each UI screen is represented as a class in `pages/`, keeping test logic and UI selectors separate.

---

## Prerequisites

- **Node.js** v16 or higher — [Download](https://nodejs.org/)
- **npm** (bundled with Node.js)
- A valid **Automation Anywhere Community Edition** account

---

## Setup Instructions

### 1. Clone or download this project

```bash
git clone <repository-url>
cd task-1
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

> This downloads the bundled Chromium browser. Only Chromium is configured in this project.

### 4. Configure environment variables

Copy or edit the `.env` file in the root directory:

```
AA_USERNAME=your_email@example.com
AA_PASSWORD=your_password
```

| Variable      | Description                                                        | Required |
|---------------|--------------------------------------------------------------------|----------|
| `AA_USERNAME` | Your Automation Anywhere Community Edition login email/username    | ✅ Yes   |
| `AA_PASSWORD` | Your Automation Anywhere Community Edition login password          | ✅ Yes   |

> ⚠️ **Important**: Never commit `.env` to version control. It is already listed in `.gitignore`.  
> If credentials are missing at runtime, the test will be automatically **skipped** with a descriptive message.

---

## Running Tests

### Run all tests (headless mode)

```bash
npm test
```

### Run tests in headed mode (watch browser execution)

```bash
npm run test:headed
```

### View the HTML report after execution

```bash
npx playwright show-report
```

---

## Environment & Configuration Notes

### Playwright Configuration (`playwright.config.js`)

| Setting              | Value                         | Notes                                              |
|----------------------|-------------------------------|----------------------------------------------------|
| `testDir`            | `./tests`                     | All spec files are discovered here                 |
| `timeout`            | 120,000 ms (2 min)            | Per-test timeout (login + bot creation may be slow)|
| `reporter`           | `html`                        | Generates an HTML report in `playwright-report/`   |
| `fullyParallel`      | `true`                        | Tests run in parallel by default                   |
| `retries`            | `2` on CI, `0` locally        | Flaky test retries enabled on CI only              |
| `workers`            | `1` on CI, auto locally       | Parallel workers limited to 1 on CI               |
| `screenshot`         | `only-on-failure`             | Screenshots captured automatically on failure      |
| `video`              | `retain-on-failure`           | Video saved automatically on failure               |
| `trace`              | `on-first-retry`              | Trace viewer enabled on first retry                |

### Running on CI

Set the `CI` environment variable to enable CI-specific behaviour (retries, single worker, strict mode):

```bash
CI=true npm test
```

### Target URL

The base URL is configured in `utils/constants.js`:

```
BASE_URL: 'https://community.cloud.automationanywhere.digital/'
```

Update this value if your Community Edition instance uses a different URL.

---

## Project Structure

```
task-1/
├── pages/                  # Page Object Model classes
│   ├── LoginPage.js        # Login screen interactions
│   ├── AutomationPage.js   # Automation menu & bot creation trigger
│   └── TaskBotPage.js      # Task Bot editor, configuration panel & save
├── tests/                  # Playwright test specifications
│   └── task1.spec.js       # End-to-end Task Bot creation test suite
├── utils/                  # Shared constants and helpers
│   └── constants.js        # BASE_URL and timeout values
├── playwright.config.js    # Playwright runner configuration
├── .env                    # Local credentials (not committed to git)
├── .gitignore
└── package.json
```

---

## Troubleshooting

| Issue                              | Solution                                                              |
|------------------------------------|-----------------------------------------------------------------------|
| Test skipped immediately           | `AA_USERNAME` or `AA_PASSWORD` not set in `.env`                     |
| Login fails                        | Verify credentials are correct and the account is active             |
| Selectors not found                | The AA UI may have changed; review locators in `pages/`              |
| Timeout errors                     | Increase `timeout` in `playwright.config.js` or check network speed  |
| `npx playwright install` fails     | Ensure Node.js ≥ v16 and you have internet access                    |
