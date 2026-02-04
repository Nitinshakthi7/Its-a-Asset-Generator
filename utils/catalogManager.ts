import { ParametricAssetDefinition, UserCatalog } from '../types';
import { SYSTEM_CATALOG } from '../constants.parametric';

/**
 * Catalog Manager
 * Manages system and user asset catalogs with namespace isolation
 */

const USER_CATALOG_KEY = 'kosmos_user_catalog';

/**
 * Gets the system catalog (read-only, code-defined assets)
 */
export function getSystemCatalog(): ParametricAssetDefinition[] {
  return SYSTEM_CATALOG;
}

/**
 * Gets the user catalog (user-created assets)
 */
export function getUserCatalog(): ParametricAssetDefinition[] {
  try {
    const stored = localStorage.getItem(USER_CATALOG_KEY);
    if (!stored) {
      return [];
    }
    
    const catalog: UserCatalog = JSON.parse(stored);
    return catalog.definitions || [];
  } catch (error) {
    console.error('Failed to load user catalog:', error);
    return [];
  }
}

/**
 * Gets merged catalog (system + user)
 */
export function getMergedCatalog(): ParametricAssetDefinition[] {
  return [...getSystemCatalog(), ...getUserCatalog()];
}

/**
 * Adds a user asset definition with validation
 */
export function addUserAsset(definition: ParametricAssetDefinition): void {
  // Validate namespace
  if (!definition.assetId.startsWith('user:')) {
    throw new Error('User asset IDs must start with "user:" prefix');
  }
  
  // Check for duplicate assetId
  const existing = getUserCatalog();
  if (existing.some(d => d.assetId === definition.assetId)) {
    throw new Error(`Asset with ID "${definition.assetId}" already exists`);
  }
  
  // Add to catalog
  const updated = [...existing, definition];
  saveUserCatalog(updated);
}

/**
 * Updates an existing user asset definition
 */
export function updateUserAsset(definition: ParametricAssetDefinition): void {
  if (!definition.assetId.startsWith('user:')) {
    throw new Error('Can only update user assets (must have "user:" prefix)');
  }
  
  const existing = getUserCatalog();
  const index = existing.findIndex(d => d.assetId === definition.assetId);
  
  if (index === -1) {
    throw new Error(`Asset with ID "${definition.assetId}" not found`);
  }
  
  existing[index] = definition;
  saveUserCatalog(existing);
}

/**
 * Removes a user asset definition
 * Note: Should check for references before calling this
 */
export function removeUserAsset(assetId: string): void {
  if (!assetId.startsWith('user:')) {
    throw new Error('Can only remove user assets (must have "user:" prefix)');
  }
  
  const existing = getUserCatalog();
  const filtered = existing.filter(d => d.assetId !== assetId);
  
  if (filtered.length === existing.length) {
    throw new Error(`Asset with ID "${assetId}" not found`);
  }
  
  saveUserCatalog(filtered);
}

/**
 * Checks if an asset ID is referenced by any instances
 * This should be called before removing an asset
 */
export function isAssetReferenced(assetId: string, instances: { assetId: string }[]): boolean {
  return instances.some(instance => instance.assetId === assetId);
}

/**
 * Saves user catalog to localStorage
 */
function saveUserCatalog(definitions: ParametricAssetDefinition[]): void {
  const catalog: UserCatalog = {
    catalogVersion: '1.0',
    definitions
  };
  
  try {
    localStorage.setItem(USER_CATALOG_KEY, JSON.stringify(catalog, null, 2));
  } catch (error) {
    console.error('Failed to save user catalog:', error);
    throw new Error('Failed to save user catalog. Storage may be full.');
  }
}

/**
 * Finds an asset definition by ID in merged catalog
 */
export function findAssetById(assetId: string): ParametricAssetDefinition | undefined {
  return getMergedCatalog().find(d => d.assetId === assetId);
}

/**
 * Validates that all referenced asset IDs exist in catalog
 */
export function validateAssetReferences(
  assetIds: string[],
  catalog?: ParametricAssetDefinition[]
): { valid: boolean; missing: string[] } {
  const catalogToUse = catalog || getMergedCatalog();
  const catalogIds = new Set(catalogToUse.map(d => d.assetId));
  
  const missing = assetIds.filter(id => !catalogIds.has(id));
  
  return {
    valid: missing.length === 0,
    missing
  };
}

/**
 * Exports user catalog to JSON for sharing
 */
export function exportUserCatalog(): string {
  const catalog: UserCatalog = {
    catalogVersion: '1.0',
    definitions: getUserCatalog()
  };
  
  return JSON.stringify(catalog, null, 2);
}

/**
 * Imports user catalog from JSON
 * Merges with existing user catalog (does not replace)
 */
export function importUserCatalog(json: string): { added: number; skipped: number } {
  try {
    const imported: UserCatalog = JSON.parse(json);
    
    if (!imported.definitions || !Array.isArray(imported.definitions)) {
      throw new Error('Invalid catalog format');
    }
    
    const existing = getUserCatalog();
    const existingIds = new Set(existing.map(d => d.assetId));
    
    let added = 0;
    let skipped = 0;
    
    for (const definition of imported.definitions) {
      // Ensure user: prefix
      if (!definition.assetId.startsWith('user:')) {
        definition.assetId = `user:${definition.assetId}`;
      }
      
      // Skip duplicates
      if (existingIds.has(definition.assetId)) {
        skipped++;
        continue;
      }
      
      existing.push(definition);
      added++;
    }
    
    saveUserCatalog(existing);
    
    return { added, skipped };
  } catch (error) {
    throw new Error(`Failed to import catalog: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
