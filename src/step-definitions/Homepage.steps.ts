import { Given, When, Then } from '@cucumber/cucumber';


const url = 'https://webdriveruniversity.com';

Given('I navigate to the WebdriverUniversity homepage', async function () {
  await this.page.goto(url);
  console.log('Step1: Navigated to homepage');
});

When('I click on the Contact Us button', async function () {
  const [newPage] = await Promise.all([
    this.context.waitForEvent('page'),
    this.page.getByRole('link', { name: 'CONTACT US Contact Us Form' }).click()
  ]);

  this.page = newPage;
  await this.page.waitForLoadState();

  console.log('Step2: Switched to Contact Us page');
});



// import { Given, When, Then } from '@cucumber/cucumber';
// import { expect } from '@playwright/test';
// import { chromium, Browser, Page } from 'playwright';
// //import { pageFixture } from './hooks/browserContextFixture';

// let page: Page;//  Assuming you have a page instance available
// let context: any; //  Assuming you have a context instance available
// let browser: Browser;// Assuming you have a browser instance available

// //Represents the page object that will be used to interact with the web page in each scenario
// const url = 'https://webdriveruniversity.com';

// Given('I navigate to the WebdriverUniversity homepage', async () => {
//     //accessing the webpage
//     browser = await chromium.launch({ headless: false });
//     context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
//     page = await context.newPage();
//     await page.goto(url);
//     console.log('Step1: Navigated to WebdriverUniversity.com homepage');
// });
// When('I click on the Contact Us button', async () => {
//     const [newPage] = await Promise.all([
//         context.waitForEvent('page'),
//         //page.getByText('CONTACT US', { exact: true }).click()
//         page.getByRole('link', { name: 'CONTACT US Contact Us Form' }).click()
//     ]);

//     page = newPage; // 🔥 switch to the new tab
//     await page.waitForLoadState();
//     console.log(`Step2: Switched to Contact Us page`);
// });
// Then('I switch to the Contact Us page', async function () {
//     // await context.waitForEvent('page'); // Wait for the new page to open
//     // const pages = context.pages(); // Get all open pages in the context
//     // page = pages[pages.length - 1]; // Switch to the most recently opened page (the Contact Us page)
//     // await page.bringToFront(); // Bring the Contact Us page to the front
//     // await page.waitForLoadState(); // Wait for the Contact Us page to load completely
//     console.log(`Step3: I should switch to the Contact Us page`);
// });
// Then('I enter a valid first name {word} and last name {word}', async (firstName: string, lastName: string) => {
//     //await page.locator('[name="first_name"]').click();
//     await page.getByPlaceholder('First Name').fill(firstName);
//     //await page.fill('input[name="first_name"]', firstName);
//     //console.log(`step4: Entered a valid first name`);
//     //await page.locator('[name="first_name"]').click();
//     await page.getByPlaceholder('Last Name').fill(lastName);
//     //await page.fill('input[name="last_name"]', lastName);
//     console.log(`Step 4 & 5: Entered a valid first name and last name`);
// });
// Then('I enter a valid email address {string} and a comment {string}', async (email: string, comment: string) => {
//     // Write code here that turns the phrase above into concrete actions
//     //await page.locator('[name="email"]').click();
//     await page.getByPlaceholder('Email Address').fill(email);
//     //await page.fill('input[name="email"]', email);
//     //console.log(`Step6: Entered a valid email address`);
//     //await page.locator('[name="message"]').click();
//     await page.getByPlaceholder('Comment').fill(comment);
//     //await page.fill('textarea[name="message"]', comment);
//     console.log(`Step 6 & 7: Entered an email and  comment`);
// });
// Then('I click the Submit button', async function () {
//     await page.getByRole('button', { name: 'SUBMIT' }).click();
//     console.log(`Step 8: Clicked on the submit button`);
// });

// Then('I should see a success message', async function () {
//     // await page.waitForSelector('#contact_reply h1'); // Wait for the success message to appear
//     // const successMessage = await page.textContent('#contact_reply h1');

//     // await expect(successMessage).toContain('Thank you for your message!');

//     console.log(`Step 9: Presented with a successful submission message`);
// });
//-----------------------------------
//Login portal testing steps

// Playwright: switch to the Login Portal page (uses existing `context` and `page` variables)
// Then('I switch to the Login Portal page', async function () {
//     const pages = context.pages();
//     if (pages.length < 2) throw new Error('Login Portal page not opened');
//     page = pages[pages.length - 1]; // switch to most recently opened page
//     await page.bringToFront();
//     await page.waitForLoadState();
//     console.log('Switched to the Login Portal page');
// });
// Then (I click on the Login Portal button) async() => {
//     const [newPage] = await Promise.all([
//         context.waitForEvent('page'),
//         page.getByRole('link', { name: 'LOGIN PORTAL Login Portal' }).click()
//     ]);
//     page = newPage; // switch to the new tab
//     await page.waitForLoadState();
//     console.log('Clicked on the Login Portal button');
// };
// Then('I enter a username {string} and password {string}', async (username: string, password: string) => {
//     await page.getByPlaceholder('Username').fill(username);
//     await page.getByPlaceholder('Password').fill(password);
//     console.log('Entered username and password');
// });
// Then('I click the Login button', async function () {
//     await page.getByRole('button', { name: 'LOGIN' }).click();
//     console.log('Clicked on the Login button');
// });
// Then('I should see an error message', async function () {
//     await page.waitForSelector('#login_button'); // Wait for the error message to appear
//     const errorMessage = await page.textContent('#login_button');
//     await expect(errorMessage).toContain('validation failed');
//     console.log('Presented with an error message');
// });




