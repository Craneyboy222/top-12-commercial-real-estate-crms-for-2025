export const successResponse = (data: any) => ({ success: true, data });
export const errorResponse = (message: string, code: number = 500) => ({ success: false, message, code });