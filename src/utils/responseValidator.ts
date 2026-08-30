import type { UserResponse, ValidationResult } from '../types/user.types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates a User API response object against the required field rules:
 *  - id   : must exist and be numeric (finite number)
 *  - name : must exist and be a non-empty string
 *  - email: must exist and match a valid email format
 *  - roles: must exist and contain at least one entry
 */
export function validateUserResponse(data: unknown): ValidationResult {
  const errors: string[] = [];

  if (data === null || typeof data !== 'object') {
    return { valid: false, errors: ['Response body is not an object'] };
  }

  const user = data as Record<string, unknown>;

  // id – must exist and be a finite number
  if (user['id'] === undefined || user['id'] === null) {
    errors.push('id is missing');
  } else if (typeof user['id'] !== 'number' || !isFinite(user['id'])) {
    errors.push(`id must be numeric, received: ${JSON.stringify(user['id'])}`);
  }

  // name – must exist and be a non-empty string
  if (user['name'] === undefined || user['name'] === null) {
    errors.push('name is missing');
  } else if (typeof user['name'] !== 'string' || user['name'].trim() === '') {
    errors.push(`name must be a non-empty string, received: ${JSON.stringify(user['name'])}`);
  }

  // email – must exist and match a valid email format
  if (user['email'] === undefined || user['email'] === null) {
    errors.push('email is missing');
  } else if (typeof user['email'] !== 'string' || !EMAIL_REGEX.test(user['email'])) {
    errors.push(`email has an invalid format, received: ${JSON.stringify(user['email'])}`);
  }

  // roles – must exist and contain at least one role
  if (user['roles'] === undefined || user['roles'] === null) {
    errors.push('roles is missing');
  } else if (!Array.isArray(user['roles'])) {
    errors.push(`roles must be an array, received: ${JSON.stringify(user['roles'])}`);
  } else if ((user['roles'] as unknown[]).length === 0) {
    errors.push('roles array must contain at least one role');
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Asserts that the given data is a fully valid UserResponse.
 * Throws a descriptive error if validation fails.
 */
export function assertValidUser(data: unknown): asserts data is UserResponse {
  const result = validateUserResponse(data);
  if (!result.valid) {
    throw new Error(`User response validation failed:\n  - ${result.errors.join('\n  - ')}`);
  }
}
