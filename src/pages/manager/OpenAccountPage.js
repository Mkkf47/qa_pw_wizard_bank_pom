import { expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/openAccount',
    );
  }
  
  async selectCurrencyDollar() {
    await this.page.locator('#currency').selectOption('Dollar');
  }

  async selectCurrencyPound() {
    await this.page.locator('#currency').selectOption('Pound');
  }

  async selectCurrencyRupee() {
    await this.page.locator('#currency').selectOption('Rupee');
  }

  async assertCurrencyDollarSelected() {
    await expect(this.page.locator('#currency')).toHaveValue('Dollar');
  }

  async assertCurrencyPoundSelected() {
    await expect(this.page.locator('#currency')).toHaveValue('Pound');
  }

  async assertCurrencyRupeeSelected() {
    await expect(this.page.locator('#currency')).toHaveValue('Rupee');
  }

  /**
   * Selects a customer from the dropdown by their visible name.
   * @param {string} customerName - The name of the customer to select.
   */
  async selectCustomer(customerName) {
    await this.page.getByTestId('userSelect').selectOption(customerName);
  }

  async clickProcessButton() {
    await this.page.getByRole('button', { name: 'Process' }).click();
  }

  async clickCustomersButton() {
    await this.page.getByRole('button', { name: 'Customers' }).click();
  }
}
