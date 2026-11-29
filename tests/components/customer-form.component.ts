import { type Locator } from '@playwright/test';
import { type Customer } from '../data/factories';

// Variant 11. SauceDemo uses one shared error message, so each field has
// its own logical locator filtered by the corresponding message text.
export class CustomerForm {
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  readonly error: Locator;
  readonly firstNameError: Locator;
  readonly lastNameError: Locator;
  readonly postalCodeError: Locator;

  constructor(root: Locator) {
    this.firstName = root.getByTestId('firstName');
    this.lastName = root.getByTestId('lastName');
    this.postalCode = root.getByTestId('postalCode');
    this.continueButton = root.getByRole('button', { name: 'Continue', exact: true });
    this.error = root.getByTestId('error');
    this.firstNameError = this.error.filter({ hasText: 'First Name is required' });
    this.lastNameError = this.error.filter({ hasText: 'Last Name is required' });
    this.postalCodeError = this.error.filter({ hasText: 'Postal Code is required' });
  }

  async fillCustomer(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
  }

  async submit(): Promise<void> { await this.continueButton.click(); }
}
