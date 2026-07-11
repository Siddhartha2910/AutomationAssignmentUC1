class AutomationPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        // TODO: Validate these locators against the actual Automation Anywhere UI
        this.automationMenu = page.getByRole('link', { name: 'Automation', exact: true });
        this.createButton = page.getByRole('button', { name: 'Create', exact: true }).first();
        this.taskBotOption = page.getByText('Task Bot…', { exact: true });
    }

    async navigateToAutomation() {
        await this.automationMenu.click();
    }

    async initiateTaskBotCreation() {
        await this.createButton.click();
        await this.taskBotOption.click();
    }
}
module.exports = { AutomationPage };
