import { expect, test } from '@playwright/test';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager can delete all customers', async ({ page }) => {
    const customersListPage = new CustomersListPage(page);
    await customersListPage.open();
    await customersListPage.deleteAllCustomers();
    await expect(page.locator('table tbody tr')).toHaveCount(0);
    await expect(page.locator('.customer-row')).toHaveCount(0);
});