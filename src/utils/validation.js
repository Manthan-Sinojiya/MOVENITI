/**
 * Validation utilities for MOVENITI forms
 */

export const validateEmail = (email) => {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase().trim());
};

export const validatePhone = (phone) => {
  if (!phone) return false;
  // Accepts 7 to 15 digit phone numbers with optional country code (+91, etc.)
  const digits = String(phone).replace(/[^0-9]/g, '');
  return digits.length >= 7 && digits.length <= 15;
};
