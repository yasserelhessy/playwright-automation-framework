import type { Page } from "playwright";
import { config as loadEnv } from 'dotenv';


const envConfig = loadEnv({ path: './env/.env' });

export function setGlobalTimeoutSettings(page: Page, timeout: number): void {
    const navigationTimeout = parseInt(envConfig.parsed?.UI_AUTOMATION_NAVIGATION_TIMEOUT || '50000', 50000);
    const actionTimeout = parseInt(envConfig.parsed?.UI_AUTOMATION_ACTION_TIMEOUT || '30000', 30000);
    // Optionally, you can also set the global navigation timeout if needed 
    // must be higer thnan the default timeout set in cucumber-timeout.ts
    page.setDefaultNavigationTimeout(navigationTimeout);
    console.log(`Global navigation timeout set to ${navigationTimeout} milliseconds`);

    // Set the global timeout for all Playwright actions to the specified value 
    // must be higer than the default timeout set in cucumber-timeout.ts
    page.setDefaultTimeout(actionTimeout);
    console.log(`Global timeout set to ${actionTimeout} milliseconds`);

}   