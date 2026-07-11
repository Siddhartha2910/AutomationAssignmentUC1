const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AutomationPage } = require('../pages/AutomationPage');
const { TaskBotPage } = require('../pages/TaskBotPage');
const { BASE_URL } = require('../utils/constants');

test.describe('Automation Anywhere - Create Task Bot', () => {
    test('should successfully create a task bot and configure a message box', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const automationPage = new AutomationPage(page);
        const taskBotPage = new TaskBotPage(page);
        
        // Setup credentials
        const username = process.env.AA_USERNAME;
        const password = process.env.AA_PASSWORD;
        
        if (!username || !password) {
            test.skip('Credentials not found in environment variables. Please set AA_USERNAME and AA_PASSWORD.');
        }

        // 1. Open Automation Anywhere Community Edition & 2. Login
        await test.step('Navigate and Login', async () => {
            await loginPage.navigate(BASE_URL);
            await loginPage.login(username, password);
        });

        // 3. Wait until the dashboard loads & 4. Navigate to Automation
        await test.step('Navigate to Automation Dashboard', async () => {
            // Wait for dashboard to load by waiting for the Automation menu item
            await automationPage.automationMenu.waitFor({ state: 'visible' });
            await automationPage.navigateToAutomation();
        });

        // 5. Click Create & 6. Select Task Bot
        await test.step('Initiate Task Bot Creation', async () => {
            await automationPage.initiateTaskBotCreation();
        });

        // 7. Fill all mandatory details & 8. Click Create
        await test.step('Fill Task Bot Details', async () => {
            const botName = `AutoTestBot_${Date.now()}`;
            await taskBotPage.fillMandatoryDetailsAndCreate(botName);
        });

        // 9. Search for "Message box" & 10. Double-click
        await test.step('Add Message Box Action', async () => {
            await taskBotPage.addMessageBoxAction();
        });

        // 11. Verify the Message Box configuration panel opens & 12. Verify visibility of fields
        await test.step('Verify Message Box Configuration Panel', async () => {
            await taskBotPage.verifyConfigurationPanelFields();
        });

        // 13. Enter values
        await test.step('Configure Message Box', async () => {
            await taskBotPage.configureMessageBox('Automation Test', 'Hello and Welcome');
        });

        // 14. Save the task
        await test.step('Save Task', async () => {
            await taskBotPage.saveTask();
        });

        // 15. Verify the task is saved successfully
        await test.step('Verify Task Saved Success Notification', async () => {
            await taskBotPage.verifyTaskSavedSuccessfully();
        });
    });
});
