import { StorageAdapter } from "./StorageAdapter";

/**
 * LocalStorage Adapter Implementation
 *
 * Provides async interface to localStorage with error handling,
 * JSON serialization, and type safety.
 */
export class LocalStorageAdapter extends StorageAdapter {
  constructor() {
    super();
    this.storage = window.localStorage;
  }

  /**
   * Get an item from localStorage
   * @param {string} key - Storage key
   * @returns {Promise<any>} - Parsed data or null
   */
  async getItem(key) {
    try {
      const item = this.storage.getItem(key);
      if (item === null) {
        return null;
      }
      return JSON.parse(item);
    } catch (error) {
      console.error(
        `[LocalStorageAdapter] Error getting item "${key}":`,
        error
      );
      return null;
    }
  }

  /**
   * Set an item in localStorage
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   * @returns {Promise<void>}
   */
  async setItem(key, value) {
    try {
      const serialized = JSON.stringify(value);
      this.storage.setItem(key, serialized);
    } catch (error) {
      console.error(
        `[LocalStorageAdapter] Error setting item "${key}":`,
        error
      );
      throw new Error(`Failed to save data to localStorage: ${error.message}`);
    }
  }

  /**
   * Remove an item from localStorage
   * @param {string} key - Storage key
   * @returns {Promise<void>}
   */
  async removeItem(key) {
    try {
      this.storage.removeItem(key);
    } catch (error) {
      console.error(
        `[LocalStorageAdapter] Error removing item "${key}":`,
        error
      );
      throw new Error(
        `Failed to remove data from localStorage: ${error.message}`
      );
    }
  }

  /**
   * Clear all items from localStorage
   * @returns {Promise<void>}
   */
  async clear() {
    try {
      this.storage.clear();
    } catch (error) {
      console.error("[LocalStorageAdapter] Error clearing storage:", error);
      throw new Error(`Failed to clear localStorage: ${error.message}`);
    }
  }

  /**
   * Get all keys in localStorage
   * @returns {Promise<string[]>}
   */
  async getAllKeys() {
    try {
      return Object.keys(this.storage);
    } catch (error) {
      console.error("[LocalStorageAdapter] Error getting keys:", error);
      return [];
    }
  }
}
