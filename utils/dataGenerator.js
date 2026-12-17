import { randomBytes } from 'node:crypto';
import data from '../test-data/employeeData.json' with { type: 'json' };

export function newEmployee() {
  const token = randomBytes(4).toString('hex');
  return {
    id: 'PW' + token,
    firstName: data.firstName,
    lastName: data.lastNamePrefix + token,
  };
}
