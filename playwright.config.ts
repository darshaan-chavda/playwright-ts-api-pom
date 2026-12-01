import { defineConfig, devices } from '@playwright/test';
import path from 'path';

require('dotenv').config({
    path: path.resolve(__dirname, `.env.${process.env.TEST_ENV || 'dev'}`),
});

require('dotenv').config({
    path: path.resolve(__dirname, `.env.${process.env.TEST_ENV || 'dev'}.secret`),
    override: true,
});

export default defineConfig({
    testDir: './src/tests',
    globalSetup: './src/utils/globalSetup.ts',
    timeout: 60_1000,
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 1,
    workers: process.env.CI ? 2 : 2,
    reporter: [['list'], ['html', { open: 'on-failure' }]],
    use: {
        baseURL: 'https://demoqa.com',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        actionTimeout: 30_1000,
        navigationTimeout: 30_1000,
        trace: 'on-first-retry',
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'Google Chrome',
            use: { ...devices['Desktop Chrome'], channel: 'chrome' },
        },
    ],
});
