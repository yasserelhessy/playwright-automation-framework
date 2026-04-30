import { When } from "@cucumber/cucumber";

When('I click on the {string} button', async function (button: string) {
  const selectors: Record<string, string> = {
    'Contact Us': 'CONTACT US Contact Us Form',
    'Login Portal': 'LOGIN PORTAL'
  };

  const [newPage] = await Promise.all([
    this.context.waitForEvent('page'),
    this.page.getByRole('link', { name: selectors[button] }).click()
  ]);

  this.page = newPage;
  await this.page.waitForLoadState();

  console.log(`Switched to ${button} page`);
});



// When('I click on the Contact Us button', async function () {
//   const [newPage] = await Promise.all([
//     this.context.waitForEvent('page'),
//     this.page.getByRole('link', { name: 'CONTACT US Contact Us Form' }).click()
//   ]);

//   this.page = newPage;
//   await this.page.waitForLoadState();

//   console.log('Step2: Switched to Contact Us page');
// });

// When('I click on the Login Portal button', async function () {
//   const [newPage] = await Promise.all([
//     this.context.waitForEvent('page'),
//     this.page.getByRole('link', { name: 'LOGIN PORTAL' }).click()
//   ]);

//   this.page = newPage;
//   await this.page.waitForLoadState();

//   console.log('Step2: Switched to Login Portal page');
// });