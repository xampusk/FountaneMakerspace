export const isValidEmail = (text: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(text);
};

export const isValidPhone = (text: string) => {
  const phoneRegex = /^[+]?[0-9]{10,15}$/;
  return phoneRegex.test(text);
};

export const validateEmailOrPhone = (text: string) => {
  if (isValidEmail(text)) return { type: 'email', valid: true };
  if (isValidPhone(text)) return { type: 'phone', valid: true };
  return { type: null, valid: false };
};

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};