
import { RoomType, AssetDefinition } from './types';

export const PIXELS_PER_METER = 50;

export const DEFAULT_ROOM_DIMS = { width: 4, length: 5, height: 2.7 };

export const ROOM_PRESETS = [
  { type: RoomType.LIVING_ROOM, label: "Living Room", icon: "sofa" },
  { type: RoomType.BEDROOM, label: "Bedroom", icon: "bed" },
  { type: RoomType.KITCHEN, label: "Kitchen", icon: "utensils" },
  { type: RoomType.OFFICE, label: "Home Office", icon: "briefcase" },
  { type: RoomType.DINING, label: "Dining Room", icon: "coffee" },
];

export const MOCK_PALETTE = [
  "#94a3b8", // Slate
  "#f87171", // Red
  "#fbbf24", // Amber
  "#4ade80", // Green
  "#60a5fa", // Blue
  "#818cf8", // Indigo
  "#a78bfa", // Violet
  "#f472b6", // Pink
  "#e2e8f0", // Light Grey
  "#1e293b", // Dark Slate
  "#78350f", // Wood/Brown
  "#000000", // Black
  "#ffffff", // White
  "#d4d4d8", // Silver/Metal
];

// ============================================================================
// ASSET CATALOG - Phase 1 Level Designer
// ============================================================================
// Curated catalog with semantic assetIds and authoritative dimensions
// AssetID naming: {category}_{variant}_{material/size} (lowercase, underscores)

export const ASSET_CATALOG: Record<string, AssetDefinition[]> = {
  [RoomType.LIVING_ROOM]: [
    { assetId: "sofa_3seat_fabric", name: "3-Seater Fabric Sofa", category: "Sofa", description: "Standard 3-seater family sofa.", dimensions: { width: 2.2, depth: 0.95, height: 0.85 }, price: 899, color: "#64748b" },
    { assetId: "sofa_loveseat_leather", name: "Leather Loveseat", category: "Sofa", description: "Compact leather loveseat.", dimensions: { width: 1.6, depth: 0.95, height: 0.85 }, price: 1200, color: "#78350f" },
    { assetId: "sofa_sectional_left", name: "L-Sectional (Left)", category: "Sofa", description: "Large sectional with left-side chaise.", dimensions: { width: 2.8, depth: 1.7, height: 0.85 }, price: 1500, color: "#1e293b" },
    { assetId: "sofa_sectional_right", name: "L-Sectional (Right)", category: "Sofa", description: "Large sectional with right-side chaise.", dimensions: { width: 2.8, depth: 1.7, height: 0.85 }, price: 1500, color: "#1e293b" },
    { assetId: "chair_accent_wingback", name: "Accent Armchair", category: "Chair", description: "Statement wingback chair.", dimensions: { width: 0.9, depth: 0.85, height: 0.95 }, price: 450, color: "#eab308" },
    { assetId: "chair_recliner", name: "Recliner Chair", category: "Chair", description: "Plush reclining chair.", dimensions: { width: 1.0, depth: 1.0, height: 1.0 }, price: 600, color: "#475569" },
    { assetId: "table_coffee_rect", name: "Coffee Table (Rect)", category: "Table", description: "Solid oak rectangular coffee table.", dimensions: { width: 1.2, depth: 0.6, height: 0.45 }, price: 249, color: "#854d0e" },
    { assetId: "table_coffee_round", name: "Coffee Table (Round)", category: "Table", description: "Modern round metal coffee table.", dimensions: { width: 0.8, depth: 0.8, height: 0.45 }, price: 199, color: "#1e293b" },
    { assetId: "storage_media_console", name: "Media Console", category: "Storage", description: "Low profile TV stand unit.", dimensions: { width: 1.8, depth: 0.45, height: 0.5 }, price: 350, color: "#334155" },
    { assetId: "tv_55_4k", name: "55\" 4K TV", category: "Electronics", description: "55-inch Smart LED TV.", dimensions: { width: 1.23, depth: 0.05, height: 0.71 }, price: 600, color: "#111111" },
    { assetId: "tv_65_oled", name: "65\" OLED TV", category: "Electronics", description: "65-inch OLED 4K TV.", dimensions: { width: 1.45, depth: 0.04, height: 0.83 }, price: 1299, color: "#111111" },
    { assetId: "tv_75_qled", name: "75\" QLED TV", category: "Electronics", description: "Large 75-inch theater display.", dimensions: { width: 1.68, depth: 0.05, height: 0.96 }, price: 1800, color: "#111111" },
    { assetId: "storage_bookshelf", name: "Bookshelf", category: "Storage", description: "Tall 5-shelf bookcase.", dimensions: { width: 0.8, depth: 0.3, height: 1.8 }, price: 150, color: "#ffffff" },
    { assetId: "lighting_floor_lamp", name: "Floor Lamp", category: "Lighting", description: "Standing arc lamp with shade.", dimensions: { width: 0.4, depth: 0.4, height: 1.6 }, price: 120, color: "#d4d4d8" },
    { assetId: "rug_area_large", name: "Large Area Rug", category: "Rug", description: "Soft wool area rug (8x10ft approx).", dimensions: { width: 3.0, depth: 2.4, height: 0.02 }, price: 250, color: "#e2e8f0" },
    { assetId: "decor_plant_indoor", name: "Indoor Plant", category: "Decor", description: "Large potted fiddle leaf fig.", dimensions: { width: 0.5, depth: 0.5, height: 1.2 }, price: 80, color: "#4aa96c" },
    { assetId: "appliance_ac_split", name: "Split AC Unit", category: "Appliance", description: "Wall mounted air conditioner.", dimensions: { width: 0.9, depth: 0.22, height: 0.3 }, price: 600, color: "#f8fafc" },
    { assetId: "appliance_ceiling_fan", name: "Ceiling Fan", category: "Appliance", description: "52-inch ceiling fan.", dimensions: { width: 1.3, depth: 1.3, height: 0.4 }, price: 200, color: "#ffffff" }
  ],
  [RoomType.BEDROOM]: [
    { assetId: "bed_queen_frame", name: "Queen Bed Frame", category: "Bed", description: "Standard Queen size bed.", dimensions: { width: 1.6, depth: 2.15, height: 1.1 }, price: 650, color: "#cbd5e1" },
    { assetId: "bed_king_frame", name: "King Bed Frame", category: "Bed", description: "Standard King size bed.", dimensions: { width: 2.0, depth: 2.15, height: 1.1 }, price: 850, color: "#1e293b" },
    { assetId: "table_nightstand", name: "Nightstand", category: "Table", description: "Bedside table with drawer.", dimensions: { width: 0.5, depth: 0.4, height: 0.55 }, price: 120, color: "#475569" },
    { assetId: "storage_dresser_6drawer", name: "6-Drawer Dresser", category: "Storage", description: "Wide double dresser.", dimensions: { width: 1.5, depth: 0.5, height: 0.85 }, price: 550, color: "#f1f5f9" },
    { assetId: "storage_wardrobe_tall", name: "Tall Wardrobe", category: "Storage", description: "Tall 2-door wardrobe.", dimensions: { width: 1.0, depth: 0.6, height: 2.1 }, price: 900, color: "#ffffff" },
    { assetId: "storage_wardrobe_triple", name: "Triple Wardrobe", category: "Storage", description: "Large 3-door wardrobe with mirror.", dimensions: { width: 1.5, depth: 0.6, height: 2.1 }, price: 1400, color: "#ffffff" },
    { assetId: "decor_mirror_standing", name: "Standing Mirror", category: "Decor", description: "Full length floor mirror.", dimensions: { width: 0.5, depth: 0.05, height: 1.6 }, price: 180, color: "#fbbf24" },
    { assetId: "table_vanity", name: "Vanity Table", category: "Table", description: "Makeup vanity with mirror.", dimensions: { width: 1.0, depth: 0.45, height: 1.4 }, price: 300, color: "#ffffff" },
    { assetId: "chair_ottoman", name: "Ottoman", category: "Chair", description: "Fabric storage ottoman.", dimensions: { width: 0.6, depth: 0.6, height: 0.45 }, price: 100, color: "#94a3b8" },
    { assetId: "appliance_ac_window", name: "Window AC", category: "Appliance", description: "Window mounted AC unit.", dimensions: { width: 0.5, depth: 0.4, height: 0.35 }, price: 300, color: "#ffffff" }
  ],
  [RoomType.KITCHEN]: [
    { assetId: "appliance_fridge_french", name: "French Door Fridge", category: "Appliance", description: "Large stainless steel refrigerator.", dimensions: { width: 0.91, depth: 0.85, height: 1.78 }, price: 2200, color: "#d4d4d8" },
    { assetId: "appliance_fridge_standard", name: "Standard Fridge", category: "Appliance", description: "Top freezer refrigerator.", dimensions: { width: 0.76, depth: 0.8, height: 1.7 }, price: 900, color: "#f8fafc" },
    { assetId: "appliance_range_gas", name: "Gas Range (30\")", category: "Appliance", description: "Standard width gas stove.", dimensions: { width: 0.76, depth: 0.7, height: 0.91 }, price: 900, color: "#111111" },
    { assetId: "appliance_dishwasher", name: "Dishwasher (24\")", category: "Appliance", description: "Built-in dishwasher.", dimensions: { width: 0.61, depth: 0.6, height: 0.86 }, price: 600, color: "#d4d4d8" },
    { assetId: "appliance_washer_front", name: "Front Load Washer", category: "Appliance", description: "Standard front-load washer.", dimensions: { width: 0.68, depth: 0.8, height: 0.98 }, price: 800, color: "#ffffff" },
    { assetId: "appliance_dryer_front", name: "Front Load Dryer", category: "Appliance", description: "Matching dryer unit.", dimensions: { width: 0.68, depth: 0.8, height: 0.98 }, price: 800, color: "#ffffff" },
    { assetId: "appliance_microwave", name: "Microwave", category: "Appliance", description: "Countertop microwave.", dimensions: { width: 0.53, depth: 0.4, height: 0.3 }, price: 150, color: "#111111" },
    { assetId: "table_island_kitchen", name: "Kitchen Island", category: "Table", description: "Island workspace with overhang.", dimensions: { width: 1.6, depth: 0.9, height: 0.9 }, price: 600, color: "#ffffff" },
    { assetId: "chair_barstool", name: "Bar Stool", category: "Chair", description: "Counter height stool.", dimensions: { width: 0.4, depth: 0.4, height: 0.75 }, price: 90, color: "#78350f" },
    { assetId: "table_dining_4p", name: "Dining Table (4p)", category: "Table", description: "Small rectangular dining table.", dimensions: { width: 1.2, depth: 0.8, height: 0.75 }, price: 400, color: "#854d0e" },
    { assetId: "cabinet_pantry", name: "Pantry Cabinet", category: "Cabinet", description: "Tall food storage cabinet.", dimensions: { width: 0.8, depth: 0.4, height: 2.0 }, price: 300, color: "#f8fafc" }
  ],
  [RoomType.OFFICE]: [
    { assetId: "desk_standing", name: "Standing Desk", category: "Desk", description: "Adjustable height desk.", dimensions: { width: 1.4, depth: 0.7, height: 1.1 }, price: 500, color: "#1e293b" },
    { assetId: "desk_lshape", name: "L-Shape Desk", category: "Desk", description: "Corner workstation desk.", dimensions: { width: 1.6, depth: 1.4, height: 0.75 }, price: 600, color: "#f8fafc" },
    { assetId: "chair_ergo_mesh", name: "Ergo Mesh Chair", category: "Chair", description: "High-end ergonomic chair.", dimensions: { width: 0.7, depth: 0.7, height: 1.1 }, price: 450, color: "#1e293b" },
    { assetId: "monitor_27", name: "27\" Monitor", category: "Electronics", description: "27-inch IPS monitor.", dimensions: { width: 0.61, depth: 0.2, height: 0.45 }, price: 300, color: "#111111" },
    { assetId: "monitor_34_ultrawide", name: "34\" Ultrawide Monitor", category: "Electronics", description: "Curved ultrawide display.", dimensions: { width: 0.81, depth: 0.25, height: 0.45 }, price: 500, color: "#111111" },
    { assetId: "monitor_dual_setup", name: "Dual Monitor Setup", category: "Electronics", description: "Two 24-inch monitors on stand.", dimensions: { width: 1.2, depth: 0.25, height: 0.45 }, price: 600, color: "#111111" },
    { assetId: "pc_gaming_glass", name: "Gaming PC (Glass)", category: "Electronics", description: "High-end PC with glass panel.", dimensions: { width: 0.22, depth: 0.45, height: 0.48 }, price: 1800, color: "#111111" },
    { assetId: "pc_desktop_standard", name: "Standard Desktop PC", category: "Electronics", description: "Standard office tower.", dimensions: { width: 0.2, depth: 0.4, height: 0.4 }, price: 900, color: "#334155" },
    { assetId: "laptop_15", name: "Laptop", category: "Electronics", description: "15-inch laptop open.", dimensions: { width: 0.35, depth: 0.25, height: 0.2 }, price: 1500, color: "#94a3b8" },
    { assetId: "keyboard_mechanical", name: "Mechanical Keyboard", category: "Electronics", description: "RGB mechanical keyboard.", dimensions: { width: 0.45, depth: 0.15, height: 0.03 }, price: 150, color: "#334155" },
    { assetId: "speakers_bookshelf", name: "Bookshelf Speakers", category: "Electronics", description: "Pair of audio speakers.", dimensions: { width: 0.15, depth: 0.18, height: 0.25 }, price: 200, color: "#111111" },
    { assetId: "printer_laser", name: "Laser Printer", category: "Electronics", description: "Compact home office printer.", dimensions: { width: 0.4, depth: 0.4, height: 0.25 }, price: 200, color: "#f1f5f9" },
    { assetId: "lighting_desk_lamp", name: "Desk Lamp", category: "Lighting", description: "Adjustable desk lamp.", dimensions: { width: 0.15, depth: 0.15, height: 0.4 }, price: 60, color: "#e2e8f0" },
    { assetId: "storage_filing_cabinet", name: "Filing Cabinet", category: "Storage", description: "3-drawer under-desk unit.", dimensions: { width: 0.4, depth: 0.5, height: 0.65 }, price: 150, color: "#cbd5e1" },
    { assetId: "storage_bookshelf_wall", name: "Bookshelf Wall", category: "Storage", description: "Wide tall bookshelf.", dimensions: { width: 1.2, depth: 0.3, height: 2.0 }, price: 300, color: "#94a3b8" },
    { assetId: "table_meeting", name: "Meeting Table", category: "Table", description: "Conference table.", dimensions: { width: 2.0, depth: 1.0, height: 0.75 }, price: 500, color: "#ffffff" },
    { assetId: "decor_whiteboard", name: "Whiteboard", category: "Decor", description: "Wall mounted whiteboard.", dimensions: { width: 1.5, depth: 0.02, height: 1.0 }, price: 100, color: "#ffffff" }
  ],
  [RoomType.DINING]: [
    { assetId: "table_dining_6p", name: "Dining Table (6p)", category: "Table", description: "Standard 6-person table.", dimensions: { width: 1.8, depth: 0.9, height: 0.75 }, price: 800, color: "#78350f" },
    { assetId: "table_round_4p", name: "Round Table (4p)", category: "Table", description: "Round family dining table.", dimensions: { width: 1.2, depth: 1.2, height: 0.75 }, price: 600, color: "#854d0e" },
    { assetId: "table_grand_8p", name: "Grand Table (8p)", category: "Table", description: "Large grand dining table.", dimensions: { width: 2.4, depth: 1.0, height: 0.75 }, price: 1200, color: "#3e2723" },
    { assetId: "chair_dining", name: "Dining Chair", category: "Chair", description: "High back dining chair.", dimensions: { width: 0.5, depth: 0.55, height: 0.95 }, price: 120, color: "#475569" },
    { assetId: "storage_buffet", name: "Buffet Sideboard", category: "Storage", description: "Server storage unit.", dimensions: { width: 1.8, depth: 0.45, height: 0.85 }, price: 700, color: "#cbd5e1" },
    { assetId: "storage_china_cabinet", name: "China Cabinet", category: "Storage", description: "Glass front display cabinet.", dimensions: { width: 1.2, depth: 0.45, height: 1.9 }, price: 1100, color: "#78350f" }
  ]
};

// Legacy export for backward compatibility
export const PRESET_ITEMS = ASSET_CATALOG;

