/**
 * Budget Domain Model
 *
 * Represents a budget with business logic and validation.
 */

import { BUDGET_VALIDATION } from "@/constants";

export class Budget {
  constructor(data) {
    this.id = data.id;
    this.category = data.category;
    this.limit = data.limit;
    this.period = data.period || "monthly";
  }

  /**
   * Calculate budget usage percentage
   * @param {number} spent - Amount spent
   * @returns {number} - Percentage (0-100+)
   */
  getUsagePercentage(spent) {
    if (this.limit === 0) return 0;
    return Math.min((spent / this.limit) * 100, 999); // Cap at 999%
  }

  /**
   * Calculate remaining budget
   * @param {number} spent - Amount spent
   * @returns {number}
   */
  getRemaining(spent) {
    return this.limit - spent;
  }

  /**
   * Check if budget is exceeded
   * @param {number} spent - Amount spent
   * @returns {boolean}
   */
  isExceeded(spent) {
    return spent > this.limit;
  }

  /**
   * Check if budget is near limit (>=90%)
   * @param {number} spent - Amount spent
   * @returns {boolean}
   */
  isNearLimit(spent) {
    return this.getUsagePercentage(spent) >= 90;
  }

  /**
   * Check if budget is safe (<70%)
   * @param {number} spent - Amount spent
   * @returns {boolean}
   */
  isSafe(spent) {
    return this.getUsagePercentage(spent) < 70;
  }

  /**
   * Get budget status
   * @param {number} spent - Amount spent
   * @returns {string} - 'exceeded', 'warning', 'caution', or 'safe'
   */
  getStatus(spent) {
    const percentage = this.getUsagePercentage(spent);
    if (percentage >= 100) return "exceeded";
    if (percentage >= 90) return "warning";
    if (percentage >= 70) return "caution";
    return "safe";
  }

  /**
   * Validate budget data
   * @returns {Object} - { valid: boolean, errors: Array }
   */
  validate() {
    const errors = [];

    // Validate limit
    if (
      typeof this.limit !== "number" ||
      this.limit < BUDGET_VALIDATION.MIN_LIMIT ||
      this.limit > BUDGET_VALIDATION.MAX_LIMIT
    ) {
      errors.push(
        `Budget limit must be between ${BUDGET_VALIDATION.MIN_LIMIT} and ${BUDGET_VALIDATION.MAX_LIMIT}`
      );
    }

    // Validate category
    if (!this.category || this.category.trim().length === 0) {
      errors.push("Category is required");
    }

    // Validate period
    if (!BUDGET_VALIDATION.VALID_PERIODS.includes(this.period)) {
      errors.push(
        `Period must be one of: ${BUDGET_VALIDATION.VALID_PERIODS.join(", ")}`
      );
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Convert to plain object (for storage)
   * @returns {Object}
   */
  toJSON() {
    return {
      id: this.id,
      category: this.category,
      limit: this.limit,
      period: this.period,
    };
  }

  /**
   * Create Budget from plain object
   * @param {Object} data
   * @returns {Budget}
   */
  static fromJSON(data) {
    return new Budget(data);
  }

  /**
   * Create array of Budgets from array of objects
   * @param {Array} dataArray
   * @returns {Array<Budget>}
   */
  static fromArray(dataArray) {
    return dataArray.map((data) => Budget.fromJSON(data));
  }
}
