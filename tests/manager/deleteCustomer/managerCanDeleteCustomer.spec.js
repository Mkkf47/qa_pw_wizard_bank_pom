import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test.describe('Manager can delete customer', () => {
  let addCustomerPage;
  let customersListPage;
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const postCode = faker.location.zipCode();

  test.beforeEach(async ({ page }) => {
    addCustomerPage = new AddCustomerPage(page);
    customersListPage = new CustomersListPage(page);
    await addCustomerPage.open();
    await addCustomerPage.fillCustomerDetails(firstName, lastName, postCode);
    await addCustomerPage.clickAddCustomer();
    /* 
    Pre-conditons:
    1. Open Add Customer page.
    2. Fill the First Name.  
    3. Fill the Last Name.
    4. Fill the Postal Code.
    5. Click [Add Customer].
    */
  });

  test('should delete customer and verify removal', async ({ page }) => {    
    await addCustomerPage.clickCustomersButton();
    await customersListPage.assertManagerAddedNewCustomerDataVisible(firstName, lastName, postCode);
    await customersListPage.deleteCustomer(firstName);
    await customersListPage.assertCustomerNotVisible(firstName);
    await page.reload();
    await customersListPage.assertCustomerNotVisible(firstName);
    /* 
    Test:
    1. Open Customers page.
    2. Click [Delete] for the row with customer name.
    3. Assert customer row is not present in the table. 
    4. Reload the page.
    5. Assert customer row is not present in the table. 
    */
  });
});
