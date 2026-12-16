/**
 * Test Case: Successful customer registration in the OpenCart frontend
 *
 * Tags: @master @sanity @regression @e2e @end-to-end
 *
 * Steps:
 * 1) Open the application and navigate to My Account -> Register
 * 2) Verify the registration page is displayed
 * 3) Generate a unique customer email and fill the registration form
 * 4) Accept the Privacy Policy and submit the form
 * 5) Verify the account created confirmation and account navigation
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Customer registration completes successfully @master @sanity @regression @e2e @end-to-end', async ({ homePage, accountSuccessPage }) => {

    const registrationData = RandomDataUtil.generateRegistrationData();

    await test.step('1) Open the application and navigate to My Account -> Register', async () => {
        const registerPage = await homePage.goToRegister();

            await test.step('2) Verify the registration page is displayed', async () => {
                const registerPageDisplayed = await registerPage.isRegisterPageDisplayed();
                expect(registerPageDisplayed).toBeTruthy();
            });

            await test.step('3) Fill the registration form with a unique email', async () => {
                await registerPage.completeRegistration(registrationData);
            });

            await test.step('4) Submit the registration form', async () => {
                await registerPage.clickContinue();
            });
    });

        await test.step('5) Verify the account created confirmation message', async () => {
        const confirmationDisplayed = await accountSuccessPage.isConfirmationDisplayed();
        expect(confirmationDisplayed).toBeTruthy();
    });

        await test.step('6) Verify the newly created account is available through account navigation', async () => {
        const accountNavigationAvailable = await accountSuccessPage.isAccountNavigationAvailable();
        expect(accountNavigationAvailable).toBeTruthy();
    });

    console.log('✅ ✔️ Customer registration completed successfully!');
});

test('Hello world @sanity', async ({ homePage }) => {
    console.log('Helloooooooooooooooooo world test');
});