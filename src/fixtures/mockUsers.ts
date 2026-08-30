import type { UserResponse } from '../types/user.types';

/** Happy-path user — all fields valid */
export const validUser: UserResponse = {
  id: 101,
  name: 'Test',
  email: 'test@example.com',
  roles: ['ADMIN', 'USER'],
};

/** User with missing id */
export const missingIdUser = {
  name: 'No ID User',
  email: 'noid@example.com',
  roles: ['USER'],
};

/** User with a non-numeric id */
export const invalidIdUser = {
  id: 'abc',
  name: 'Bad ID',
  email: 'badid@example.com',
  roles: ['USER'],
};

/** User with an empty name */
export const emptyNameUser = {
  id: 102,
  name: '',
  email: 'emptyname@example.com',
  roles: ['USER'],
};

/** User with an invalid email */
export const invalidEmailUser = {
  id: 103,
  name: 'Bad Email',
  email: 'not-an-email',
  roles: ['ADMIN'],
};

/** User with an empty roles array */
export const emptyRolesUser = {
  id: 104,
  name: 'No Roles',
  email: 'noroles@example.com',
  roles: [],
};

/** User with every field invalid */
export const fullyInvalidUser = {
  id: 'not-a-number',
  name: '   ',
  email: 'invalid-email',
  roles: [],
};
