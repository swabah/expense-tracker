/**
 * Abstract Storage Adapter Interface
 *
 * This defines the contract that all storage implementations must follow.
 * Enables switching between localStorage, sessionStorage, IndexedDB, or API
 * without changing business logic.
 */
export class StorageAdapter {
  /**
   * Get an item by key
   * @param {string} _key - Storage key
   * @returns {Promise<any>} - Parsed data or null
   */
  async getItem(_key) {
    throw new Error("getItem() must be implemented by subclass");
  }

  /**
   * Set an item
   * @param {string} _key - Storage key
   * @param {any} _value - Data to store (will be JSON stringified)
   * @returns {Promise<void>}
   */
  async setItem(_key, _value) {
    throw new Error("setItem() must be implemented by subclass");
  }

  /**
   * Remove an item
   * @param {string} _key - Storage key
   * @returns {Promise<void>}
   */
  async removeItem(_key) {
    throw new Error("removeItem() must be implemented by subclass");
  }

  /**
   * Clear all items (use with caution)
   * @returns {Promise<void>}
   */
  async clear() {
    throw new Error("clear() must be implemented by subclass");
  }

  /**
   * Check if key exists
   * @param {string} key - Storage key
   * @returns {Promise<boolean>}
   */
  async hasItem(key) {
    const item = await this.getItem(key);
    return item !== null && item !== undefined;
  }
}
