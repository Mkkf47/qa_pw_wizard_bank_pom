import { expect } from '@playwright/test';

export class BankManagerMainPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager');
  }

  async assertAddCustomerButtonVisible() {
    await expect(this.page.getByRole('button', { name: 'Add Customer' })).toBeVisible();
  }

  async assertOpenAccountButtonVisible() {
    await expect(this.page.getByRole('button', { name: 'Open Account' })).toBeVisible();
  }

  async assertCustomersButtonVisible() {
    await expect(this.page.getByRole('button', { name: 'Customers' })).toBeVisible();
  }
}
