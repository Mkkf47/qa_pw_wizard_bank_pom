import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async assertManagerAddedNewCustomerDataVisible(firstName, lastName, postCode) {
    const lastRow = this.page.locator('table tbody tr').last();
    await expect(lastRow.locator('td').nth(0)).toHaveText(firstName);
    await expect(lastRow.locator('td').nth(1)).toHaveText(lastName);
    await expect(lastRow.locator('td').nth(2)).toHaveText(postCode);
  }

  async deleteCustomer(firstName) {
    await this.page.getByRole('row', { name: firstName }).getByRole('button').click();
  }

  async assertCustomerNotVisible(firstName) {
    await expect(this.page.getByRole('row', { name: firstName })).not.toBeVisible();
  }

  async assertCustomerAccountNumberNotEmpty(firstName) {
    const lastRow = this.page.locator('table tbody tr').last();
    await expect(lastRow.locator('td').nth(3)).not.toBeEmpty();
  }

  async searchForCustomer(query) {
    await this.page.getByPlaceholder('Search Customer').fill(query);
  }

  async assertOneRowPresent() {
    await expect(this.page.locator('table tbody tr')).toHaveCount(1);
  }

  async deleteAllCustomers() {
    let rows = this.page.locator('table tbody tr');
    while (await rows.count() > 0) {
      const lastRow = rows.last();
      await lastRow.getByRole('button').click();
      await this.page.waitForTimeout(100); 
      rows = this.page.locator('table tbody tr');
    }
    }
  }