/**
 * Application Routes
 *
 * Centralized route definitions for consistent navigation.
 */

export const ROUTES = {
  // Main routes
  HOME: "/",
  DASHBOARD: "/",
  BUDGET: "/budget",
  TRANSACTIONS: "/transactions",
  REPORTS: "/reports",

  // Future routes
  SETTINGS: "/settings",
  PROFILE: "/profile",
  LOGIN: "/login",
  REGISTER: "/register",
};

/**
 * Get route path with parameters
 * @param {string} route - Base route
 * @param {Object} params - Route parameters
 * @returns {string} - Complete route path
 */
export const getRoute = (route, params = {}) => {
  let path = route;
  Object.entries(params).forEach(([key, value]) => {
    path = path.replace(`:${key}`, value);
  });
  return path;
};

/**
 * Route metadata for navigation
 */
export const ROUTE_META = {
  [ROUTES.DASHBOARD]: {
    title: "Dashboard",
    icon: "📊",
    requiresAuth: false,
  },
  [ROUTES.BUDGET]: {
    title: "Budget",
    icon: "💰",
    requiresAuth: false,
  },
  [ROUTES.TRANSACTIONS]: {
    title: "Transactions",
    icon: "💳",
    requiresAuth: false,
  },
  [ROUTES.REPORTS]: {
    title: "Reports",
    icon: "📈",
    requiresAuth: false,
  },
};
