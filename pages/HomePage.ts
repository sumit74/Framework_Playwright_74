import { Page, Locator } from '@playwright/test';
import { RegisterPage } from './RegisterPage';

export class HomePage {
    private readonly page: Page; // Page variable to hold the Playwright Page object for browser interactions

    // Locators
    private readonly myAccountDropdown: Locator;   // This are variables of type Locator
    private readonly registerLink: Locator;

    constructor(page: Page) { // Constructor to initialize the HomePage class with a Playwright Page object. in parenthesis, we are passing the Page object to the constructor so that it can be used for browser interactions within the HomePage class. 
        this.page = page;     // Assigning the passed Page object to the class variable for use in methods of the HomePage class. 
        // and this keyword is used to refer to the current instance of the class, allowing access to its properties and methods.


        // Initialize locators with CSS selectors
        this.myAccountDropdown = page.locator('a[title="My Account"]');
        this.registerLink = page.getByRole('link', { name: 'Register' });
    }

    /**
     * Opens the My Account dropdown menu
     */
    async clickMyAccount(): Promise<void> {  // Promise<void> indicates that this method is asynchronous and does not return any value. It performs an action (clicking the My Account dropdown) but does not produce a result that needs to be returned.
        await this.myAccountDropdown.click();
    }

    /**
     * Clicks the Register link inside the My Account dropdown
     * @returns Promise<RegisterPage> - Instance of the Register page
     */
    async clickRegister(): Promise<RegisterPage> {
        await this.registerLink.click();
        return new RegisterPage(this.page);
    }

    /**
     * Navigates to the Register page via the My Account dropdown
     * @returns Promise<RegisterPage> - Instance of the Register page
     */
    async goToRegister(): Promise<RegisterPage> {
        await this.clickMyAccount();
        return await this.clickRegister();
    }
}