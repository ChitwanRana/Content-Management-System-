export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (password.length < 8) errors.push('Password must be at least 8 characters');
  if (password.length > 24) errors.push('Password must not exceed 24 characters');
  if (!/[A-Z]/.test(password)) errors.push('Password must include an uppercase letter');
  if (!/[0-9]/.test(password)) errors.push('Password must include a number');

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const validateOTP = (otp: string): boolean => {
  return /^\d{6}$/.test(otp);
};

export const validatePostTitle = (title: string): boolean => {
  return title.trim().length > 0 && title.trim().length <= 200;
};

export const validatePostContent = (content: string): boolean => {
  return content.trim().length > 10;
};
