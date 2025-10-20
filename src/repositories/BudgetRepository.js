import { BaseRepository } from "./BaseRepository";
import { LocalStorageAdapter } from "./adapters";

// Storage key constant
const STORAGE_KEY = "expense_tracker_budgets";

// Default demo budgets for new users (empty - users add manually)
const DEFAULT_BUDGETS = [];

/**
 * Budget Repository
 *
 * Handles data access for budget entities.
 * Provides domain-specific query methods.
 */
export class BudgetRepository extends BaseRepository {
  constructor(adapter = new LocalStorageAdapter()) {
    super(adapter, STORAGE_KEY);
  }

  /**
   * Get all budgets
   * @returns {Promise<Array>} - Budgets
   */
  async findAll() {
    const budgets = await super.findAll();
    return budgets;
  }

  /**
   * Find budget by category
   * @param {string} category - Category name
   * @returns {Promise<Object|null>}
   */
  async findByCategory(category) {
    const budgets = await this.findAll();
    return budgets.find((b) => b.category === category) || null;
  }

  /**
   * Set budget for category (upsert operation)
   * @param {string} category - Category name
   * @param {number} limit - Budget limit
   * @returns {Promise<Object>}
   */
  async setForCategory(category, limit) {
    const existing = await this.findByCategory(category);

    if (existing) {
      // Update existing budget
      return this.update(existing.id, { limit });
    } else {
      // Create new budget
      return this.create({ category, limit });
    }
  }

  /**
   * Delete budget by category
   * @param {string} category - Category name
   * @returns {Promise<boolean>}
   */
  async deleteByCategory(category) {
    const budget = await this.findByCategory(category);
    if (!budget) {
      return false;
    }
    return this.delete(budget.id);
  }

  /**
   * Get total budgeted amount
   * @returns {Promise<number>}
   */
  async getTotalBudget() {
    const budgets = await this.findAll();
    return budgets.reduce((sum, budget) => sum + budget.limit, 0);
  }

  /**
   * Check if category has budget
   * @param {string} category - Category name
   * @returns {Promise<boolean>}
   */
  async hasCategory(category) {
    const budget = await this.findByCategory(category);
    return budget !== null;
  }
}
