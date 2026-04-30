import { Given, When, Then } from '@cucumber/cucumber';
import { expect, type Dialog } from '@playwright/test';

let alertMessage: string;

Given('I navigate to the WebdriverUniversity Login_Portal page', async function (): Promise<void> {
    await this.page.goto('https://www.webdriveruniversity.com/Login-Portal/index.html');
    console.log('Step: Navigating to Login Portal page');
});

Then('I switch to the Login Portal page', async function () {
    console.log('Step: On Login Portal page');
});

Then('I enter a valid User name {word} and Password {word}',
    async function (userName: string, passWord: string) {
        await this.page.getByPlaceholder('Username').fill(userName);
        await this.page.getByPlaceholder('Password').fill(passWord);

        console.log('Steps: Entered credentials');
    }
);

Then('I click the Login button', async function () {
    await this.page.once('dialog', async function (dialog: Dialog) {
        alertMessage = dialog.message();
        // console.log('Alert message:', alertMessage);
        await dialog.accept();
    });
    await this.page.getByRole('button', { name: 'Login' }).click({ force: true });//force click to bypass any potential issues with the button being covered or not interactable
    console.log('Step: Clicked Login');
});

Then('I should see a validation message {string}', async function (message: string) {
    expect(alertMessage).toBe(message);
    console.log('Step: Verification of login message');
});