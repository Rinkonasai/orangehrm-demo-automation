import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const envFile = path.resolve(__dirname, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

export default defineConfig({
    testDir: './src/tests',
    globalSetup: './src/config/clearAllureResults.ts',
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    reporter: [
        ['list'],
        [
            'allure-playwright',
            {
                detail: false,
                reportAnnotations: false,
                environmentInfo: { Site: 'https://opensource-demo.orangehrmlive.com', Browser: 'Chromium' },
            },
        ],
    ],
    use: {
        baseURL: 'https://opensource-demo.orangehrmlive.com',

        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
