import { BaseRepository } from "./BaseRepository";
import { LocalStorageAdapter } from "./adapters";

// Storage key constant
const STORAGE_KEY = "expense_tracker_transactions";

// Default demo transactions for new users (empty - users add manually)
const DEFAULT_TRANSACTIONS = [];

/**
 * Transaction Repository
 *
 * Handles data access for transaction entities.
 * Provides domain-specific query methods.
 */
export class TransactionRepository extends BaseRepository {
  constructor(adapter = new LocalStorageAdapter()) {
    super(adapter, STORAGE_KEY);
  }

  /**
   * Get all transactions, with default demo data if empty
   * @returns {Promise<Array>} - Transactions
   */
  async findAll() {
    const transactions = await super.findAll();

    // If storage is empty, initialize with demo data
    if (transactions.length === 0) {
      await this.adapter.setItem(this.storageKey, DEFAULT_TRANSACTIONS);
      return DEFAULT_TRANSACTIONS;
    }

    return transactions;
  }

  /**
   * Find transactions by type (income/expense)
   * @param {string} type - 'income' or 'expense'
   * @returns {Promise<Array>}
   */
  async findByType(type) {
    return this.findWhere((t) => t.type === type);
  }

  /**
   * Find transactions by category
   * @param {string} category - Category name
   * @returns {Promise<Array>}
   */
  async findByCategory(category) {
    return this.findWhere((t) => t.category === category);
  }

  /**
   * Find transactions within date range
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Promise<Array>}
   */
  async findByDateRange(startDate, endDate) {
    return this.findWhere((t) => {
      const date = new Date(t.date);
      return date >= startDate && date <= endDate;
    });
  }

  /**
   * Find transactions for current month
   * @returns {Promise<Array>}
   */
  async findCurrentMonth() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return this.findByDateRange(startOfMonth, endOfMonth);
  }

  /**
   * Create transaction with defaults
   * @param {Object} transaction - Transaction data
   * @returns {Promise<Object>}
   */
  async create(transaction) {
    const newTransaction = {
      ...transaction,
      date: transaction.date || new Date().toISOString(),
    };
    return super.create(newTransaction);
  }

  /**
   * Get total count by type
   * @param {string} type - 'income' or 'expense'
   * @returns {Promise<number>}
   */
  async countByType(type) {
    const transactions = await this.findByType(type);
    return transactions.length;
  }
}
