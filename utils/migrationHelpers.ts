import { 
  AssetDefinition, 
  LevelExport, 
  ParametricAssetDefinition, 
  KosmosExport,
  AssetClass,
  SpatialContextType,
  FurnitureItem,
  ParametricObjectInstance
} from '../types';

/**
 * Migration Helpers
 * Utilities for converting Phase-1 formats to Phase-1.5 parametric formats
 */

/**
 * Converts a Phase-1 AssetDefinition to Phase-1.5 ParametricAssetDefinition
 * Generates parameter schema from fixed dimensions
 */
export function convertAssetDefinitionToParametric(
  asset: AssetDefinition,
  namespace: 'system' | 'user' = 'system'
): ParametricAssetDefinition {
  // Add namespace prefix if not already present
  const assetId = asset.assetId.includes(':') 
    ? asset.assetId 
    : `${namespace}:${asset.assetId}`;
  
  return {
    assetId,
    name: asset.name,
    assetClass: AssetClass.FURNITURE, // All Phase-1 assets are furniture
    description: asset.description,
    
    // Generate parameter schema from dimensions
    parameterSchema: {
      parameters: [
        {
          parameterId: 'width',
          label: 'Width',
          type: 'number',
          defaultValue: asset.dimensions.width,
          constraints: {
            min: asset.dimensions.width * 0.5,  // Allow 50% smaller
            max: asset.dimensions.width * 1.5,  // Allow 50% larger
            step: 0.01,
            unit: 'meters'
          },
          engineHint: 'Controls asset width (X-axis)'
        },
        {
          parameterId: 'depth',
          label: 'Depth',
          type: 'number',
          defaultValue: asset.dimensions.depth,
          constraints: {
            min: asset.dimensions.depth * 0.5,
            max: asset.dimensions.depth * 1.5,
            step: 0.01,
            unit: 'meters'
          },
          engineHint: 'Controls asset depth (Y-axis)'
        },
        {
          parameterId: 'height',
          label: 'Height',
          type: 'number',
          defaultValue: asset.dimensions.height,
          constraints: {
            min: asset.dimensions.height * 0.5,
            max: asset.dimensions.height * 1.5,
            step: 0.01,
            unit: 'meters'
          },
          engineHint: 'Controls asset height (Z-axis)'
        }
      ]
    },
    
    // Preserve original dimensions as engine hints
    engineHints: {
      boundingBox: {
        width: asset.dimensions.width,
        depth: asset.dimensions.depth,
        height: asset.dimensions.height
      }
    },
    
    // Preserve metadata
    metadata: {
      version: '1.0',
      tags: [asset.category]
    }
  };
}

/**
 * Converts a FurnitureItem to ParametricObjectInstance
 */
export function convertFurnitureItemToInstance(
  item: FurnitureItem,
  assetDefinition?: ParametricAssetDefinition
): ParametricObjectInstance {
  // Use assetId if available, otherwise generate from name
  const assetId = item.assetId || `system:${item.name.toLowerCase().replace(/\s+/g, '_')}`;
  
  // Build parameter overrides
  const parameterOverrides: { [key: string]: number | string | boolean } = {};
  
  // If dimensions differ from definition defaults, add as overrides
  if (assetDefinition) {
    const widthParam = assetDefinition.parameterSchema.parameters.find(p => p.parameterId === 'width');
    const depthParam = assetDefinition.parameterSchema.parameters.find(p => p.parameterId === 'depth');
    const heightParam = assetDefinition.parameterSchema.parameters.find(p => p.parameterId === 'height');
    
    if (widthParam && item.width !== widthParam.defaultValue) {
      parameterOverrides.width = item.width;
    }
    if (depthParam && item.depth !== depthParam.defaultValue) {
      parameterOverrides.depth = item.depth;
    }
    if (heightParam && item.height && item.height !== heightParam.defaultValue) {
      parameterOverrides.height = item.height;
    }
  }
  
  return {
    instanceId: item.id,
    assetId,
    transform: {
      position: {
        x: item.x,
        y: item.y,
        z: item.elevation || 0
      },
      rotation: {
        x: 0,
        y: item.rotation, // Y-axis rotation (Phase-1 used single rotation value)
        z: 0
      }
    },
    parameterOverrides
  };
}

/**
 * Converts a Phase-1 LevelExport to Phase-1.5 KosmosExport
 * Includes asset definition generation and migration
 */
export function convertLevelExportToKosmos(
  levelExport: LevelExport,
  assetCatalog: AssetDefinition[]
): KosmosExport {
  // Build asset definitions from catalog
  const assetDefinitions: ParametricAssetDefinition[] = [];
  const assetIdMap = new Map<string, ParametricAssetDefinition>();
  
  // Convert all catalog assets to parametric format
  for (const asset of assetCatalog) {
    const parametric = convertAssetDefinitionToParametric(asset, 'system');
    assetDefinitions.push(parametric);
    assetIdMap.set(parametric.assetId, parametric);
    // Also map without namespace for backward compatibility
    assetIdMap.set(asset.assetId, parametric);
  }
  
  // Convert instances
  const instances: ParametricObjectInstance[] = levelExport.objects.map(obj => {
    // Find asset definition
    const assetDef = assetIdMap.get(obj.assetId);
    
    return {
      instanceId: obj.instanceId,
      assetId: assetDef?.assetId || `system:${obj.assetId}`,
      transform: {
        position: {
          x: obj.transform.position.x,
          y: obj.transform.position.y,
          z: obj.transform.position.z || 0
        },
        rotation: {
          x: 0,
          y: obj.transform.rotation, // Phase-1 used single rotation value
          z: 0
        },
        scale: obj.transform.scale
      },
      parameterOverrides: {} // No overrides in Phase-1 (all used defaults)
    };
  });
  
  // Build spatial context from room dimensions
  const spatialContext = {
    contextType: SpatialContextType.ROOM,
    bounds: {
      width: levelExport.dimensions.width,
      length: levelExport.dimensions.length,
      height: levelExport.dimensions.height
    },
    metadata: {
      roomType: levelExport.roomType
    }
  };
  
  return {
    version: '1.5.0',
    assetDefinitions,
    spatialContext,
    instances,
    metadata: {
      exportedAt: new Date().toISOString(),
      exportedBy: 'KOSMOS v1.5.0',
      projectName: `Migrated from v1.0.0 - ${levelExport.roomType}`
    }
  };
}

/**
 * Detects the version of an export file
 * Returns '1.0.0', '1.5.0', or 'unknown'
 */
export function detectExportVersion(data: any): '1.0.0' | '1.5.0' | 'unknown' {
  // Check for explicit version field
  if (data.version) {
    if (data.version === '1.5.0') return '1.5.0';
    if (data.version === '1.0.0' || data.version === '1.0') return '1.0.0';
  }
  
  // Heuristic detection based on structure
  // v1.5.0 has assetDefinitions and spatialContext
  if (data.assetDefinitions && data.spatialContext && data.instances) {
    return '1.5.0';
  }
  
  // v1.0.0 has roomType, dimensions, walls, objects
  if (data.roomType && data.dimensions && data.walls && data.objects) {
    return '1.0.0';
  }
  
  return 'unknown';
}

/**
 * Validates that a KosmosExport is well-formed
 * Returns array of error messages (empty if valid)
 */
export function validateKosmosExport(data: any): string[] {
  const errors: string[] = [];
  
  if (!data.version) {
    errors.push('Missing version field');
  } else if (data.version !== '1.5.0') {
    errors.push(`Unsupported version: ${data.version}`);
  }
  
  if (!data.assetDefinitions || !Array.isArray(data.assetDefinitions)) {
    errors.push('Missing or invalid assetDefinitions array');
  }
  
  if (!data.spatialContext) {
    errors.push('Missing spatialContext');
  }
  
  if (!data.instances || !Array.isArray(data.instances)) {
    errors.push('Missing or invalid instances array');
  }
  
  // Validate that all instance assetIds reference existing definitions
  if (data.assetDefinitions && data.instances) {
    const definitionIds = new Set(data.assetDefinitions.map((d: any) => d.assetId));
    for (const instance of data.instances) {
      if (!definitionIds.has(instance.assetId)) {
        errors.push(`Instance ${instance.instanceId} references unknown asset: ${instance.assetId}`);
      }
    }
  }
  
  return errors;
}

/**
 * Validates that a LevelExport (v1.0.0) is well-formed
 * Returns array of error messages (empty if valid)
 */
export function validateLevelExport(data: any): string[] {
  const errors: string[] = [];
  
  if (!data.roomType) {
    errors.push('Missing roomType');
  }
  
  if (!data.dimensions) {
    errors.push('Missing dimensions');
  } else {
    if (typeof data.dimensions.width !== 'number') errors.push('Invalid dimensions.width');
    if (typeof data.dimensions.length !== 'number') errors.push('Invalid dimensions.length');
    if (typeof data.dimensions.height !== 'number') errors.push('Invalid dimensions.height');
  }
  
  if (!data.walls || !Array.isArray(data.walls)) {
    errors.push('Missing or invalid walls array');
  }
  
  if (!data.objects || !Array.isArray(data.objects)) {
    errors.push('Missing or invalid objects array');
  }
  
  return errors;
}

/**
 * Safely migrates any export format to v1.5.0
 * Returns KosmosExport or throws error with details
 */
export function migrateToV15(
  data: any,
  assetCatalog: AssetDefinition[]
): KosmosExport {
  const version = detectExportVersion(data);
  
  switch (version) {
    case '1.5.0':
      // Already v1.5.0, validate and return
      const v15Errors = validateKosmosExport(data);
      if (v15Errors.length > 0) {
        throw new Error(`Invalid v1.5.0 export:\n${v15Errors.join('\n')}`);
      }
      return data as KosmosExport;
      
    case '1.0.0':
      // Migrate from v1.0.0
      const v10Errors = validateLevelExport(data);
      if (v10Errors.length > 0) {
        throw new Error(`Invalid v1.0.0 export:\n${v10Errors.join('\n')}`);
      }
      return convertLevelExportToKosmos(data as LevelExport, assetCatalog);
      
    case 'unknown':
    default:
      throw new Error('Unknown or unsupported export format. Unable to detect version.');
  }
}
