import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Then('I switch to the Contact Us page', async function () {
  console.log('Step3: On Contact Us page');
});

Then(
  'I enter a valid first name {word} and last name {word}',
  async function (firstName: string, lastName: string) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);

    console.log('Step4 & 5: Entered names');
  }
);

Then(
  'I enter a valid email address {string} and a comment {string}',
  async function (email: string, comment: string) {
    await this.page.getByPlaceholder('Email Address').fill(email);
    await this.page.getByPlaceholder('Comment').fill(comment);

    console.log('Step6 & 7: Entered email and comment');
  }
);

Then('I click the Submit button', async function () {
  await this.page.getByRole('button', { name: 'SUBMIT' }).click();
  console.log('Step8: Clicked submit');
});

Then('I should see a success message', async function () {
  const message = this.page.locator('#contact_reply h1');
  await expect(message).toHaveText('Thank You for your Message!');

  console.log('Step9: Success message verified');
});
