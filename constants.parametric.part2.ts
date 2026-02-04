import { ParametricAssetDefinition, AssetClass } from './types';

/**
 * KOSMOS Parametric Asset Catalog - Part 2
 * Office and Dining Room Assets
 */

// ============================================================================
// OFFICE ASSETS
// ============================================================================

export const OFFICE_ASSETS: ParametricAssetDefinition[] = [
  {
    assetId: 'system:desk_standing',
    name: 'Standing Desk',
    assetClass: AssetClass.FURNITURE,
    description: 'Adjustable height desk.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.4, constraints: { min: 1.2, max: 1.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.7, constraints: { min: 0.6, max: 0.9, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.1, constraints: { min: 0.7, max: 1.2, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.4, depth: 0.7, height: 1.1 } },
    metadata: { tags: ['Desk', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:desk_lshape',
    name: 'L-Shape Desk',
    assetClass: AssetClass.FURNITURE,
    description: 'Corner workstation desk.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.6, constraints: { min: 1.4, max: 2.0, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 1.4, constraints: { min: 1.2, max: 1.8, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.7, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.6, depth: 1.4, height: 0.75 } },
    metadata: { tags: ['Desk', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:chair_ergo_mesh',
    name: 'Ergo Mesh Chair',
    assetClass: AssetClass.FURNITURE,
    description: 'High-end ergonomic chair.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.7, constraints: { min: 0.6, max: 0.8, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.7, constraints: { min: 0.6, max: 0.8, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.1, constraints: { min: 1.0, max: 1.3, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.7, depth: 0.7, height: 1.1 } },
    metadata: { tags: ['Chair', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:monitor_27',
    name: '27" Monitor',
    assetClass: AssetClass.FURNITURE,
    description: '27-inch IPS monitor.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.61, constraints: { min: 0.61, max: 0.61, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.2, constraints: { min: 0.15, max: 0.25, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.5, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.61, depth: 0.2, height: 0.45 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:monitor_34_ultrawide',
    name: '34" Ultrawide Monitor',
    assetClass: AssetClass.FURNITURE,
    description: 'Curved ultrawide display.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.81, constraints: { min: 0.81, max: 0.81, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.25, constraints: { min: 0.2, max: 0.3, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.5, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.81, depth: 0.25, height: 0.45 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:monitor_dual_setup',
    name: 'Dual Monitor Setup',
    assetClass: AssetClass.FURNITURE,
    description: 'Two 24-inch monitors on stand.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.2, constraints: { min: 1.0, max: 1.4, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.25, constraints: { min: 0.2, max: 0.3, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.5, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.2, depth: 0.25, height: 0.45 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:pc_gaming_glass',
    name: 'Gaming PC (Glass)',
    assetClass: AssetClass.FURNITURE,
    description: 'High-end PC with glass panel.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.22, constraints: { min: 0.2, max: 0.25, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.48, constraints: { min: 0.4, max: 0.55, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.22, depth: 0.45, height: 0.48 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:pc_desktop_standard',
    name: 'Standard Desktop PC',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard office tower.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.2, constraints: { min: 0.18, max: 0.25, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.45, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.45, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.2, depth: 0.4, height: 0.4 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:laptop_15',
    name: 'Laptop',
    assetClass: AssetClass.FURNITURE,
    description: '15-inch laptop open.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.35, constraints: { min: 0.3, max: 0.4, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.25, constraints: { min: 0.2, max: 0.3, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.2, constraints: { min: 0.15, max: 0.25, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.35, depth: 0.25, height: 0.2 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:keyboard_mechanical',
    name: 'Mechanical Keyboard',
    assetClass: AssetClass.FURNITURE,
    description: 'RGB mechanical keyboard.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.15, constraints: { min: 0.12, max: 0.18, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.03, constraints: { min: 0.02, max: 0.05, step: 0.01, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.45, depth: 0.15, height: 0.03 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:speakers_bookshelf',
    name: 'Bookshelf Speakers',
    assetClass: AssetClass.FURNITURE,
    description: 'Pair of audio speakers.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.15, constraints: { min: 0.12, max: 0.2, step: 0.01, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.18, constraints: { min: 0.15, max: 0.22, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.25, constraints: { min: 0.2, max: 0.3, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.15, depth: 0.18, height: 0.25 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:printer_laser',
    name: 'Laser Printer',
    assetClass: AssetClass.FURNITURE,
    description: 'Compact home office printer.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.25, constraints: { min: 0.2, max: 0.3, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.4, depth: 0.4, height: 0.25 } },
    metadata: { tags: ['Electronics', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:lighting_desk_lamp',
    name: 'Desk Lamp',
    assetClass: AssetClass.FURNITURE,
    description: 'Adjustable desk lamp.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.15, constraints: { min: 0.1, max: 0.2, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.15, constraints: { min: 0.1, max: 0.2, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.4, constraints: { min: 0.3, max: 0.6, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.15, depth: 0.15, height: 0.4 } },
    metadata: { tags: ['Lighting', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:storage_filing_cabinet',
    name: 'Filing Cabinet',
    assetClass: AssetClass.FURNITURE,
    description: '3-drawer under-desk unit.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.4, constraints: { min: 0.35, max: 0.5, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.5, constraints: { min: 0.4, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.65, constraints: { min: 0.5, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.4, depth: 0.5, height: 0.65 } },
    metadata: { tags: ['Storage', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:storage_bookshelf_wall',
    name: 'Bookshelf Wall',
    assetClass: AssetClass.FURNITURE,
    description: 'Wide tall bookshelf.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.2, constraints: { min: 1.0, max: 1.6, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.3, constraints: { min: 0.25, max: 0.4, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 2.0, constraints: { min: 1.8, max: 2.4, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.2, depth: 0.3, height: 2.0 } },
    metadata: { tags: ['Storage', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:table_meeting',
    name: 'Meeting Table',
    assetClass: AssetClass.FURNITURE,
    description: 'Conference table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 2.0, constraints: { min: 1.6, max: 3.0, step: 0.2, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 1.0, constraints: { min: 0.8, max: 1.4, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.7, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 2.0, depth: 1.0, height: 0.75 } },
    metadata: { tags: ['Table', 'Office'], version: '1.0' }
  },
  {
    assetId: 'system:decor_whiteboard',
    name: 'Whiteboard',
    assetClass: AssetClass.FURNITURE,
    description: 'Wall mounted whiteboard.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.5, constraints: { min: 1.0, max: 2.4, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Thickness', type: 'number', defaultValue: 0.02, constraints: { min: 0.01, max: 0.05, step: 0.01, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.0, constraints: { min: 0.6, max: 1.2, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.5, depth: 0.02, height: 1.0 } },
    metadata: { tags: ['Decor', 'Office'], version: '1.0' }
  }
];

// ============================================================================
// DINING ROOM ASSETS
// ============================================================================

export const DINING_ASSETS: ParametricAssetDefinition[] = [
  {
    assetId: 'system:table_dining_6p',
    name: 'Dining Table (6p)',
    assetClass: AssetClass.FURNITURE,
    description: 'Standard 6-person table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.8, constraints: { min: 1.6, max: 2.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.9, constraints: { min: 0.8, max: 1.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.7, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.8, depth: 0.9, height: 0.75 } },
    metadata: { tags: ['Table', 'Dining'], version: '1.0' }
  },
  {
    assetId: 'system:table_round_4p',
    name: 'Round Table (4p)',
    assetClass: AssetClass.FURNITURE,
    description: 'Round family dining table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Diameter', type: 'number', defaultValue: 1.2, constraints: { min: 1.0, max: 1.5, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Diameter', type: 'number', defaultValue: 1.2, constraints: { min: 1.0, max: 1.5, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.7, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.2, depth: 1.2, height: 0.75 } },
    metadata: { tags: ['Table', 'Dining'], version: '1.0' }
  },
  {
    assetId: 'system:table_grand_8p',
    name: 'Grand Table (8p)',
    assetClass: AssetClass.FURNITURE,
    description: 'Large grand dining table.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 2.4, constraints: { min: 2.0, max: 3.0, step: 0.2, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 1.0, constraints: { min: 0.9, max: 1.3, step: 0.1, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.75, constraints: { min: 0.7, max: 0.8, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 2.4, depth: 1.0, height: 0.75 } },
    metadata: { tags: ['Table', 'Dining'], version: '1.0' }
  },
  {
    assetId: 'system:chair_dining',
    name: 'Dining Chair',
    assetClass: AssetClass.FURNITURE,
    description: 'High back dining chair.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 0.5, constraints: { min: 0.45, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.55, constraints: { min: 0.5, max: 0.65, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.95, constraints: { min: 0.85, max: 1.1, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 0.5, depth: 0.55, height: 0.95 } },
    metadata: { tags: ['Chair', 'Dining'], version: '1.0' }
  },
  {
    assetId: 'system:storage_buffet',
    name: 'Buffet Sideboard',
    assetClass: AssetClass.FURNITURE,
    description: 'Server storage unit.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.8, constraints: { min: 1.5, max: 2.2, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 0.85, constraints: { min: 0.75, max: 1.0, step: 0.05, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.8, depth: 0.45, height: 0.85 } },
    metadata: { tags: ['Storage', 'Dining'], version: '1.0' }
  },
  {
    assetId: 'system:storage_china_cabinet',
    name: 'China Cabinet',
    assetClass: AssetClass.FURNITURE,
    description: 'Glass front display cabinet.',
    parameterSchema: {
      parameters: [
        { parameterId: 'width', label: 'Width', type: 'number', defaultValue: 1.2, constraints: { min: 1.0, max: 1.5, step: 0.1, unit: 'meters' } },
        { parameterId: 'depth', label: 'Depth', type: 'number', defaultValue: 0.45, constraints: { min: 0.4, max: 0.6, step: 0.05, unit: 'meters' } },
        { parameterId: 'height', label: 'Height', type: 'number', defaultValue: 1.9, constraints: { min: 1.7, max: 2.2, step: 0.1, unit: 'meters' } }
      ]
    },
    engineHints: { boundingBox: { width: 1.2, depth: 0.45, height: 1.9 } },
    metadata: { tags: ['Storage', 'Dining'], version: '1.0' }
  }
];
