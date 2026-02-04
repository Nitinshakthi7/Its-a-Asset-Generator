import { ParametricAssetDefinition, AssetClass } from './types';
import { OFFICE_ASSETS, DINING_ASSETS } from './constants.parametric.part2';

/**
 * KOSMOS Parametric Asset Catalog
 * Phase-1.5 Universal Asset System
 * 
 * All assets use parametric schemas with configurable parameters.
 * System assets use 'system:' namespace prefix.
 */

// ============================================================================
// LIVING ROOM ASSETS
// ============================================================================

const LIVING_ROOM_ASSETS: ParametricAssetDefinition[] = [
  {
    assetId: 'system:sofa_3seat_fabric',
    name: '3-Seater Fabric Sofa',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard 3-seater family sofa.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 2.2, constraints: { min: 1.8, max: 2.8, step: 0.1, unit: 'meters' }, engineHint: 'Sofa width' },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.95, constraints: { min: 0.8, max: 1.2, step: 0.05, unit: 'meters' }, engineHint: 'Sofa depth' },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.85, constraints: { min: 0.7, max: 1.0, step: 0.05, unit: 'meters' }, engineHint: 'Sofa height' }
      ]
    },
    engineHints: { boundingBox: { width: 2.2, depth: 0.95, height: 0.85 } },
    metadata: { tags: ['Sofa', 'Seating'], version: '1.0' }
  },
  {
    assetId: 'system:sofa_loveseat_leather',
    name: 'Leather Loveseat',
    assetClass: AssetClass.FURNITURE,
    description: 'Compact leather loveseat.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.6, constraints: { min: 1.4, max: 2.0, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.95, constraints: { min: 0.8, max: 1.2, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.85, constraints: { min: 0.7, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.6, depth: 0.95, height: 0.85 } },
    metadata: { tags: ['Sofa', 'Seating'], version: '1.0' }
  },
  {
    assetId: 'system:sofa_sectional_left',
    name: 'L-Sectional (Left)',
    assetClass: AssetClass.FURNITURE,
    description: 'Large sectional with left-side chaise.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 2.8, constraints: { min: 2.4, max: 3.5, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 1.7, constraints: { min: 1.5, max: 2.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.85, constraints: { min: 0.7, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 2.8, depth: 1.7, height: 0.85 } },
    metadata: { tags: ['Sofa', 'Sectional'], version: '1.0' }
  },
  {
    assetId: 'system:sofa_sectional_right',
    name: 'L-Sectional (Right)',
    assetClass: AssetClass.FURNITURE,
    description: 'Large sectional with right-side chaise.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 2.8, constraints: { min: 2.4, max: 3.5, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 1.7, constraints: { min: 1.5, max: 2.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.85, constraints: { min: 0.7, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 2.8, depth: 1.7, height: 0.85 } },
    metadata: { tags: ['Sofa', 'Sectional'], version: '1.0' }
  },
  {
    assetId: 'system:chair_accent_wingback',
    name: 'Accent Armchair',
    assetClass: AssetClass.FURNITURE,
    description: 'Statement wingback chair.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.9, constraints: { min: 0.7, max: 1.1, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.85, constraints: { min: 0.7, max: 1.0, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.95, constraints: { min: 0.8, max: 1.1, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.9, depth: 0.85, height: 0.95 } },
    metadata: { tags: ['Chair', 'Seating'], version: '1.0' }
  },
  {
    assetId: 'system:chair_recliner',
    name: 'Recliner Chair',
    assetClass: AssetClass.FURNITURE,
    description: 'Plush reclining chair.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.0, constraints: { min: 0.8, max: 1.2, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 1.0, constraints: { min: 0.9, max: 1.3, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.0, constraints: { min: 0.9, max: 1.2, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.0, depth: 1.0, height: 1.0 } },
    metadata: { tags: ['Chair', 'Seating'], version: '1.0' }
  },
  {
    assetId: 'system:table_coffee_rect',
    name: 'Coffee Table (Rect)',
    assetClass: AssetClass.FURNITURE,
    description: 'Solid oak rectangular coffee table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.2, constraints: { min: 0.9, max: 1.6, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.6, constraints: { min: 0.5, max: 0.8, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.45, constraints: { min: 0.35, max: 0.55, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.2, depth: 0.6, height: 0.45 } },
    metadata: { tags: ['Table', 'Coffee Table'], version: '1.0' }
  },
  {
    assetId: 'system:table_coffee_round',
    name: 'Coffee Table (Round)',
    assetClass: AssetClass.FURNITURE,
    description: 'Modern round metal coffee table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Diameter', type: 'number', defaultValue: 0.8, constraints: { min: 0.6, max: 1.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Diameter', type: 'number', defaultValue: 0.8, constraints: { min: 0.6, max: 1.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.45, constraints: { min: 0.35, max: 0.55, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.8, depth: 0.8, height: 0.45 } },
    metadata: { tags: ['Table', 'Coffee Table'], version: '1.0' }
  },
  {
    assetId: 'system:storage_media_console',
    name: 'Media Console',
    assetClass: AssetClass.FURNITURE,
    description: 'Low profile TV stand unit.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.8, constraints: { min: 1.4, max: 2.4, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.45, constraints: { min: 0.35, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.5, constraints: { min: 0.4, max: 0.7, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.8, depth: 0.45, height: 0.5 } },
    metadata: { tags: ['Storage', 'Media'], version: '1.0' }
  },
  {
    assetId: 'system:tv_55_4k',
    name: '55" 4K TV',
    assetClass: AssetClass.FURNITURE,
    description: '55-inch Smart LED TV.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.23, constraints: { min: 1.23, max: 1.23, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.05, constraints: { min: 0.05, max: 0.05, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.71, constraints: { min: 0.71, max: 0.71, step: 0.01, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.23, depth: 0.05, height: 0.71 } },
    metadata: { tags: ['Electronics', 'TV'], version: '1.0' }
  },
  {
    assetId: 'system:tv_65_oled',
    name: '65" OLED TV',
    assetClass: AssetClass.FURNITURE,
    description: '65-inch OLED 4K TV.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.45, constraints: { min: 1.45, max: 1.45, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.04, constraints: { min: 0.04, max: 0.04, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.83, constraints: { min: 0.83, max: 0.83, step: 0.01, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.45, depth: 0.04, height: 0.83 } },
    metadata: { tags: ['Electronics', 'TV'], version: '1.0' }
  },
  {
    assetId: 'system:tv_75_qled',
    name: '75" QLED TV',
    assetClass: AssetClass.FURNITURE,
    description: 'Large 75-inch theater display.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.68, constraints: { min: 1.68, max: 1.68, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.05, constraints: { min: 0.05, max: 0.05, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.96, constraints: { min: 0.96, max: 0.96, step: 0.01, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.68, depth: 0.05, height: 0.96 } },
    metadata: { tags: ['Electronics', 'TV'], version: '1.0' }
  },
  {
    assetId: 'system:storage_bookshelf',
    name: 'Bookshelf',
    assetClass: AssetClass.FURNITURE,
    description: 'Tall 5-shelf bookcase.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.8, constraints: { min: 0.6, max: 1.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.3, constraints: { min: 0.25, max: 0.4, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.8, constraints: { min: 1.5, max: 2.2, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.8, depth: 0.3, height: 1.8 } },
    metadata: { tags: ['Storage', 'Bookshelf'], version: '1.0' }
  },
  {
    assetId: 'system:lighting_floor_lamp',
    name: 'Floor Lamp',
    assetClass: AssetClass.FURNITURE,
    description: 'Standing arc lamp with shade.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.6, constraints: { min: 1.4, max: 2.0, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.4, depth: 0.4, height: 1.6 } },
    metadata: { tags: ['Lighting', 'Lamp'], version: '1.0' }
  },
  {
    assetId: 'system:rug_area_large',
    name: 'Large Area Rug',
    assetClass: AssetClass.FURNITURE,
    description: 'Soft wool area rug (8x10ft approx).',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 3.0, constraints: { min: 2.0, max: 4.0, step: 0.5, unit: 'meters' } },
        { parameterId: 'depth', label: 'Length', type: 'number', defaultValue: 2.4, constraints: { min: 1.5, max: 3.5, step: 0.5, unit: 'meters' } },
        { parameterId: 'height', label: 'Thickness', type: 'number', defaultValue: 0.02, constraints: { min: 0.01, max: 0.05, step: 0.01, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 3.0, depth: 2.4, height: 0.02 } },
    metadata: { tags: ['Rug', 'Decor'], version: '1.0' }
  },
  {
    assetId: 'system:decor_plant_indoor',
    name: 'Indoor Plant',
    assetClass: AssetClass.FURNITURE,
    description: 'Large potted fiddle leaf fig.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.5, constraints: { min: 0.3, max: 0.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.5, constraints: { min: 0.3, max: 0.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.2, constraints: { min: 0.8, max: 2.0, step: 0.2, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.5, depth: 0.5, height: 1.2 } },
    metadata: { tags: ['Decor', 'Plant'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_ac_split',
    name: 'Split AC Unit',
    assetClass: AssetClass.FURNITURE,
    description: 'Wall mounted air conditioner.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.9, constraints: { min: 0.7, max: 1.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.22, constraints: { min: 0.18, max: 0.3, step: 0.02, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.3, constraints: { min: 0.25, max: 0.4, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.9, depth: 0.22, height: 0.3 } },
    metadata: { tags: ['Appliance', 'AC'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_ceiling_fan',
    name: 'Ceiling Fan',
    assetClass: AssetClass.FURNITURE,
    description: '52-inch ceiling fan.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Diameter', type: 'number', defaultValue: 1.3, constraints: { min: 1.0, max: 1.6, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Diameter', type: 'number', defaultValue: 1.3, constraints: { min: 1.0, max: 1.6, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.5, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.3, depth: 1.3, height: 0.4 } },
    metadata: { tags: ['Appliance', 'Fan'], version: '1.0' }
  }
];

// ============================================================================
// BEDROOM ASSETS
// ============================================================================

const BEDROOM_ASSETS: ParametricAssetDefinition[] = [
  {
    assetId: 'system:bed_queen_frame',
    name: 'Queen Bed Frame',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard Queen size bed.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.6, constraints: { min: 1.5, max: 1.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Length', type: 'number', defaultValue: 2.15, constraints: { min: 2.0, max: 2.3, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.1, constraints: { min: 0.9, max: 1.4, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.6, depth: 2.15, height: 1.1 } },
    metadata: { tags: ['Bed', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:bed_king_frame',
    name: 'King Bed Frame',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard King size bed.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 2.0, constraints: { min: 1.9, max: 2.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Length', type: 'number', defaultValue: 2.15, constraints: { min: 2.0, max: 2.3, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.1, constraints: { min: 0.9, max: 1.4, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 2.0, depth: 2.15, height: 1.1 } },
    metadata: { tags: ['Bed', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:table_nightstand',
    name: 'Nightstand',
    assetClass: AssetClass.FURNITURE,
    description: 'Bedside table with drawer.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.5, constraints: { min: 0.4, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.55, constraints: { min: 0.45, max: 0.7, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.5, depth: 0.4, height: 0.55 } },
    metadata: { tags: ['Table', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:storage_dresser_6drawer',
    name: '6-Drawer Dresser',
    assetClass: AssetClass.FURNITURE,
    description: 'Wide double dresser.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.5, constraints: { min: 1.2, max: 1.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.5, constraints: { min: 0.4, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.85, constraints: { min: 0.7, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.5, depth: 0.5, height: 0.85 } },
    metadata: { tags: ['Storage', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:storage_wardrobe_tall',
    name: 'Tall Wardrobe',
    assetClass: AssetClass.FURNITURE,
    description: 'Tall 2-door wardrobe.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.0, constraints: { min: 0.8, max: 1.3, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.6, constraints: { min: 0.5, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 2.1, constraints: { min: 1.8, max: 2.4, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.0, depth: 0.6, height: 2.1 } },
    metadata: { tags: ['Storage', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:storage_wardrobe_triple',
    name: 'Triple Wardrobe',
    assetClass: AssetClass.FURNITURE,
    description: 'Large 3-door wardrobe with mirror.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.5, constraints: { min: 1.3, max: 1.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.6, constraints: { min: 0.5, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 2.1, constraints: { min: 1.8, max: 2.4, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.5, depth: 0.6, height: 2.1 } },
    metadata: { tags: ['Storage', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:decor_mirror_standing',
    name: 'Standing Mirror',
    assetClass: AssetClass.FURNITURE,
    description: 'Full length floor mirror.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.5, constraints: { min: 0.4, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.05, constraints: { min: 0.05, max: 0.1, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.6, constraints: { min: 1.4, max: 2.0, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.5, depth: 0.05, height: 1.6 } },
    metadata: { tags: ['Decor', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:table_vanity',
    name: 'Vanity Table',
    assetClass: AssetClass.FURNITURE,
    description: 'Makeup vanity with mirror.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.0, constraints: { min: 0.8, max: 1.3, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.4, constraints: { min: 1.2, max: 1.6, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.0, depth: 0.45, height: 1.4 } },
    metadata: { tags: ['Table', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:chair_ottoman',
    name: 'Ottoman',
    assetClass: AssetClass.FURNITURE,
    description: 'Fabric storage ottoman.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.6, constraints: { min: 0.4, max: 0.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.6, constraints: { min: 0.4, max: 0.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.45, constraints: { min: 0.35, max: 0.55, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.6, depth: 0.6, height: 0.45 } },
    metadata: { tags: ['Chair', 'Bedroom'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_ac_window',
    name: 'Window AC',
    assetClass: AssetClass.FURNITURE,
    description: 'Window mounted AC unit.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.5, constraints: { min: 0.4, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.35, constraints: { min: 0.3, max: 0.45, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.5, depth: 0.4, height: 0.35 } },
    metadata: { tags: ['Appliance', 'Bedroom'], version: '1.0' }
  }
];

// ============================================================================
// KITCHEN ASSETS
// ============================================================================

const KITCHEN_ASSETS: ParametricAssetDefinition[] = [
  {
    assetId: 'system:appliance_fridge_french',
    name: 'French Door Fridge',
    assetClass: AssetClass.FURNITURE,
    description: 'Large stainless steel refrigerator.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.91, constraints: { min: 0.85, max: 1.0, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.85, constraints: { min: 0.75, max: 0.95, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.78, constraints: { min: 1.6, max: 2.0, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.91, depth: 0.85, height: 1.78 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_fridge_standard',
    name: 'Standard Fridge',
    assetClass: AssetClass.FURNITURE,
    description: 'Top freezer refrigerator.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.76, constraints: { min: 0.7, max: 0.85, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.8, constraints: { min: 0.7, max: 0.9, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.7, constraints: { min: 1.5, max: 1.9, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.76, depth: 0.8, height: 1.7 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_range_gas',
    name: 'Gas Range (30")',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard width gas stove.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.76, constraints: { min: 0.7, max: 0.9, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.7, constraints: { min: 0.6, max: 0.8, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.91, constraints: { min: 0.85, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.76, depth: 0.7, height: 0.91 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_dishwasher',
    name: 'Dishwasher (24")',
    assetClass: AssetClass.FURNITURE,
    description: 'Built-in dishwasher.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.61, constraints: { min: 0.55, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.6, constraints: { min: 0.55, max: 0.7, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.86, constraints: { min: 0.8, max: 0.95, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.61, depth: 0.6, height: 0.86 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_washer_front',
    name: 'Front Load Washer',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard front-load washer.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.68, constraints: { min: 0.6, max: 0.75, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.8, constraints: { min: 0.7, max: 0.9, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.98, constraints: { min: 0.9, max: 1.1, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.68, depth: 0.8, height: 0.98 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_dryer_front',
    name: 'Front Load Dryer',
    assetClass: AssetClass.FURNITURE,
    description: 'Matching dryer unit.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.68, constraints: { min: 0.6, max: 0.75, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.8, constraints: { min: 0.7, max: 0.9, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.98, constraints: { min: 0.9, max: 1.1, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.68, depth: 0.8, height: 0.98 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:appliance_microwave',
    name: 'Microwave',
    assetClass: AssetClass.FURNITURE,
    description: 'Countertop microwave.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.53, constraints: { min: 0.45, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.3, constraints: { min: 0.25, max: 0.4, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.53, depth: 0.4, height: 0.3 } },
    metadata: { tags: ['Appliance', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:table_island_kitchen',
    name: 'Kitchen Island',
    assetClass: AssetClass.FURNITURE,
    description: 'Island workspace with overhang.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.6, constraints: { min: 1.2, max: 2.4, step: 0.2, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.9, constraints: { min: 0.7, max: 1.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.9, constraints: { min: 0.85, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.6, depth: 0.9, height: 0.9 } },
    metadata: { tags: ['Table', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:chair_barstool',
    name: 'Bar Stool',
    assetClass: AssetClass.FURNITURE,
    description: 'Counter height stool.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.65, max: 0.85, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.4, depth: 0.4, height: 0.75 } },
    metadata: { tags: ['Chair', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:table_dining_4p',
    name: 'Dining Table (4p)',
    assetClass: AssetClass.FURNITURE,
    description: 'Small rectangular dining table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.2, constraints: { min: 1.0, max: 1.5, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.8, constraints: { min: 0.7, max: 1.0, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.7, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.2, depth: 0.8, height: 0.75 } },
    metadata: { tags: ['Table', 'Kitchen'], version: '1.0' }
  },
  {
    assetId: 'system:cabinet_pantry',
    name: 'Pantry Cabinet',
    assetClass: AssetClass.FURNITURE,
    description: 'Tall food storage cabinet.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.8, constraints: { min: 0.6, max: 1.0, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 2.0, constraints: { min: 1.8, max: 2.4, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.8, depth: 0.4, height: 2.0 } },
    metadata: { tags: ['Cabinet', 'Kitchen'], version: '1.0' }
  }
];

// Export catalog by room type for backward compatibility
export const PARAMETRIC_CATALOG = {
  LIVING_ROOM: LIVING_ROOM_ASSETS,
  BEDROOM: BEDROOM_ASSETS,
  KITCHEN: KITCHEN_ASSETS,
  OFFICE: OFFICE_ASSETS,
  DINING: DINING_ASSETS
};

// Export flat catalog for system catalog manager
export const SYSTEM_CATALOG: ParametricAssetDefinition[] = [
  ...LIVING_ROOM_ASSETS,
  ...BEDROOM_ASSETS,
  ...KITCHEN_ASSETS,
  ...OFFICE_ASSETS,
  ...DINING_ASSETS
];

