/* Error types */

/**
 * Represents a generic error response.
 */
export interface ErrorResponse {
  message: string;
  code: number;
}

/**
 * Represents an API error response.
 */
export interface APIError extends ErrorResponse {
  details?: any;
}
