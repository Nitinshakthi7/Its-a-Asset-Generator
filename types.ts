export enum RoomType {
  LIVING_ROOM = 'Living Room',
  BEDROOM = 'Bedroom',
  KITCHEN = 'Kitchen',
  OFFICE = 'Home Office',
  DINING = 'Dining Room',
  EMPTY = 'Empty Room'
}

export interface Dimensions {
  width: number;  // in meters
  length: number; // in meters
  height: number; // in meters (ceiling height)
}

export interface FurnitureItem {
  id: string;
  assetId?: string;         // Reference to AssetDefinition (optional for backward compatibility)
  name: string;
  category: string;
  description: string;
  price: number;
  width: number; // in meters
  depth: number; // in meters
  height?: number; // in meters (informational)
  x: number; // relative to room origin (meters)
  y: number; // relative to room origin (meters)
  elevation?: number; // relative to floor (meters)
  rotation: number; // degrees
  color: string;
  link?: string; // simulation of external link
}

export interface BudgetCategory {
  name: string;
  value: number;
  color: string;
}

export interface AIAnalysis {
  crowdedness: string;
  suggestions: string[];
  styleScore: number;
  missingEssentials: string[];
  warnings?: string[];
  analysis?: string;
}

// ============================================================================
// PHASE 1: CLEAN DATA ARCHITECTURE
// ============================================================================

// Asset Definition (catalog entry - what objects ARE)
export interface AssetDefinition {
  assetId: string;              // Unique semantic identifier (e.g., "sofa_3seat_fabric")
  name: string;                 // Display name
  category: string;             // Semantic category (Sofa, Bed, Table, etc.)
  description: string;          // Human-readable description
  dimensions: {                 // Authoritative bounding box
    width: number;              // meters
    depth: number;              // meters
    height: number;             // meters
  };
  price?: number;               // Optional metadata
  color?: string;               // Optional visual hint (hex color)
  link?: string;                // Optional external reference
}

// Object Instance (placed in room - WHERE objects are)
export interface ObjectInstance {
  instanceId: string;           // Unique instance ID
  assetId: string;              // Reference to AssetDefinition
  transform: {
    position: {
      x: number;                // meters from room origin
      y: number;                // meters from room origin (depth in 2D)
      z?: number;               // elevation (optional, default 0)
    };
    rotation: number;           // degrees (Y-axis rotation)
    scale?: {                   // optional non-uniform scale
      x: number;
      y: number;
      z: number;
    };
  };
}

// Wall Definition (procedurally generated from room dimensions)
export interface Wall {
  id: string;                   // Wall identifier (wall_north, wall_south, etc.)
  start: {                      // Start coordinate
    x: number;                  // meters
    y: number;                  // meters
  };
  end: {                        // End coordinate
    x: number;                  // meters
    y: number;                  // meters
  };
  height: number;               // meters (wall height)
  thickness: number;            // meters (wall thickness)
}

// Level Export Format (deterministic, engine-ready)
export interface LevelExport {
  version: string;              // Export format version
  roomType: RoomType;
  dimensions: Dimensions;
  walls: Wall[];                // Procedurally generated walls
  objects: ObjectInstance[];
  metadata?: {
    exportedAt: string;         // ISO timestamp
    appVersion?: string;
  };
}

// ============================================================================
// LEGACY INTERFACES (for backward compatibility during transition)
// ============================================================================

export interface AppState {
  stage: 'landing' | 'home' | 'setup' | 'design' | 'import' | 'createAsset';
  roomType: RoomType;
  dimensions: Dimensions;
  items: FurnitureItem[];
  backgroundImage?: string | null;
}

// ============================================================================
// PHASE 1.5: UNIVERSAL PARAMETRIC ASSET + SPACE AUTHORING
// ============================================================================

// Asset Class (semantic categorization of entity types)
export enum AssetClass {
  WEAPON = 'weapon',
  VEHICLE = 'vehicle',
  FOLIAGE = 'foliage',
  FURNITURE = 'furniture',
  STRUCTURE = 'structure',
  PROP = 'prop',
  MACHINE = 'machine',
  MODULAR_PIECE = 'modular_piece',
}

// Parameter Type (supported parameter value types)
export type ParameterType = 'number' | 'string' | 'enum' | 'boolean';

// Parameter Definition (defines a configurable parameter)
export interface ParameterDefinition {
  parameterId: string;           // Unique within this asset
  label: string;                 // Human-readable name
  type: ParameterType;
  defaultValue: number | string | boolean;
  constraints?: {
    min?: number;                // For numbers
    max?: number;
    step?: number;
    options?: string[];          // For enums
    unit?: string;               // 'meters', 'degrees', etc.
  };
  engineHint?: string;           // How engine should interpret this parameter
}

// Parameter Schema (collection of parameters for an asset)
export interface ParameterSchema {
  parameters: ParameterDefinition[];
}

// Spatial Context Type (types of world containers)
export enum SpatialContextType {
  ROOM = 'room',               // Bounded rectangular interior
  TERRAIN = 'terrain',         // Outdoor landscape
  EMPTY_WORLD = 'empty_world', // Unbounded 3D space
  CUSTOM = 'custom',           // User-defined bounds
}

// Spatial Context (defines the world container for instances)
export interface SpatialContext {
  contextType: SpatialContextType;
  bounds?: {
    width?: number;            // For ROOM and CUSTOM
    length?: number;           // For ROOM and CUSTOM
    height?: number;           // For ROOM and CUSTOM
    terrainSize?: {            // For TERRAIN
      x: number;
      y: number;
    };
  };
  metadata?: {
    roomType?: string;         // For ROOM context
    biome?: string;            // For TERRAIN context
  };
}

// Parametric Asset Definition (Phase-1.5)
export interface ParametricAssetDefinition {
  assetId: string;               // Stable unique identifier (with namespace)
  name: string;                  // Human-readable name
  assetClass: AssetClass;        // Semantic category
  description: string;
  
  parameterSchema: ParameterSchema;  // What can be configured
  
  engineHints?: {
    unrealBlueprintPath?: string;    // Suggested BP path
    unrealConstructionScript?: string; // How to build this
    boundingBox?: {                  // Approximate spatial extent
      width: number;
      depth: number;
      height: number;
    };
  };
  
  metadata?: {
    author?: string;
    version?: string;
    tags?: string[];
    thumbnailUrl?: string;
  };
}

// Parametric Object Instance (Phase-1.5)
export interface ParametricObjectInstance {
  instanceId: string;            // Unique per placement
  assetId: string;               // Reference to ParametricAssetDefinition
  
  transform: {
    position: { x: number; y: number; z: number; };
    rotation: { x: number; y: number; z: number; }; // Euler angles (degrees)
    scale?: { x: number; y: number; z: number; };   // Optional scale
  };
  
  parameterOverrides: {          // Instance-specific parameter values
    [parameterId: string]: number | string | boolean;
  };
}

// KOSMOS Export Format (Phase-1.5)
export interface KosmosExport {
  version: string;               // "1.5.0"
  
  assetDefinitions: ParametricAssetDefinition[];  // All referenced definitions
  
  spatialContext: SpatialContext;       // World container
  
  instances: ParametricObjectInstance[];          // Placed, configured entities
  
  metadata?: {
    exportedAt: string;          // ISO 8601
    exportedBy?: string;         // Tool version
    projectName?: string;
  };
}

// User Catalog (for user-created asset definitions)
export interface UserCatalog {
  catalogVersion: string;        // "1.0"
  definitions: ParametricAssetDefinition[];
}