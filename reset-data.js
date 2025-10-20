/**
 * Data Reset Utility
 *
 * Run this in the browser console to clear all stored data:
 *
 * Simply paste this code in the browser console and press Enter:
 */

// Clear all expense tracker data
localStorage.removeItem("expense_tracker_transactions");
localStorage.removeItem("expense_tracker_budgets");
localStorage.removeItem("expense_tracker_user_preferences");
localStorage.removeItem("expense_tracker_theme");

// Or clear ALL localStorage (use with caution)
// localStorage.clear();

console.log("✅ All expense tracker data has been cleared!");
console.log("🔄 Refresh the page to start fresh.");

// Auto-refresh after 1 second
setTimeout(() => {
  window.location.reload();
}, 1000);
