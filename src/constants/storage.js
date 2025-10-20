/**
 * Storage Keys
 *
 * Centralized storage keys for localStorage, sessionStorage, etc.
 * Prevents typos and makes it easy to migrate storage solutions.
 */

export const STORAGE_KEYS = {
  // Transaction Data
  TRANSACTIONS: "expense_tracker_transactions",

  // Budget Data
  BUDGETS: "expense_tracker_budgets",

  // User Preferences
  USER_PREFERENCES: "expense_tracker_user_preferences",
  THEME: "expense_tracker_theme",

  // Authentication (future use)
  AUTH_TOKEN: "expense_tracker_auth_token",
  USER_DATA: "expense_tracker_user_data",

  // App State
  LAST_SYNC: "expense_tracker_last_sync",
  APP_VERSION: "expense_tracker_app_version",

  // Filters & UI State
  TRANSACTION_FILTERS: "expense_tracker_transaction_filters",
  DASHBOARD_LAYOUT: "expense_tracker_dashboard_layout",
};

/**
 * Storage key prefixes for namespacing
 */
export const STORAGE_PREFIX = "expense_tracker_";

/**
 * Get namespaced storage key
 * @param {string} key - Key name
 * @returns {string} - Prefixed key
 */
export const getStorageKey = (key) => {
  return `${STORAGE_PREFIX}${key}`;
};
