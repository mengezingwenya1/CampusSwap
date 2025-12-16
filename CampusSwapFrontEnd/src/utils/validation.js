/**
 * Validation Utility Functions
 * Provides sanitization and validation for form inputs
 */

// Email validation
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Password validation (min 6 chars, at least 1 letter and 1 number)
export const validatePassword = (password) => {
  if (!password || password.length < 6) return false;
  return /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
};

// Card number validation (Luhn algorithm)
export const validateCardNumber = (cardNumber) => {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length !== 16) return false;
  
  let sum = 0;
  let isEven = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
};

// Expiry date validation (MM/YY format)
export const validateExpiryDate = (expiryDate) => {
  if (!expiryDate || expiryDate.length !== 5) return false;
  const [month, year] = expiryDate.split("/");
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);
  
  if (m < 1 || m > 12) return false;
  
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;
  
  if (y < currentYear) return false;
  if (y === currentYear && m < currentMonth) return false;
  
  return true;
};

// CVV validation (3-4 digits)
export const validateCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv);
};

// Name validation (2-50 chars, letters and spaces only)
export const validateName = (name) => {
  if (!name || name.length < 2 || name.length > 50) return false;
  return /^[a-zA-Z\s]+$/.test(name);
};

// URL validation
export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Text sanitization (remove HTML tags and trim)
export const sanitizeText = (text) => {
  if (!text) return "";
  return text
    .replace(/<[^>]*>/g, "") // Remove HTML tags
    .trim();
};

// Product name validation (2-200 chars)
export const validateProductName = (name) => {
  const sanitized = sanitizeText(name);
  return sanitized.length >= 2 && sanitized.length <= 200;
};

// Product description validation (10-2000 chars)
export const validateProductDescription = (desc) => {
  const sanitized = sanitizeText(desc);
  return sanitized.length >= 10 && sanitized.length <= 2000;
};

// Price validation (positive number)
export const validatePrice = (price) => {
  const num = parseFloat(price);
  return !isNaN(num) && num > 0 && num <= 1000000;
};

// Postal code validation (South African format: 4 digits)
export const validatePostalCode = (code) => {
  return /^\d{4}$/.test(code);
};

// Address line validation
export const validateAddressLine = (address) => {
  const sanitized = sanitizeText(address);
  return sanitized.length >= 5 && sanitized.length <= 255;
};

// City name validation
export const validateCity = (city) => {
  const sanitized = sanitizeText(city);
  return sanitized.length >= 2 && sanitized.length <= 50;
};

// Batch validation error collector
export const validateForm = (fields, validators) => {
  const errors = {};
  Object.keys(validators).forEach((field) => {
    const validator = validators[field];
    if (!validator(fields[field])) {
      errors[field] = true;
    }
  });
  return Object.keys(errors).length === 0 ? null : errors;
};

export default {
  validateEmail,
  validatePassword,
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
  validateName,
  validateUrl,
  sanitizeText,
  validateProductName,
  validateProductDescription,
  validatePrice,
  validatePostalCode,
  validateAddressLine,
  validateCity,
  validateForm,
};
