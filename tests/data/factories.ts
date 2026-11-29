import { faker } from '@faker-js/faker';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}

export function seedFor(title: string): number {
  let hash = 0;
  for (const ch of title) hash = (Math.imul(hash, 31) + ch.charCodeAt(0)) | 0;
  return hash >>> 0;
}
