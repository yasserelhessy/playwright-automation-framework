import { Before, After, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from 'playwright';
import type { Browser, BrowserType } from 'playwright';
import { config as loadEnv } from 'dotenv';
import { setGlobalTimeoutSettings } from '../utils/playwright-timeout.ts'; // Import the timeout utility function


const env = loadEnv({ path: './env/.env' });

const config = {
  headless: env.parsed?.HEADLESS === 'true',
  browser: env.parsed?.UI_AUTOMATION_BROWSER || 'chromium',
  browserWidth: parseInt(env.parsed?.BROWSER_WIDTH || '1920'),
  browserHeight: parseInt(env.parsed?.BROWSER_HEIGHT || '1080')
};

const browsers: Record<string, BrowserType> = {
  chromium,
  firefox,
  webkit
};

let browserInstance: Browser | null = null;

// ✅ Simplified browser initializer
async function initializeBrowser(): Promise<Browser> {
  const launchBrowser = browsers[config.browser];

  if (!launchBrowser) {
    throw new Error(`Invalid browser selected: ${config.browser}`);
  }

  return await launchBrowser.launch({ headless: config.headless });
}

// ✅ Before hook
Before(async function () {
  try {
    browserInstance = await initializeBrowser();

    this.context = await browserInstance.newContext({
      ignoreHTTPSErrors: true,
      viewport: {
        width: config.browserWidth,
        height: config.browserHeight
      }
    });

    this.page = await this.context.newPage();
    setGlobalTimeoutSettings(this.page, 30000); // Set global timeouts to 30 seconds (adjust as needed)
    console.log(`🚀 Launched ${config.browser} in ${config.headless ? 'headless' : 'headed'} mode`);
  } catch (error) {
    console.error('❌ Error in Before hook:', error);
    throw error;
  }
});

// ✅ After hook
After(async function (this: any, { pickle, result }) {
  try {
    if (result?.status === Status.FAILED && this.page) {
      const screenshotPath = `./reports/screenshots/${pickle.name.replace(/[^a-zA-Z0-9]/g, '_')}-${Date.now()}.png`;

      const buffer = await this.page.screenshot({
        path: screenshotPath,
        fullPage: true,
        type: 'png'
      });

      await this.attach(buffer, 'image/png');

      console.log(`📸 Screenshot saved & attached: ${screenshotPath}`);
    }
  } catch (error) {
    console.error('❌ Error in After hook:', error);
  } finally {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (browserInstance) await browserInstance.close();

    console.log('✅ Browser closed');
  }
});





function setGlobalNavigationTimeout(page: any, timeout: number) {
  if (!page || typeof page.setDefaultNavigationTimeout !== 'function') {
    throw new Error('Invalid page object provided to setGlobalNavigationTimeout');
  }

  page.setDefaultNavigationTimeout(timeout);
  if (typeof page.setDefaultTimeout === 'function') {
    page.setDefaultTimeout(timeout);
  }
}
// import { Before, After, Status } from '@cucumber/cucumber';
// import { chromium, firefox, webkit } from 'playwright';
// import type { Browser, BrowserType } from 'playwright';
// import { config as loadEnv } from 'dotenv';//importing necessary modules and functions from external libraries

// //load environment variables from .env file
// const env = loadEnv({ path: './env/.env' });

// //create configuration object for easy access to environment variables
// const config = {
//   headless: env.parsed?.HEADLESS === 'true',
//   browser: env.parsed?.UI_AUTOMATION_BROWSER || 'chromium',
//   browserWidth: parseInt(env.parsed?.BROWSER_WIDTH || '1920'),
//   browserHeight: parseInt(env.parsed?.BROWSER_HEIGHT || '1080')
// };

// //create dectionary to map browser names to Playwright launch functions
// const browsers: { [key: string]: BrowserType } = {
//   'chromium': chromium,
//   'firefox': firefox,
//   'webkit': webkit
// };

// let browserInstance: Browser | null = null // Variable to hold the browser instance;
// // Function to initialize the browser context based on the selected browser
// async function initializeBrowserContext(slectedBrowser: string): Promise<Browser> {
//   const lunchBrowser = browsers[slectedBrowser];

//   if (!lunchBrowser) {
//     throw new Error(`Invalid browser selected: ${slectedBrowser}`);
//   }
//   return await lunchBrowser.launch({ headless: config.headless });
// }
// // Function to initialize the page and context for each scenario
// async function initializePage(this: any): Promise<void> {
//   if (!browserInstance) {
//     browserInstance = await initializeBrowserContext(config.browser);
//   };
//   this.context = await browserInstance.newContext({
//     ignoreHTTPSErrors: true,
//     viewport: { width: parseInt(config.browserWidth), height: parseInt(config.browserHeight) },
//   });
//   this.page = await this.context.newPage();
//   await this.page.setViewportSize({ width: parseInt(config.browserWidth), height: parseInt(config.browserHeight) });

// }
// // Cucumber Before hook to set up the browser context and page before each scenario
// Before(async function () {
//   try {
//     browserInstance = await initializeBrowserContext(config.browser);
//     console.log(`🚀 Launched ${config.browser} browser in ${config.headless ? 'headless' : 'headed'} mode with viewport ${config.browserWidth}x${config.browserHeight}`);
//     await initializePage.call(this);

//   } catch (error) {
//     console.error('❌ Error in Before hook:', error);
//     throw error; // Rethrow the error to fail the scenario setup
//   }
// });

// After(async function (this: any, { pickle, result }) {
//   try {
//     if (result?.status === Status.FAILED && this.page) {
//       const screenshotPath = `./reports/screenshots/${pickle.name.replace(/[^a-zA-Z0-9]/g, (_: string) => '_')}-${Date.now()}.png`;
//       const screenshotBuffer = await this.page.screenshot({// Capture a screenshot of the current page and return it as a binarry buffer
//         path: screenshotPath,
//         fullPage: true,
//         type: 'png',
//       });
//       // ✅ THIS is what makes it appear in HTML report
//       await this.attach(screenshotBuffer, 'image/png');

//       console.log(`📸 Screenshot saved & attached: ${screenshotPath}`);
//     }
//   } catch (error) {
//     console.error('❌ Error in After hook:', error);
//     // Not rethrowing the error to ensure that the After hook completes and the browser is closed
//   } finally {
//     if (this.page) await this.page.close();
//     if (this.context) await this.context.close();
//     if (browserInstance) await browserInstance.close();
//     console.log('✅ Browser instance closed successfully');

//   }
// });
