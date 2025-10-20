/**
 * Validation Rules & Constants
 *
 * Business rules and validation constraints used across the application.
 */

// ============================================================================
// TRANSACTION VALIDATION
// ============================================================================

export const TRANSACTION_VALIDATION = {
  // Amount constraints
  MIN_AMOUNT: 0.01,
  MAX_AMOUNT: 999999999.99,

  // Description constraints
  MIN_DESCRIPTION_LENGTH: 1,
  MAX_DESCRIPTION_LENGTH: 200,

  // Date constraints
  MAX_FUTURE_DAYS: 0, // Cannot add transactions in the future
  MAX_PAST_YEARS: 10, // Cannot add transactions older than 10 years
};

// ============================================================================
// BUDGET VALIDATION
// ============================================================================

export const BUDGET_VALIDATION = {
  // Limit constraints
  MIN_LIMIT: 0.01,
  MAX_LIMIT: 999999999.99,

  // Budget period
  DEFAULT_PERIOD: "monthly",
  VALID_PERIODS: ["daily", "weekly", "monthly", "yearly"],
};

// ============================================================================
// FORM VALIDATION RULES
// ============================================================================

export const VALIDATION_RULES = {
  // Required field
  required: {
    message: "This field is required",
    validate: (value) => {
      if (typeof value === "string") {
        return value.trim().length > 0;
      }
      return value !== null && value !== undefined && value !== "";
    },
  },

  // Positive number
  positiveNumber: {
    message: "Must be a positive number",
    validate: (value) => {
      const num = Number(value);
      return !isNaN(num) && num > 0;
    },
  },

  // Valid amount
  validAmount: {
    message: `Amount must be between $${TRANSACTION_VALIDATION.MIN_AMOUNT} and $${TRANSACTION_VALIDATION.MAX_AMOUNT}`,
    validate: (value) => {
      const num = Number(value);
      return (
        !isNaN(num) &&
        num >= TRANSACTION_VALIDATION.MIN_AMOUNT &&
        num <= TRANSACTION_VALIDATION.MAX_AMOUNT
      );
    },
  },

  // Valid description
  validDescription: {
    message: `Description must be between ${TRANSACTION_VALIDATION.MIN_DESCRIPTION_LENGTH} and ${TRANSACTION_VALIDATION.MAX_DESCRIPTION_LENGTH} characters`,
    validate: (value) => {
      const trimmed = value.trim();
      return (
        trimmed.length >= TRANSACTION_VALIDATION.MIN_DESCRIPTION_LENGTH &&
        trimmed.length <= TRANSACTION_VALIDATION.MAX_DESCRIPTION_LENGTH
      );
    },
  },

  // Valid date
  validDate: {
    message: "Invalid date",
    validate: (value) => {
      const date = new Date(value);
      const now = new Date();
      const maxPast = new Date();
      maxPast.setFullYear(
        now.getFullYear() - TRANSACTION_VALIDATION.MAX_PAST_YEARS
      );

      return !isNaN(date.getTime()) && date <= now && date >= maxPast;
    },
  },

  // Email format
  email: {
    message: "Invalid email address",
    validate: (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value);
    },
  },
};

// ============================================================================
// ERROR MESSAGES
// ============================================================================

export const ERROR_MESSAGES = {
  // Transaction errors
  INVALID_AMOUNT: "Please enter a valid amount",
  AMOUNT_TOO_LOW: `Amount must be at least $${TRANSACTION_VALIDATION.MIN_AMOUNT}`,
  AMOUNT_TOO_HIGH: `Amount cannot exceed $${TRANSACTION_VALIDATION.MAX_AMOUNT}`,
  DESCRIPTION_REQUIRED: "Description is required",
  DESCRIPTION_TOO_LONG: `Description cannot exceed ${TRANSACTION_VALIDATION.MAX_DESCRIPTION_LENGTH} characters`,
  CATEGORY_REQUIRED: "Please select a category",
  INVALID_DATE: "Please enter a valid date",
  FUTURE_DATE: "Cannot add transactions in the future",

  // Budget errors
  INVALID_LIMIT: "Please enter a valid budget limit",
  LIMIT_TOO_LOW: `Budget limit must be at least $${BUDGET_VALIDATION.MIN_LIMIT}`,
  LIMIT_TOO_HIGH: `Budget limit cannot exceed $${BUDGET_VALIDATION.MAX_LIMIT}`,
  CATEGORY_ALREADY_EXISTS: "Budget for this category already exists",

  // General errors
  REQUIRED_FIELD: "This field is required",
  GENERIC_ERROR: "An error occurred. Please try again",
  NETWORK_ERROR: "Network error. Please check your connection",
  STORAGE_ERROR: "Failed to save data. Please try again",
};
