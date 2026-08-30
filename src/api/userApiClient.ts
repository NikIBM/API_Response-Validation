import type { Page } from '@playwright/test';
import type { UserResponse } from '../types/user.types';

export const MOCK_BASE_URL = 'https://mock-api.example.com';

/**
 * Registers a mock route on `page` for GET /api/user/:id.
 * Responds with the provided body and status code.
 */
export async function mockGetUser(
  page: Page,
  userId: number | string,
  responseBody: unknown,
  statusCode = 200,
): Promise<void> {
  await page.route(`${MOCK_BASE_URL}/api/user/${userId}`, (route) => {
    route.fulfill({
      status: statusCode,
      contentType: 'application/json',
      body: JSON.stringify(responseBody),
    });
  });
}

/**
 * Fetches the mocked user endpoint via the page's fetch context.
 * Returns the parsed JSON body and the HTTP status code.
 */
export async function fetchUser(
  page: Page,
  userId: number | string,
): Promise<{ status: number; body: unknown }> {
  const response = await page.evaluate(
    async ([url, id]) => {
      const res = await fetch(`${url}/api/user/${id}`);
      const body = await res.json();
      return { status: res.status, body };
    },
    [MOCK_BASE_URL, String(userId)] as [string, string],
  );
  return response;
}
