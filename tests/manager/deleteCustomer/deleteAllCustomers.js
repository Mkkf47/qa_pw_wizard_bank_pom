import { expect, test } from '@playwright/test';
import { customersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager can delete all customers', async ({ page }) => {
    const customersList = new customersListPage(page);
    await customersList.open();
});