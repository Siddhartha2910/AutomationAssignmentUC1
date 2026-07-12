const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AutomationPage } = require('../pages/AutomationPage');
const { TaskBotPage } = require('../pages/TaskBotPage');
const { BASE_URL } = require('../utils/constants');

// =============================================================================
// Task Bot Creation – End-to-End Test Suite
//
// Single linear flow: one browser, one session, steps executed in order.
// Each test.step() maps to a distinct use case phase and is visible as a
// labelled, collapsible entry in the Playwright HTML report.
// =============================================================================

test.describe('Automation Anywhere – Task Bot Creation', () => {

    test('TC-E2E-01: Create a Task Bot, add a Message Box action, configure it, and save', async ({ page }) => {

        const username = process.env.AA_USERNAME;
        const password = process.env.AA_PASSWORD;

        if (!username || !password) {
            test.skip('Credentials not configured. Set AA_USERNAME and AA_PASSWORD in the .env file.');
        }

        const loginPage     = new LoginPage(page);
        const automationPage = new AutomationPage(page);
        const taskBotPage   = new TaskBotPage(page);

        // ------------------------------------------------------------------
        // Use Case 1 – Authentication
        // ------------------------------------------------------------------
        await test.step('[UC-1] Navigate to the login page and authenticate with valid credentials', async () => {
            await loginPage.navigate(BASE_URL);
            await loginPage.login(username, password);
        });

        // ------------------------------------------------------------------
        // Use Case 2 – Dashboard & Navigation
        // ------------------------------------------------------------------
        await test.step('[UC-2] Wait for the dashboard to load and navigate to the Automation section', async () => {
            await automationPage.automationMenu.waitFor({ state: 'visible' });
            await automationPage.navigateToAutomation();
        });

        // ------------------------------------------------------------------
        // Use Case 3 – Task Bot Creation
        // ------------------------------------------------------------------
        await test.step('[UC-3] Click Create, select Task Bot, fill mandatory details, and open the editor', async () => {
            await automationPage.initiateTaskBotCreation();
            const botName = `AutoTestBot_${Date.now()}`;
            await taskBotPage.fillMandatoryDetailsAndCreate(botName);
        });

        // ------------------------------------------------------------------
        // Use Case 4 – Message Box Action
        // ------------------------------------------------------------------
        await test.step('[UC-4] Search for the "Message box" action and double-click to add it to the canvas', async () => {
            await taskBotPage.addMessageBoxAction();
        });

        await test.step('[UC-4] Verify the Message Box configuration panel opens with all required fields visible', async () => {
            await taskBotPage.verifyConfigurationPanelFields();
        });

        await test.step('[UC-4] Configure the Message Box: set window title to "Automation Test" and message to "Hello and Welcome"', async () => {
            await taskBotPage.configureMessageBox('Automation Test', 'Hello and Welcome');
        });

        // ------------------------------------------------------------------
        // Use Case 5 – Save & Verify
        // ------------------------------------------------------------------
        await test.step('[UC-5] Save the Task Bot', async () => {
            await taskBotPage.saveTask();
        });

        await test.step('[UC-5] Verify the bot is saved: Save button enters the disabled/saved state', async () => {
            await taskBotPage.verifyTaskSavedSuccessfully();
        });

    });

});
