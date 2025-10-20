/**
 * Application Constants - Central Export
 *
 * All constants are organized into separate files and re-exported here
 * for convenient importing throughout the application.
 */

// Re-export all constants
export * from "./categories";
export * from "./colors";
export * from "./storage";
export * from "./validation";
export * from "./defaults";
export * from "./routes";

// Legacy exports (deprecated - use named imports instead)
export const APP_NAME = "Expense Tracker";
export const APP_VERSION = "2.0.0"; // Updated version with SoC refactoring
