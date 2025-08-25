import * as yup from 'yup';

export const emailSchema = yup.string().email('Invalid email format');
export const passwordSchema = yup.string().min(8, 'Password is too short').required('Password is required');

export const validateEmail = (email: string) => emailSchema.validate(email);
export const validatePassword = (password: string) => passwordSchema.validate(password);