/**
 * Validation utilities for user inputs
 */

/**
 * Validates project title
 * @param title - Project title to validate
 * @returns Validation result with error message if invalid
 */
export function validateProjectTitle(title: string): { isValid: boolean; error?: string } {
  const trimmed = title.trim();

  if (trimmed.length === 0) {
    return { isValid: false, error: 'Project title is required' };
  }

  if (trimmed.length < 2) {
    return { isValid: false, error: 'Project title must be at least 2 characters' };
  }

  if (trimmed.length > 100) {
    return { isValid: false, error: 'Project title must be less than 100 characters' };
  }

  return { isValid: true };
}

/**
 * Validates tagline
 * @param tagline - Tagline to validate
 * @returns Validation result with error message if invalid
 */
export function validateTagline(tagline: string): { isValid: boolean; error?: string } {
  const trimmed = tagline.trim();

  if (trimmed.length > 200) {
    return { isValid: false, error: 'Tagline must be less than 200 characters' };
  }

  return { isValid: true };
}

/**
 * Sanitizes user input by removing potentially harmful characters
 * @param input - Raw user input
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/\s+/g, ' '); // Normalize whitespace
}

/**
 * Validates email format
 * @param email - Email to validate
 * @returns True if valid email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates URL format
 * @param url - URL to validate
 * @returns True if valid URL format
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
