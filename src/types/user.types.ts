/**
 * Represents the shape of a User API response.
 */
export interface UserResponse {
  id: number;
  name: string;
  email: string;
  roles: string[];
}

/**
 * Result returned by the response validator.
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export type UserRole = 'ADMIN' | 'USER' | 'GUEST' | string;
