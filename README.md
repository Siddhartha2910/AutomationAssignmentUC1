# Playwright Automation Assignment

This project automates the creation of a Task Bot in the Automation Anywhere Community Edition using Playwright, JavaScript, and the Page Object Model (POM) pattern.

## Prerequisites
- Node.js (v16 or higher)
- npm

## Setup Instructions

1. Clone or download this project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```
4. Set up environment variables:
   - Edit the `.env` file in the root directory.
   - Provide your Automation Anywhere Community Edition credentials:
     ```
     AA_USERNAME=your_username
     AA_PASSWORD=your_password
     ```

## Running Tests

To run the tests in headless mode:
```bash
npm test
```

To run the tests in headed mode (to watch the execution):
```bash
npm run test:headed
```

To view the HTML report after execution:
```bash
npx playwright show-report
```

## Project Structure
- `pages/`: Contains Page Object Model classes.
- `tests/`: Contains the Playwright test specifications.
- `utils/`: Contains constants and utility functions.
