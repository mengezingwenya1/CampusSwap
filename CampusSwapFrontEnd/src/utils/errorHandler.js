/**
 * Error Handling Utility
 * Provides user-friendly error messages and error processing
 */

// Map backend error messages to user-friendly messages
const ERROR_MESSAGES = {
  // Auth errors
  "401": "Unauthorized. Please log in again.",
  "403": "You don't have permission to perform this action.",
  "Email already exists": "This email is already registered. Please use a different email.",
  "Invalid credentials": "Email or password is incorrect. Please try again.",
  "User not found": "User not found. Please sign up to create an account.",
  "Password must": "Password must be at least 6 characters with letters and numbers.",
  
  // Product errors
  "Product not found": "This product no longer exists.",
  "Cannot delete": "You don't have permission to delete this product.",
  "Invalid price": "Please enter a valid price (1 - 1,000,000).",
  "Invalid category": "Please select a valid category.",
  
  // Cart/Order errors
  "Cart is empty": "Please add items to your cart before checkout.",
  "Out of stock": "This item is out of stock.",
  "Order failed": "Order placement failed. Please try again.",
  
  // Address errors
  "Invalid address": "Please enter a valid address.",
  "Postal code must be 4 digits": "Postal code must be exactly 4 digits.",
  
  // Payment errors
  "Invalid card number": "Invalid card number. Please check and try again.",
  "Card expired": "Your card has expired. Please use a different card.",
  "Payment declined": "Payment was declined. Please try again or use a different card.",
  "Transaction failed": "Transaction failed. Please try again.",
  
  // Network errors
  "Network error": "Network error. Please check your connection and try again.",
  "Connection timeout": "Connection timed out. Please try again.",
  "Failed to fetch": "Failed to fetch data. Please try again.",
  
  // File upload errors
  "File too large": "File is too large. Maximum size is 5MB.",
  "Invalid file type": "Invalid file type. Please upload an image (JPG, PNG, GIF).",
  "Upload failed": "Failed to upload file. Please try again.",
};

/**
 * Parse error response and return user-friendly message
 * @param {Error|string|Object} error - The error object
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error) => {
  if (!error) return "An unknown error occurred.";
  
  // Handle string errors
  if (typeof error === "string") {
    return ERROR_MESSAGES[error] || error;
  }
  
  // Handle error objects
  if (error instanceof Error) {
    const message = error.message || "";
    
    // Check for HTTP status codes in message
    for (const [key, value] of Object.entries(ERROR_MESSAGES)) {
      if (message.includes(key)) {
        return value;
      }
    }
    
    // Return original message if no mapping found
    return message || "An unknown error occurred.";
  }
  
  // Handle response objects
  if (error.response && error.response.data) {
    const data = error.response.data;
    const msg = data.message || data.error || data.msg || "";
    return getErrorMessage(msg);
  }
  
  return "An unknown error occurred.";
};

/**
 * Check if error is a network error
 */
export const isNetworkError = (error) => {
  if (!error) return false;
  const message = error.message || error.toString();
  return message.includes("Network") || message.includes("fetch") || message.includes("timeout");
};

/**
 * Check if error is a validation error
 */
export const isValidationError = (error) => {
  if (!error) return false;
  const message = error.message || error.toString();
  return (
    message.includes("required") ||
    message.includes("invalid") ||
    message.includes("must") ||
    message.includes("validation")
  );
};

/**
 * Check if error is an authentication error
 */
export const isAuthError = (error) => {
  if (!error) return false;
  const message = error.message || error.toString();
  return (
    message.includes("401") ||
    message.includes("unauthorized") ||
    message.includes("credentials") ||
    message.includes("not authenticated")
  );
};

/**
 * Check if error is a permission error
 */
export const isPermissionError = (error) => {
  if (!error) return false;
  const message = error.message || error.toString();
  return message.includes("403") || message.includes("permission") || message.includes("not allowed");
};

/**
 * Format error for logging
 */
export const formatErrorForLogging = (error) => {
  return {
    message: getErrorMessage(error),
    type: error?.name || "Error",
    timestamp: new Date().toISOString(),
    raw: error?.toString() || "",
  };
};

/**
 * Log error to console (development only)
 */
export const logError = (error, context = "") => {
  if (process.env.NODE_ENV === "development") {
    console.error(`[${context}]`, formatErrorForLogging(error));
  }
};

export default {
  getErrorMessage,
  isNetworkError,
  isValidationError,
  isAuthError,
  isPermissionError,
  formatErrorForLogging,
  logError,
};
