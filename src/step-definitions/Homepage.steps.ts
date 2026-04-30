import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import logger from '../logger/logger.ts';
import { CustomWorld } from '../support/world.ts';

// Extend the World interface to include our custom properties
// declare module '@cucumber/cucumber' {
//   export interface World extends CustomWorld {}
// } 

const url = 'https://webdriveruniversity.com';

Given('I navigate to the WebdriverUniversity homepage', async function (this: CustomWorld) {
  try {// Navigate to the homepage
    await this.page.goto(url);
    logger.info('Step1: Navigated to homepage '+url);
    this.setBaseURL(url); // Store the base URL in the world context for later use

    //throw new Error('Simulated navigation error'); // Simulate an error for demonstration
    
  } catch (error: any) {
    //logger.error(`Failed to navigate to homepage : ${error.message}`);
    throw error; // Rethrow the error to fail the test
  }   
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

When('I click on the Login Portal button', async function () {
  const [newPage] = await Promise.all([
    this.context.waitForEvent('page'),
    this.page.getByRole('link', { name: 'LOGIN PORTAL' }).click()
  ]);

  this.page = newPage;
  await this.page.waitForLoadState();

  console.log('Step2: Switched to Login Portal page');
});

Then('I should see the Contact Us form', async function () {
  const formVisible = await this.page.getByRole('heading', { name: 'CONTACT US' }).isVisible();
  expect(formVisible).toBe(true);
  console.log('Step3: Contact Us form is visible');
});

