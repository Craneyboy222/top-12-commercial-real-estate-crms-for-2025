import { checkSchema } from 'express-validator';

export const userRegistrationValidation = checkSchema({
  username: {
    isLength: {
      options: { min: 5 },
      errorMessage: 'Username must be at least 5 characters long'
    }
  },
  email: {
    isEmail: true,
    errorMessage: 'Invalid email format'
  },
  password: {
    isLength: {
      options: { min: 8 },
      errorMessage: 'Password must be at least 8 characters long'
    }
  }
});