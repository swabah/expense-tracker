/**
 * Transaction Service
 *
 * Business logic layer for transaction operations.
 * Pure functions that operate on transaction data without side effects.
 */

import { Transaction } from "../models";
import { isWithinInterval, startOfMonth, endOfMonth } from "date-fns";

export class TransactionService {
  /**
   * Calculate total income from transactions
   * @param {Array<Transaction>} transactions
   * @returns {number}
   */
  static calculateTotalIncome(transactions) {
    return transactions
      .filter((t) => t.isIncome())
      .reduce((sum, t) => sum + t.amount, 0);
  }

  /**
   * Calculate total expenses from transactions
   * @param {Array<Transaction>} transactions
   * @returns {number}
   */
  static calculateTotalExpenses(transactions) {
    return transactions
      .filter((t) => t.isExpense())
      .reduce((sum, t) => sum + t.amount, 0);
  }

  /**
   * Calculate net balance (income - expenses)
   * @param {Array<Transaction>} transactions
   * @returns {number}
   */
  static calculateNetBalance(transactions) {
    const income = this.calculateTotalIncome(transactions);
    const expenses = this.calculateTotalExpenses(transactions);
    return income - expenses;
  }

  /**
   * Calculate savings rate as percentage
   * @param {Array<Transaction>} transactions
   * @returns {number} - Percentage (0-100)
   */
  static calculateSavingsRate(transactions) {
    const income = this.calculateTotalIncome(transactions);
    if (income === 0) return 0;

    const savings = this.calculateNetBalance(transactions);
    return (savings / income) * 100;
  }

  /**
   * Filter transactions by date range
   * @param {Array<Transaction>} transactions
   * @param {Date} startDate
   * @param {Date} endDate
   * @returns {Array<Transaction>}
   */
  static filterByDateRange(transactions, startDate, endDate) {
    return transactions.filter((t) =>
      isWithinInterval(t.date, { start: startDate, end: endDate })
    );
  }

  /**
   * Filter transactions for current month
   * @param {Array<Transaction>} transactions
   * @returns {Array<Transaction>}
   */
  static filterCurrentMonth(transactions) {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    return this.filterByDateRange(transactions, start, end);
  }

  /**
   * Group transactions by category
   * @param {Array<Transaction>} transactions
   * @param {string} type - Optional: 'income' or 'expense'
   * @returns {Object} - { categoryName: totalAmount }
   */
  static groupByCategory(transactions, type = null) {
    const filtered = type
      ? transactions.filter((t) => t.type === type)
      : transactions;

    return filtered.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
  }

  /**
   * Get top categories by spending/income
   * @param {Array<Transaction>} transactions
   * @param {string} type - 'income' or 'expense'
   * @param {number} limit - Number of categories to return
   * @returns {Array} - [{ category, amount, percentage }]
   */
  static getTopCategories(transactions, type, limit = 5) {
    const grouped = this.groupByCategory(transactions, type);
    const total = Object.values(grouped).reduce(
      (sum, amount) => sum + amount,
      0
    );

    return Object.entries(grouped)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, limit);
  }

  /**
   * Calculate spending by category for expenses
   * @param {Array<Transaction>} transactions
   * @returns {Object} - { categoryName: amount }
   */
  static calculateSpendingByCategory(transactions) {
    return this.groupByCategory(
      transactions.filter((t) => t.isExpense()),
      "expense"
    );
  }

  /**
   * Calculate monthly statistics
   * @param {Array<Transaction>} transactions
   * @returns {Object} - { income, expenses, savings, savingsRate, transactionCount }
   */
  static calculateMonthlyStats(transactions) {
    const currentMonth = this.filterCurrentMonth(transactions);
    const income = this.calculateTotalIncome(currentMonth);
    const expenses = this.calculateTotalExpenses(currentMonth);
    const savings = income - expenses;
    const savingsRate = income > 0 ? (savings / income) * 100 : 0;

    return {
      income,
      expenses,
      savings,
      savingsRate,
      transactionCount: currentMonth.length,
    };
  }

  /**
   * Sort transactions
   * @param {Array<Transaction>} transactions
   * @param {string} sortBy - 'date', 'amount', 'category', 'description'
   * @param {string} order - 'asc' or 'desc'
   * @returns {Array<Transaction>}
   */
  static sortTransactions(transactions, sortBy = "date", order = "desc") {
    const sorted = [...transactions].sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "date":
          comparison = a.date.getTime() - b.date.getTime();
          break;
        case "amount":
          comparison = a.amount - b.amount;
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
        case "description":
          comparison = a.description.localeCompare(b.description);
          break;
        default:
          comparison = 0;
      }

      return order === "asc" ? comparison : -comparison;
    });

    return sorted;
  }

  /**
   * Validate transaction data
   * @param {Object} data - Transaction data
   * @returns {Object} - { valid: boolean, errors: Array }
   */
  static validateTransaction(data) {
    try {
      const transaction = new Transaction(data);
      return transaction.validate();
    } catch (error) {
      return {
        valid: false,
        errors: [error.message],
      };
    }
  }

  /**
   * Search transactions by description
   * @param {Array<Transaction>} transactions
   * @param {string} query
   * @returns {Array<Transaction>}
   */
  static searchByDescription(transactions, query) {
    const lowerQuery = query.toLowerCase();
    return transactions.filter((t) =>
      t.description.toLowerCase().includes(lowerQuery)
    );
  }
}
