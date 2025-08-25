/* Validation types */

/**
 * Represents a validation error message.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the result of a validation operation.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
