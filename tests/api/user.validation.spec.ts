import { test, expect } from '@playwright/test';
import { validateUserResponse } from '../../src/utils/responseValidator';
import { mockGetUser, fetchUser } from '../../src/api/userApiClient';
import {
  validUser,
  missingIdUser,
  invalidIdUser,
  emptyNameUser,
  invalidEmailUser,
  emptyRolesUser,
  fullyInvalidUser,
} from '../../src/fixtures/mockUsers';

// ---------------------------------------------------------------------------
// 1. Unit-style tests for the validator function
// ---------------------------------------------------------------------------

test.describe('validateUserResponse() – field-level rules', () => {

  test('passes for a fully valid user object', () => {
    const result = validateUserResponse(validUser);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('fails when id is missing', () => {
    const result = validateUserResponse(missingIdUser);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('id is missing');
  });

  test('fails when id is a non-numeric string', () => {
    const result = validateUserResponse(invalidIdUser);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('id must be numeric'))).toBe(true);
  });

  test('fails when name is an empty string', () => {
    const result = validateUserResponse(emptyNameUser);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('non-empty string'))).toBe(true);
  });

  test('fails when email has an invalid format', () => {
    const result = validateUserResponse(invalidEmailUser);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('invalid format'))).toBe(true);
  });

  test('fails when roles array is empty', () => {
    const result = validateUserResponse(emptyRolesUser);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('roles array must contain at least one role');
  });

  test('collects all errors for a fully invalid object', () => {
    const result = validateUserResponse(fullyInvalidUser);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(4);
  });

  test('fails gracefully when the input is not an object', () => {
    const result = validateUserResponse('not-an-object');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Response body is not an object');
  });

  test('fails gracefully when the input is null', () => {
    const result = validateUserResponse(null);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Response body is not an object');
  });

});

// ---------------------------------------------------------------------------
// 2. Integration-style tests – mocked HTTP via Playwright page.route()
// ---------------------------------------------------------------------------

test.describe('Mock API – GET /api/user/:id', () => {

  test('returns 200 and a valid user payload', async ({ page }) => {
    await mockGetUser(page, 101, validUser, 200);

    const { status, body } = await fetchUser(page, 101);

    expect(status).toBe(200);
    const result = validateUserResponse(body);
    expect(result.valid).toBe(true);
  });

  test('returns correct id, name, email and roles values', async ({ page }) => {
    await mockGetUser(page, 101, validUser, 200);

    const { body } = await fetchUser(page, 101);
    const user = body as typeof validUser;

    expect(user.id).toBe(101);
    expect(user.name).toBe('Test');
    expect(user.email).toBe('test@example.com');
    expect(user.roles).toContain('ADMIN');
    expect(user.roles).toContain('USER');
  });

  test('returns 404 and an error body when user is not found', async ({ page }) => {
    await mockGetUser(page, 999, { error: 'User not found' }, 404);

    const { status, body } = await fetchUser(page, 999);

    expect(status).toBe(404);
    expect((body as { error: string }).error).toBe('User not found');
  });

  test('validates that a mocked invalid payload is caught', async ({ page }) => {
    await mockGetUser(page, 102, invalidEmailUser, 200);

    const { status, body } = await fetchUser(page, 102);

    expect(status).toBe(200);
    const result = validateUserResponse(body);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('invalid format'))).toBe(true);
  });

  test('validates that a mocked missing-id payload is caught', async ({ page }) => {
    await mockGetUser(page, 103, missingIdUser, 200);

    const { body } = await fetchUser(page, 103);
    const result = validateUserResponse(body);

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('id is missing');
  });

  test('validates that a mocked empty-roles payload is caught', async ({ page }) => {
    await mockGetUser(page, 104, emptyRolesUser, 200);

    const { body } = await fetchUser(page, 104);
    const result = validateUserResponse(body);

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('roles array must contain at least one role');
  });

});
