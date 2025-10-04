import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { DataTable } from '@cucumber/cucumber';

interface PageElements {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  countryDropDown: string;
  registerButton: string;
  termsCheckBox: string;
  message: string;
}

const elements: PageElements = {
  firstName: "#firstName",
  lastName: "#lastName",
  email: "#emailAddress",
  password: "#password",
  phone: "#phone",
  countryDropDown: "#countries_dropdown_menu",
  registerButton: "button[type=submit]",
  termsCheckBox: "#exampleCheck1",
  message: "#message"
};

const getTextValue = (fullText: string | null, label: string): string => {
  return fullText?.split(label)[1]?.trim() || '';
};

Given('I am on the bugs form page', async function(this: CustomWorld) {
  await this.page.goto('https://qa-practice.netlify.app/bugs-form');
});

Given('I should see the challenge title {string}', async function(this: CustomWorld, title: string) {
  await expect(this.page.locator('#content h2')).toContainText(title);
});

Then('the first name field should be editable', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.firstName).isEditable()).toBeTruthy();
});

Then('the last name field should be editable', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.lastName).isEditable()).toBeTruthy();
});

Then('the phone field should be editable', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.phone).isEditable()).toBeTruthy();
});

Then('the email field should be editable', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.email).isEditable()).toBeTruthy();
});

Then('the password field should be editable', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.password).isEditable()).toBeTruthy();
});

Then('the country dropdown should be editable', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.countryDropDown).isEditable()).toBeTruthy();
});

Then('the register button should be enabled', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.registerButton).isEnabled()).toBeTruthy();
});

Then('the terms checkbox should be enabled', async function(this: CustomWorld) {
  expect(await this.page.locator(elements.termsCheckBox).isEnabled()).toBeTruthy();
});

When('I fill in the following details:', async function(this: CustomWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    switch(row.field) {
      case 'firstName':
        await this.page.fill(elements.firstName, row.value);
        break;
      case 'lastName':
        await this.page.fill(elements.lastName, row.value);
        break;
      case 'phone':
        await this.page.fill(elements.phone, row.value);
        break;
      case 'email':
        await this.page.fill(elements.email, row.value);
        break;
      case 'password':
        await this.page.fill(elements.password, row.value);
        break;
      case 'country':
        await this.page.selectOption(elements.countryDropDown, row.value);
        break;
    }
  }
});

When('I click the register button', async function(this: CustomWorld) {
  await this.page.click(elements.registerButton);
});

Then('I should see the success message', async function(this: CustomWorld) {
  const isVisible = await this.page.isVisible(elements.message);
  expect(isVisible).toBeTruthy();
});

Then('the message should contain {string}', async function(this: CustomWorld, expectedText: string) {
  await expect(this.page.locator(elements.message)).toContainText(expectedText);
});

Then('the registered details should be displayed correctly:', async function(this: CustomWorld, dataTable: DataTable) {
  const expectedData: Record<string, string> = {};
  for (const row of dataTable.hashes()) {
    expectedData[row.field] = row.value;
  }

  if (expectedData.firstName) {
    const firstName = await this.page.locator("#resultFn").textContent();
    expect(getTextValue(firstName, ":")).toEqual(expectedData.firstName);
  }
  if (expectedData.lastName) {
    const lastName = await this.page.locator("#resultLn").textContent();
    expect(getTextValue(lastName, ":")).toEqual(expectedData.lastName);
  }
  if (expectedData.phone) {
    const phone = await this.page.locator("#resultPhone").textContent();
    expect(getTextValue(phone, ":")).toEqual(expectedData.phone);
  }
  if (expectedData.country) {
    const country = await this.page.locator("#country").textContent();
    expect(getTextValue(country, ":")).toEqual(expectedData.country);
  }
  if (expectedData.email) {
    const email = await this.page.locator("#resultEmail").textContent();
    expect(getTextValue(email, ":")).toEqual(expectedData.email);
  }
});

Then('I should see the correct labels:', async function(this: CustomWorld, dataTable: DataTable) {
  const labels = dataTable.hashes();
  for (const labelData of labels) {
    let selector: string;
    switch (labelData.field) {
      case 'firstName':
        selector = "label[for='firstName']";
        break;
      case 'lastName':
        selector = "label[for='lastName']";
        break;
      case 'email':
        selector = "label[for='exampleInputEmail1']";
        break;
      case 'password':
        selector = "label[for='exampleInputPassword1']";
        break;
      case 'terms':
        selector = "label[for='exampleCheck1']";
        break;
      case 'country':
        selector = "//select[@id='countries_dropdown_menu']/../label";
        break;
      case 'phone':
        selector = "//input[@id='phone']/../label";
        break;
      default:
        throw new Error(`Unknown field: ${labelData.field}`);
    }
    await expect(this.page.locator(selector)).toContainText(labelData.label);
  }
});

When('I fill in the form with the following details:', async function(this: CustomWorld, dataTable: DataTable) {
  const data = dataTable.hashes()[0];
  await this.page.fill(elements.firstName, data.firstName);
  await this.page.fill(elements.lastName, data.lastName);
  await this.page.fill(elements.phone, data.phone);
  await this.page.fill(elements.email, data.email);
  await this.page.fill(elements.password, data.password);
  await this.page.selectOption(elements.countryDropDown, data.country);
});

Then('I should see the error message {string}', async function(this: CustomWorld, expectedMessage: string) {
  const isVisible = await this.page.isVisible(elements.message);
  expect(isVisible).toBeTruthy();
  const message = await this.page.locator(elements.message).textContent();
  expect(message).toEqual(expectedMessage);
});
