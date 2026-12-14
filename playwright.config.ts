import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 30 * 1000,   //30000 ms (30 secs)
  testDir: './tests',
  fullyParallel: true,
  //retries: process.env.CI ? 2 : 0, /* Retry on CI only */
  workers: process.env.CI ? 1 : undefined, /* Opt out of parallel tests on CI. */

  reporter: [
    ['list'],                                                    // Detailed console output
    //['line'],                                                  // One-line progress output
    //['dot'],                                                   // Minimal console output
    ['html', { open: 'never', outputFolder: 'reports' }],        // HTML Report
    ['json', { outputFile: 'reports/results.json' }],            // JSON Report
    ['junit', { outputFile: 'reports/results.xml' }],            // JUnit XML Report
    ['./utils/CustomReporter.ts'],                               // Custom reporter
    ['allure-playwright', { outputFolder: 'allure-results' }]    // Allure Report
  ],

  use: {
    trace: 'on-first-retry', //Collect trace when retrying a failed test
    screenshot: 'only-on-failure', // Capture screenshot only on test failure
    video: 'retain-on-failure', // Record video only on test failure
    headless: false, // Run tests in headless mode for CI, set to false for local debugging
    viewport: { width: 1280, height: 720 }, // Set default viewport size for consistency
    ignoreHTTPSErrors: true, // Ignore SSL errors if necessary
    permissions: ['geolocation'], // Set necessary permissions for geolocation-based tests
  },

   //grep: /@master/,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    } */
  ],
  
  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
