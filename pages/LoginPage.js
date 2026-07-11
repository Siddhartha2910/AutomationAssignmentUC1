class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        // Locators based on standard login forms (using placeholder/role where possible)
        // TODO: Validate these locators against the actual Automation Anywhere UI
        this.usernameInput = page.getByLabel('Username', { exact: true }); 
        this.passwordInput = page.getByLabel('Password', { exact: true });
        this.loginButton = page.getByRole('button', { name: 'Log in', exact: true });
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.usernameInput.waitFor({ state: 'visible' });
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.waitFor({ state: 'visible' });
        await this.loginButton.click();
    }
}
module.exports = { LoginPage };
