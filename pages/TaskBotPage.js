class TaskBotPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        
        // Modal Locators
        // TODO: Validate against actual UI
        this.botNameInput = page.getByLabel('Name');
        this.createButton = page.getByRole('button', { name: 'Create & edit', exact: true });

        // Editor Locators
        this.actionsSearchInput = page.getByPlaceholder('Search actions');
        this.messageBoxAction = page.getByText('Message box', { exact: true }).nth(1);
        
        // Configuration Panel Locators
        this.windowTitleLabel = page.getByText('Enter the message box window title', { exact: true });
        this.messageLabel = page.getByText('Enter the message to display', { exact: true });
        this.messageInput = page.locator('div[role="textbox"]').nth(1);
        
        this.scrollBarLabel = page.getByText('Scrollbar after lines', { exact: true });
        this.closeMessageBoxLabel = page.getByText('Close message box after', { exact: true });
        
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true }).first();
        this.successNotification = page.locator('.toast-success'); // Common notification class, adjust as needed
    }

    async fillMandatoryDetailsAndCreate(botName) {
        await this.botNameInput.waitFor({ state: 'visible' });
        await this.botNameInput.fill(botName);
        await this.createButton.click();
    }

    async addMessageBoxAction() {
        await this.actionsSearchInput.waitFor({ state: 'visible' });
        await this.actionsSearchInput.fill('Message box');
        
        // Wait for the action to appear in search results
        await this.messageBoxAction.waitFor({ state: 'visible' });
        // Wait a moment for the animation to finish
        await this.page.waitForTimeout(1000);
        // Double-click to add it to the canvas, adding a delay between clicks for React to register
        await this.messageBoxAction.dblclick({ delay: 200 });
    }

    async verifyConfigurationPanelFields() {
        // Explicit assertions to check visibility as per requirements
        const { expect } = require('@playwright/test');
        await expect(this.windowTitleLabel).toBeVisible();
        await expect(this.messageLabel).toBeVisible();
        await expect(this.scrollBarLabel).toBeVisible();
        await expect(this.closeMessageBoxLabel).toBeVisible();
    }

    async configureMessageBox(windowTitle, message) {
        await this.windowTitleLabel.click();
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.insertText(windowTitle);

        // Required explicitly by user:
        // Wait for the textbox to be visible
        await this.messageInput.waitFor({ state: 'visible' });
        
        // Click the textbox (forcing it in case it's covered by a custom editor overlay)
        await this.messageInput.click({ force: true });
        
        // Clear any existing value
        await this.messageInput.clear();
        
        // Fill it with the provided message ("Hello and Welcome")
        await this.messageInput.fill(message, { force: true });
        
        // Assert that the textbox now contains the entered value
        // Note: Playwright throws "Error: Not an input element" if toHaveValue is used on a div[role="textbox"].
        // Therefore, we must use toHaveText for contenteditable elements.
        const { expect } = require('@playwright/test');
        await expect(this.messageInput).toHaveText(message);
    }

    async saveTask() {
        await this.saveButton.click();
    }

    async verifyTaskSavedSuccessfully() {
        const { expect } = require('@playwright/test');
        const savedButton = this.page.locator('button[name="save"][data-input-status="DISABLED"]').first();
        await expect(savedButton).toBeVisible({ timeout: 15000 });
    }
}
module.exports = { TaskBotPage };
