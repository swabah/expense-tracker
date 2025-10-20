/**
 * Base Repository Class
 *
 * Provides CRUD operations for any entity with storage abstraction.
 * All repositories should extend this class.
 */
export class BaseRepository {
  /**
   * @param {StorageAdapter} adapter - Storage implementation
   * @param {string} storageKey - Key for storing data
   */
  constructor(adapter, storageKey) {
    if (!adapter) {
      throw new Error("Storage adapter is required");
    }
    if (!storageKey) {
      throw new Error("Storage key is required");
    }

    this.adapter = adapter;
    this.storageKey = storageKey;
  }

  /**
   * Find all entities
   * @returns {Promise<Array>} - Array of entities
   */
  async findAll() {
    try {
      const data = await this.adapter.getItem(this.storageKey);
      return data || [];
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in findAll:`, error);
      return [];
    }
  }

  /**
   * Find entity by ID
   * @param {string} id - Entity ID
   * @returns {Promise<any>} - Entity or null
   */
  async findById(id) {
    try {
      const entities = await this.findAll();
      return entities.find((entity) => entity.id === id) || null;
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in findById:`, error);
      return null;
    }
  }

  /**
   * Find entities by criteria
   * @param {Function} predicate - Filter function
   * @returns {Promise<Array>} - Filtered entities
   */
  async findWhere(predicate) {
    try {
      const entities = await this.findAll();
      return entities.filter(predicate);
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in findWhere:`, error);
      return [];
    }
  }

  /**
   * Create a new entity
   * @param {any} entity - Entity data
   * @returns {Promise<any>} - Created entity with ID
   */
  async create(entity) {
    try {
      const entities = await this.findAll();
      const newEntity = {
        ...entity,
        id: entity.id || this._generateId(),
      };
      const updated = [newEntity, ...entities];
      await this.adapter.setItem(this.storageKey, updated);
      return newEntity;
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in create:`, error);
      throw new Error(`Failed to create entity: ${error.message}`);
    }
  }

  /**
   * Update an existing entity
   * @param {string} id - Entity ID
   * @param {any} updates - Partial entity data
   * @returns {Promise<any>} - Updated entity or null
   */
  async update(id, updates) {
    try {
      const entities = await this.findAll();
      const index = entities.findIndex((e) => e.id === id);

      if (index === -1) {
        return null;
      }

      const updated = entities.map((entity) =>
        entity.id === id ? { ...entity, ...updates } : entity
      );

      await this.adapter.setItem(this.storageKey, updated);
      return updated[index];
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in update:`, error);
      throw new Error(`Failed to update entity: ${error.message}`);
    }
  }

  /**
   * Delete an entity
   * @param {string} id - Entity ID
   * @returns {Promise<boolean>} - True if deleted
   */
  async delete(id) {
    try {
      const entities = await this.findAll();
      const filtered = entities.filter((e) => e.id !== id);

      if (filtered.length === entities.length) {
        return false; // Entity not found
      }

      await this.adapter.setItem(this.storageKey, filtered);
      return true;
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in delete:`, error);
      throw new Error(`Failed to delete entity: ${error.message}`);
    }
  }

  /**
   * Delete all entities
   * @returns {Promise<void>}
   */
  async deleteAll() {
    try {
      await this.adapter.setItem(this.storageKey, []);
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in deleteAll:`, error);
      throw new Error(`Failed to delete all entities: ${error.message}`);
    }
  }

  /**
   * Count entities
   * @returns {Promise<number>}
   */
  async count() {
    try {
      const entities = await this.findAll();
      return entities.length;
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in count:`, error);
      return 0;
    }
  }

  /**
   * Check if entity exists
   * @param {string} id - Entity ID
   * @returns {Promise<boolean>}
   */
  async exists(id) {
    try {
      const entity = await this.findById(id);
      return entity !== null;
    } catch (error) {
      console.error(`[${this.constructor.name}] Error in exists:`, error);
      return false;
    }
  }

  /**
   * Generate unique ID
   * @returns {string}
   * @private
   */
  _generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
