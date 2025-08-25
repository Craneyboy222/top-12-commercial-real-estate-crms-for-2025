import * as yup from 'yup';

export const validate = async (schema: yup.ObjectSchema, data: any): Promise<void> => {
  return await schema.validate(data, { abortEarly: false });
};