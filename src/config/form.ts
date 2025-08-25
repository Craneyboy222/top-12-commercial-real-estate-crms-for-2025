/* Form configuration */
export const FORM_CONFIG = {
  validationRules: {
    username: {
      minLength: 3,
      maxLength: 30,
      regex: /^[a-zA-Z0-9]+$/
    },
    email: {
      regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    },
    password: {
      minLength: 8,
      maxLength: 100,
      regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
    }
  },
  recaptchaSiteKey: 'your-recaptcha-site-key', // Google reCAPTCHA site key
  maxFileSize: 10485760 // Max file upload size: 10MB
};