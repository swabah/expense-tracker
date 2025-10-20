/**
 * Transaction Domain Model
 *
 * Represents a financial transaction with business logic and validation.
 * This model encapsulates transaction behavior and rules.
 */

import { TRANSACTION_VALIDATION } from "@/constants";

export class Transaction {
  constructor(data) {
    this.id = data.id;
    this.description = data.description;
    this.amount = data.amount;
    this.type = data.type; // 'income' or 'expense'
    this.category = data.category;
    this.date = new Date(data.date);
  }

  /**
   * Check if transaction is an income
   * @returns {boolean}
   */
  isIncome() {
    return this.type === "income";
  }

  /**
   * Check if transaction is an expense
   * @returns {boolean}
   */
  isExpense() {
    return this.type === "expense";
  }

  /**
   * Get signed amount (+ for income, - for expense)
   * @returns {number}
   */
  getSignedAmount() {
    return this.isIncome() ? this.amount : -this.amount;
  }

  /**
   * Check if transaction is in date range
   * @param {Date} startDate
   * @param {Date} endDate
   * @returns {boolean}
   */
  isInDateRange(startDate, endDate) {
    return this.date >= startDate && this.date <= endDate;
  }

  /**
   * Check if transaction is in current month
   * @returns {boolean}
   */
  isInCurrentMonth() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return this.isInDateRange(startOfMonth, endOfMonth);
  }

  /**
   * Check if transaction belongs to category
   * @param {string} category
   * @returns {boolean}
   */
  isCategory(category) {
    return this.category === category;
  }

  /**
   * Validate transaction data
   * @returns {Object} - { valid: boolean, errors: Array }
   */
  validate() {
    const errors = [];

    // Validate amount
    if (
      typeof this.amount !== "number" ||
      this.amount < TRANSACTION_VALIDATION.MIN_AMOUNT ||
      this.amount > TRANSACTION_VALIDATION.MAX_AMOUNT
    ) {
      errors.push(
        `Amount must be between ${TRANSACTION_VALIDATION.MIN_AMOUNT} and ${TRANSACTION_VALIDATION.MAX_AMOUNT}`
      );
    }

    // Validate description
    if (
      !this.description ||
      this.description.trim().length <
        TRANSACTION_VALIDATION.MIN_DESCRIPTION_LENGTH ||
      this.description.length > TRANSACTION_VALIDATION.MAX_DESCRIPTION_LENGTH
    ) {
      errors.push(
        `Description must be between ${TRANSACTION_VALIDATION.MIN_DESCRIPTION_LENGTH} and ${TRANSACTION_VALIDATION.MAX_DESCRIPTION_LENGTH} characters`
      );
    }

    // Validate type
    if (!["income", "expense"].includes(this.type)) {
      errors.push("Type must be either 'income' or 'expense'");
    }

    // Validate category
    if (!this.category || this.category.trim().length === 0) {
      errors.push("Category is required");
    }

    // Validate date
    if (!(this.date instanceof Date) || isNaN(this.date.getTime())) {
      errors.push("Invalid date");
    } else if (this.date > new Date()) {
      errors.push("Date cannot be in the future");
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
      description: this.description,
      amount: this.amount,
      type: this.type,
      category: this.category,
      date: this.date.toISOString(),
    };
  }

  /**
   * Create Transaction from plain object
   * @param {Object} data
   * @returns {Transaction}
   */
  static fromJSON(data) {
    return new Transaction(data);
  }

  /**
   * Create array of Transactions from array of objects
   * @param {Array} dataArray
   * @returns {Array<Transaction>}
   */
  static fromArray(dataArray) {
    return dataArray.map((data) => Transaction.fromJSON(data));
  }
}
