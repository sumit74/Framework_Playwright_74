import { test as base } from '@playwright/test';    //Imports Playwright's standard test function and renames it base (as base).
import dotenv from 'dotenv';  //dotenv is a zero-dependency Node.js/JavaScript package that loads environment variables from a local .env file into dotenv file.
import { HomePage } from '../pages/HomePage'; // Imports the HomePage class from the pages directory. This class encapsulates interactions with the home page of the application. 
import { RegisterPage } from '../pages/RegisterPage'; // Imports the RegisterPage class from the pages directory. This class encapsulates interactions with the registration page of the application.
import { AccountSuccessPage } from '../pages/AccountSuccessPage';
import { AccountPage } from '../pages/AccountPage';

dotenv.config(); // Load environment variables from .env file.

const APP_URL = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/';  
 // || means "or." If the value is missing or empty (in WEB_APP_URL )of .env file then it will use the default URL mentioned after '||' after it.

type PageFixtures = {
    homePage: HomePage;
    registerPage: RegisterPage;
    accountSuccessPage: AccountSuccessPage;
    accountPage: AccountPage;
};

export const test = base.extend<PageFixtures>({ // Extending the base test function to include custom fixtures for page objects. This allows us to use these page objects in our tests without having to create them manually each time.
    // Isolated Page instance, created for each test. Pages are isolated between tests due to fixtures.context isolation. This is the most common fixture used in a test.

    homePage: async ({ page }, use) => {  //Here (homePage,registerPage, accountSuccessPage, accountPage) All are custom fixtures.

        await page.goto(APP_URL);
        await use(new HomePage(page)); 
        // use is a callback function provided by Playwright's test runner. It allows us to pass the created HomePage instance to the test function that will use this fixture.
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    accountSuccessPage: async ({ page }, use) => {
        await use(new AccountSuccessPage(page));
    },
    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },
});

export { expect } from '@playwright/test';   
// Re-exporting Playwright's expect function for assertions in tests. 
// This allows us to use expect directly from this module without importing it separately in each test file.