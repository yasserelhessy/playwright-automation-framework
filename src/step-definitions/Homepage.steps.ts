import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';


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

Then('I should see the Contact Us form', async function () {
  const formVisible = await this.page.getByRole('heading', { name: 'CONTACT US' }).isVisible(); 
  expect(formVisible).toBe(true);
  console.log('Step3: Contact Us form is visible');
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