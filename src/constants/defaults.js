/**
 * Default Values
 *
 * Default configurations and fallback values used throughout the application.
 */

// ============================================================================
// CURRENCY & FORMATTING
// ============================================================================

export const DEFAULTS = {
  // Currency settings
  CURRENCY: "USD",
  CURRENCY_SYMBOL: "$",
  CURRENCY_DECIMALS: 2,

  // Date formatting
  DATE_FORMAT: "MMM d, yyyy",
  DATE_FORMAT_SHORT: "MM/dd/yyyy",
  DATE_FORMAT_LONG: "MMMM d, yyyy",
  DATETIME_FORMAT: "MMM d, yyyy h:mm a",

  // Number formatting
  LOCALE: "en-US",

  // Pagination
  ITEMS_PER_PAGE: 10,
  MAX_ITEMS_PER_PAGE: 100,

  // Chart settings
  CHART_HEIGHT: 300,
  CHART_COLORS: 8, // Number of distinct colors for charts

  // Transaction defaults
  DEFAULT_TRANSACTION_TYPE: "expense",
  DEFAULT_EXPENSE_CATEGORY: "Other",
  DEFAULT_INCOME_CATEGORY: "Other",

  // Budget defaults
  DEFAULT_BUDGET_PERIOD: "monthly",
  DEFAULT_BUDGET_LIMIT: 0,

  // UI settings
  ANIMATION_DURATION: 200, // milliseconds
  TOAST_DURATION: 3000, // milliseconds
  DEBOUNCE_DELAY: 300, // milliseconds

  // Export settings
  EXPORT_FILENAME: "transactions",
  EXPORT_DATE_FORMAT: "yyyy-MM-dd",
};

// ============================================================================
// BREAKPOINTS (matching Tailwind CSS)
// ============================================================================

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
};

// ============================================================================
// LIMITS
// ============================================================================

export const LIMITS = {
  // Transaction limits
  MAX_TRANSACTIONS_DISPLAY: 1000,
  MAX_TRANSACTION_HISTORY_MONTHS: 24,

  // Budget limits
  MAX_BUDGETS: 50,
  MAX_BUDGET_CATEGORIES: 20,

  // Export limits
  MAX_EXPORT_RECORDS: 10000,

  // Search/Filter
  MAX_SEARCH_RESULTS: 100,
};

// ============================================================================
// REPORT PERIODS
// ============================================================================

export const REPORT_PERIODS = {
  THIS_MONTH: "this_month",
  LAST_MONTH: "last_month",
  THIS_YEAR: "this_year",
  LAST_YEAR: "last_year",
  LAST_30_DAYS: "last_30_days",
  LAST_90_DAYS: "last_90_days",
  LAST_365_DAYS: "last_365_days",
  CUSTOM: "custom",
};

// ============================================================================
// SORT OPTIONS
// ============================================================================

export const SORT_OPTIONS = {
  DATE_DESC: "date_desc",
  DATE_ASC: "date_asc",
  AMOUNT_DESC: "amount_desc",
  AMOUNT_ASC: "amount_asc",
  CATEGORY_ASC: "category_asc",
  DESCRIPTION_ASC: "description_asc",
};

// ============================================================================
// VIEW MODES
// ============================================================================

export const VIEW_MODES = {
  LIST: "list",
  GRID: "grid",
  COMPACT: "compact",
};
