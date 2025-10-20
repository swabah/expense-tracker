/**
 * Category Definitions
 *
 * Central source of truth for all expense and income categories
 * with associated metadata (icons, colors, descriptions).
 */

// ============================================================================
// EXPENSE CATEGORIES
// ============================================================================

export const EXPENSE_CATEGORIES = [
  {
    id: "food",
    name: "Food",
    icon: "🍔",
    color: "#6404E0",
    description: "Groceries, restaurants, dining out",
  },
  {
    id: "transportation",
    name: "Transportation",
    icon: "🚗",
    color: "#B369FE",
    description: "Gas, public transit, ride-sharing",
  },
  {
    id: "entertainment",
    name: "Entertainment",
    icon: "🎬",
    color: "#F9FB7D",
    description: "Movies, games, hobbies, subscriptions",
  },
  {
    id: "utilities",
    name: "Utilities",
    icon: "⚡",
    color: "#E2C5FF",
    description: "Electric, water, internet, phone",
  },
  {
    id: "shopping",
    name: "Shopping",
    icon: "🛍️",
    color: "#FB4B4B",
    description: "Clothing, electronics, household items",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "🏥",
    color: "#186640",
    description: "Medical, dental, prescriptions, insurance",
  },
  {
    id: "gifts",
    name: "Gifts",
    icon: "🎁",
    color: "#ff9500",
    description: "Presents, donations, charitable giving",
  },
  {
    id: "other",
    name: "Other",
    icon: "📦",
    color: "#D9D9D9",
    description: "Miscellaneous expenses",
  },
];

// ============================================================================
// INCOME CATEGORIES
// ============================================================================

export const INCOME_CATEGORIES = [
  {
    id: "salary",
    name: "Salary",
    icon: "💼",
    color: "#186640",
    description: "Regular employment income",
  },
  {
    id: "freelance",
    name: "Freelance",
    icon: "💻",
    color: "#B369FE",
    description: "Contract work, consulting",
  },
  {
    id: "investment",
    name: "Investment",
    icon: "📈",
    color: "#6404E0",
    description: "Dividends, interest, capital gains",
  },
  {
    id: "gift",
    name: "Gift",
    icon: "🎁",
    color: "#F9FB7D",
    description: "Gifts received, bonuses",
  },
  {
    id: "other",
    name: "Other",
    icon: "💰",
    color: "#D9D9D9",
    description: "Miscellaneous income",
  },
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get all categories (both expense and income)
 * @returns {Array} - All categories
 */
export const getAllCategories = () => {
  return [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
};

/**
 * Get categories by type
 * @param {string} type - 'expense' or 'income'
 * @returns {Array} - Filtered categories
 */
export const getCategoriesByType = (type) => {
  return type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
};

/**
 * Get category by name
 * @param {string} name - Category name
 * @returns {Object|undefined} - Category object
 */
export const getCategoryByName = (name) => {
  return getAllCategories().find(
    (cat) => cat.name.toLowerCase() === name.toLowerCase()
  );
};

/**
 * Get category color by name
 * @param {string} name - Category name
 * @returns {string} - Hex color code
 */
export const getCategoryColor = (name) => {
  const category = getCategoryByName(name);
  return category ? category.color : "#D9D9D9"; // Default gray
};

/**
 * Get category icon by name
 * @param {string} name - Category name
 * @returns {string} - Emoji icon
 */
export const getCategoryIcon = (name) => {
  const category = getCategoryByName(name);
  return category ? category.icon : "📦"; // Default box
};

/**
 * Validate if category name exists
 * @param {string} name - Category name
 * @param {string} type - 'expense' or 'income'
 * @returns {boolean}
 */
export const isValidCategory = (name, type) => {
  const categories = getCategoriesByType(type);
  return categories.some(
    (cat) => cat.name.toLowerCase() === name.toLowerCase()
  );
};

/**
 * Get category names only (for dropdowns)
 * @param {string} type - 'expense' or 'income'
 * @returns {Array<string>}
 */
export const getCategoryNames = (type) => {
  const categories = getCategoriesByType(type);
  return categories.map((cat) => cat.name);
};
