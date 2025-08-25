import { useState } from 'react';

type ValidationRules<T> = {
  [K in keyof T]?: (value: T[K]) => string | null;
};

export function useValidation<T>(values: T, rules: ValidationRules<T>) {
  const [errors, setErrors] = useState<Partial<{ [K in keyof T]: string }>>({});

  const validate = () => {
    const validationErrors: Partial<{ [K in keyof T]: string }> = {};
    for (const key in rules) {
      const rule = rules[key];
      if (rule) {
        const error = rule(values[key]);
        if (error) {
          validationErrors[key] = error;
        }
      }
    }
    setErrors(validationErrors);
    return validationErrors;
  };

  return { errors, validate };
}