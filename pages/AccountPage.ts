import { Page, Locator } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly accountNavMyAccount: Locator;
    private readonly accountNavEditAccount: Locator;
    private readonly accountNavPassword: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.accountNavMyAccount = page.locator('#column-right').getByRole('link', { name: 'My Account' });
                this.accountNavEditAccount = page.locator('#column-right').getByRole('link', { name: 'Edit Account' });
                this.accountNavPassword = page.locator('#column-right').getByRole('link', { name: 'Password' });
    }

    /**
     * Verifies the account navigation links are available for the logged-in account
     * @returns Promise<boolean> - true if the account navigation links are visible
     */
    async isAccountNavigationAvailable(): Promise<boolean> {
        try {
            const myAccountVisible = await this.accountNavMyAccount.isVisible();
            const editAccountVisible = await this.accountNavEditAccount.isVisible();
            const passwordVisible = await this.accountNavPassword.isVisible();
            return myAccountVisible && editAccountVisible && passwordVisible; 
        // They didn't return accountNavMyAccount directly because accountNavMyAccount is a Playwright Locator (an element handle/query), not a boolean (true/false).
        } catch (error) {
            console.log(`Error checking account navigation: ${error}`);
            return false;
        }
    }
}