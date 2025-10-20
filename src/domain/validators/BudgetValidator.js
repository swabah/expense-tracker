/**
 * Budget Validator
 *
 * Pure validation logic for budget data.
 */

import { BUDGET_VALIDATION, ERROR_MESSAGES } from "@/constants";

export class BudgetValidator {
  /**
   * Validate budget limit
   * @param {string|number} limit
   * @returns {string|null} Error message or null
   */
  static validateLimit(limit) {
    if (!limit || limit === "") {
      return "Budget limit is required";
    }

    const numLimit = parseFloat(limit);

    if (isNaN(numLimit)) {
      return ERROR_MESSAGES.INVALID_LIMIT;
    }

    if (numLimit < BUDGET_VALIDATION.MIN_LIMIT) {
      return ERROR_MESSAGES.LIMIT_TOO_LOW;
    }

    if (numLimit > BUDGET_VALIDATION.MAX_LIMIT) {
      return ERROR_MESSAGES.LIMIT_TOO_HIGH;
    }

    return null;
  }

  /**
   * Validate category
   * @param {string} category
   * @returns {string|null} Error message or null
   */
  static validateCategory(category) {
    if (!category || category.trim() === "") {
      return "Please select a category";
    }

    return null;
  }

  /**
   * Validate entire budget form
   * @param {Object} formData
   * @returns {Object} { isValid: boolean, errors: Object }
   */
  static validateForm(formData) {
    const errors = {};

    const categoryError = this.validateCategory(formData.category);
    if (categoryError) errors.category = categoryError;

    const limitError = this.validateLimit(formData.limit);
    if (limitError) errors.limit = limitError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
