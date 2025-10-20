/**
 * Transaction Validator
 *
 * Pure validation logic for transaction data.
 * No UI, no state - just validation rules.
 */

import { TRANSACTION_VALIDATION, ERROR_MESSAGES } from "@/constants";

export class TransactionValidator {
  /**
   * Validate amount field
   * @param {string|number} amount
   * @returns {string|null} Error message or null
   */
  static validateAmount(amount) {
    if (!amount || amount === "") {
      return ERROR_MESSAGES.AMOUNT_REQUIRED || "Amount is required";
    }

    const numAmount = parseFloat(amount);

    if (isNaN(numAmount)) {
      return ERROR_MESSAGES.INVALID_AMOUNT;
    }

    if (numAmount < TRANSACTION_VALIDATION.MIN_AMOUNT) {
      return ERROR_MESSAGES.AMOUNT_TOO_LOW;
    }

    if (numAmount > TRANSACTION_VALIDATION.MAX_AMOUNT) {
      return ERROR_MESSAGES.AMOUNT_TOO_HIGH;
    }

    return null;
  }

  /**
   * Validate description field
   * @param {string} description
   * @returns {string|null} Error message or null
   */
  static validateDescription(description) {
    if (!description || description.trim() === "") {
      return ERROR_MESSAGES.DESCRIPTION_REQUIRED;
    }

    const trimmed = description.trim();

    if (trimmed.length < TRANSACTION_VALIDATION.MIN_DESCRIPTION_LENGTH) {
      return "Description is too short";
    }

    if (trimmed.length > TRANSACTION_VALIDATION.MAX_DESCRIPTION_LENGTH) {
      return ERROR_MESSAGES.DESCRIPTION_TOO_LONG;
    }

    return null;
  }

  /**
   * Validate category field
   * @param {string} category
   * @returns {string|null} Error message or null
   */
  static validateCategory(category) {
    if (!category || category.trim() === "") {
      return ERROR_MESSAGES.CATEGORY_REQUIRED;
    }

    return null;
  }

  /**
   * Validate date field
   * @param {string} date
   * @returns {string|null} Error message or null
   */
  static validateDate(date) {
    if (!date) {
      return "Date is required";
    }

    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    if (selectedDate > today) {
      return ERROR_MESSAGES.FUTURE_DATE;
    }

    const maxPastDate = new Date();
    maxPastDate.setFullYear(
      today.getFullYear() - TRANSACTION_VALIDATION.MAX_PAST_YEARS
    );

    if (selectedDate < maxPastDate) {
      return `Date cannot be more than ${TRANSACTION_VALIDATION.MAX_PAST_YEARS} years in the past`;
    }

    return null;
  }

  /**
   * Validate entire transaction form
   * @param {Object} formData
   * @returns {Object} { isValid: boolean, errors: Object }
   */
  static validateForm(formData) {
    const errors = {};

    const amountError = this.validateAmount(formData.amount);
    if (amountError) errors.amount = amountError;

    const descriptionError = this.validateDescription(formData.description);
    if (descriptionError) errors.description = descriptionError;

    const categoryError = this.validateCategory(formData.category);
    if (categoryError) errors.category = categoryError;

    const dateError = this.validateDate(formData.date);
    if (dateError) errors.date = dateError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
