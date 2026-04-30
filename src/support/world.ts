import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from 'playwright';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  shared: any = {}; // for future data sharing

  //Base URL for the application under test
  private baseURL?: string;

  //Person
  private firstName?: string;
  private lastName?: string;
  private emailAddress?: string;

  //Setters and getters for baseURL
  setBaseURL(url: string) {
    this.baseURL = url;

  }

  setFirstName(firstName: string) {
    this.firstName = firstName;
  }
  setLastName(lastName: string) {
    this.lastName = lastName;
  }
  setEmailAddress(emailAddress: string) {
    this.emailAddress = emailAddress;
  }
  //Getters
  getBaseURL(): string | undefined {
    return this.baseURL;
  }
  getFirstName(): string | undefined {
    return this.firstName;
  }
  getLastName(): string | undefined {
    return this.lastName;
  }
  getEmailAddress(): string | undefined {
    return this.emailAddress;
  }
}
  //Tell Cucumber to use our custom world implementation
  setWorldConstructor(CustomWorld);
