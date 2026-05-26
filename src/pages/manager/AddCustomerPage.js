import { expect } from '@playwright/test';

export class AddCustomerPage {
  constructor(page) {
    this.page = page;
  };

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/addCust',);
  };

  async fillCustomerDetails(firstName, lastName, postCode) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Post Code').fill(postCode);
  };

  async fillFirstName(firstName) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
  };

  async fillLastName(lastName) {
    await this.page.getByPlaceholder('Last Name').fill(lastName);
  };

  async fillPostCode(postCode) {
    await this.page.getByPlaceholder('Post Code').fill(postCode);
  };

  async clickAddCustomer() {
    await this.page.getByRole('form').getByRole('button', { name: 'Add Customer' }).click();
  };

  async clickCustomersButton() {
    await this.page.getByRole('button', { name: 'Customers' }).click();
  };

  async clickOpenAccount() {
    await this.page.getByRole('button', { name: 'Open Account' }).click();
  };
};
