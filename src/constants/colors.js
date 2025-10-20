/**
 * Color System
 *
 * Neo Brutalism design system color palette and mappings.
 * All colors centralized for consistency and easy theming.
 */

// ============================================================================
// CORE BRAND COLORS (from design image)
// ============================================================================

export const COLORS = {
  // Primary Palette
  ORANGE: "#FF4F00",
  GRAY: "#D9D9D9",
  BLUE: "#0E4C92",
  SILVER: "#C0C0C0",
  BLACK: "#222222",

  // Extended Palette
  ORANGE_DARK: "#cc3f00",
  ORANGE_LIGHT: "#ff7733",
  BLUE_DARK: "#0a3a70",
  BLUE_LIGHT: "#2d6db5",
  GRAY_DARK: "#8c8c8c",
  GRAY_LIGHT: "#ececec",

  // Essential
  WHITE: "#ffffff",
  CREAM: "#fafafa",

  // Semantic Colors
  SUCCESS: "#00a859",
  SUCCESS_DARK: "#186640",
  ERROR: "#e63946",
  ERROR_LIGHT: "#FB4B4B",
  WARNING: "#ff9500",
  WARNING_LIGHT: "#F9FB7D",
  INFO: "#0e4c92",

  // Purple Accent
  PURPLE: "#6404E0",
  PURPLE_LIGHT: "#B369FE",
  PURPLE_LIGHTER: "#E2C5FF",
};

// ============================================================================
// CATEGORY COLOR MAPPINGS
// ============================================================================

export const CATEGORY_COLORS = {
  // Expense Categories
  Food: COLORS.PURPLE,
  Transportation: COLORS.PURPLE_LIGHT,
  Entertainment: COLORS.WARNING_LIGHT,
  Utilities: COLORS.PURPLE_LIGHTER,
  Shopping: COLORS.ERROR_LIGHT,
  Healthcare: COLORS.SUCCESS_DARK,
  Gifts: COLORS.WARNING,
  Other: COLORS.GRAY,

  // Income Categories
  Salary: COLORS.SUCCESS_DARK,
  Freelance: COLORS.PURPLE_LIGHT,
  Investment: COLORS.PURPLE,
  Gift: COLORS.WARNING_LIGHT,
};

// ============================================================================
// UI COLOR SCHEMES
// ============================================================================

export const UI_COLORS = {
  // Transaction Type Colors
  INCOME: COLORS.SUCCESS,
  EXPENSE: COLORS.ERROR,

  // Budget Status Colors
  BUDGET_SAFE: COLORS.SUCCESS_DARK,
  BUDGET_WARNING: COLORS.WARNING_LIGHT,
  BUDGET_DANGER: COLORS.ERROR_LIGHT,

  // Background Colors
  BG_PRIMARY: COLORS.WHITE,
  BG_SECONDARY: COLORS.GRAY_LIGHT,
  BG_ACCENT: COLORS.CREAM,

  // Text Colors
  TEXT_PRIMARY: COLORS.BLACK,
  TEXT_SECONDARY: COLORS.GRAY_DARK,
  TEXT_INVERSE: COLORS.WHITE,

  // Border Colors
  BORDER_PRIMARY: COLORS.BLACK,
  BORDER_SECONDARY: COLORS.GRAY,
};

// ============================================================================
// TAILWIND CLASS MAPPINGS (for dynamic styling)
// ============================================================================

export const TAILWIND_BG_COLORS = {
  [COLORS.PURPLE]: "bg-[#6404E0]",
  [COLORS.PURPLE_LIGHT]: "bg-[#B369FE]",
  [COLORS.PURPLE_LIGHTER]: "bg-[#E2C5FF]",
  [COLORS.WARNING_LIGHT]: "bg-[#F9FB7D]",
  [COLORS.ERROR_LIGHT]: "bg-[#FB4B4B]",
  [COLORS.SUCCESS_DARK]: "bg-[#186640]",
  [COLORS.GRAY]: "bg-[#D9D9D9]",
  [COLORS.SUCCESS]: "bg-[#00a859]",
  [COLORS.ERROR]: "bg-[#e63946]",
  [COLORS.BLUE]: "bg-[#0e4c92]",
  [COLORS.WARNING]: "bg-[#ff9500]",
};

export const TAILWIND_TEXT_COLORS = {
  white: "text-white",
  black: "text-[#222222]",
};

export const TAILWIND_BORDER_COLORS = {
  black: "border-[#222222]",
  gray: "border-[#D9D9D9]",
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get text color based on background (ensures readability)
 * @param {string} bgColor - Background hex color
 * @returns {string} - 'white' or 'black'
 */
export const getContrastTextColor = (bgColor) => {
  const lightBackgrounds = [
    COLORS.WARNING_LIGHT,
    COLORS.PURPLE_LIGHTER,
    COLORS.GRAY,
    COLORS.GRAY_LIGHT,
    COLORS.WHITE,
    COLORS.CREAM,
  ];

  return lightBackgrounds.includes(bgColor) ? "black" : "white";
};

/**
 * Get Tailwind classes for category badge
 * @param {string} categoryName - Category name
 * @returns {string} - Tailwind class string
 */
export const getCategoryBadgeClasses = (categoryName) => {
  const color = CATEGORY_COLORS[categoryName] || COLORS.GRAY;
  const bgClass = TAILWIND_BG_COLORS[color] || "bg-[#D9D9D9]";
  const textColor = getContrastTextColor(color);
  const textClass = textColor === "white" ? "text-white" : "text-[#222222]";

  return `${bgClass} ${textClass} border-[#222222]`;
};

/**
 * Get budget status color based on percentage used
 * @param {number} percentage - Percentage of budget used (0-100+)
 * @returns {string} - Hex color code
 */
export const getBudgetStatusColor = (percentage) => {
  if (percentage >= 100) return UI_COLORS.BUDGET_DANGER;
  if (percentage >= 90) return UI_COLORS.BUDGET_WARNING;
  if (percentage >= 70) return COLORS.PURPLE_LIGHTER;
  return UI_COLORS.BUDGET_SAFE;
};
