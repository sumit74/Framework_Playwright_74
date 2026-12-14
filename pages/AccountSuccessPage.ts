import { Page, Locator } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class AccountSuccessPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly accountNavMyAccount: Locator;
    private readonly accountNavEditAccount: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
                this.accountNavMyAccount = page.locator('#column-right').getByRole('link', { name: 'My Account' });
                this.accountNavEditAccount = page.locator('#column-right').getByRole('link', { name: 'Edit Account' });
        this.btnContinue = page.getByRole('link', { name: 'Continue' });
    }

    /**
     * Verifies the account created confirmation message is displayed
     * @returns Promise<boolean> - true if the success heading is visible
     */
    async isConfirmationDisplayed(): Promise<boolean> {
        try {
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking confirmation message: ${error}`);
            return false;
        }
    }

    /**
     * Verifies the account navigation shows the logged-in account links
     * @returns Promise<boolean> - true if the account navigation links are visible
     */
    async isAccountNavigationAvailable(): Promise<boolean> {
        try {
            const myAccountVisible = await this.accountNavMyAccount.isVisible();
            const editAccountVisible = await this.accountNavEditAccount.isVisible();
            return myAccountVisible && editAccountVisible;
        } catch (error) {
            console.log(`Error checking account navigation: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the Continue link to go to the My Account page
     * @returns Promise<AccountPage> - Instance of the Account page
     */
    async clickContinue(): Promise<AccountPage> {
        await this.btnContinue.click();
        return new AccountPage(this.page);
    }
}