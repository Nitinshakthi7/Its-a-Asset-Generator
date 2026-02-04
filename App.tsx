import React, { useState, useRef, useEffect } from 'react';
import { 
  AppState, 
  RoomType, 
  Dimensions, 
  FurnitureItem, 
  AssetDefinition, 
  LevelExport,
  // Phase-1.5 types
  KosmosExport,
  ParametricAssetDefinition,
  ParametricObjectInstance,
  SpatialContextType
} from './types';
import { generateWalls, clampPrecision, DEFAULT_ROOM_HEIGHT } from './utils/wallGenerator';
import { ASSET_CATALOG } from './constants';
// Phase-1.5 utilities
import { getMergedCatalog, findAssetById, addUserAsset } from './utils/catalogManager';
import { migrateToV15, detectExportVersion, convertAssetDefinitionToParametric } from './utils/migrationHelpers';
import { resolveParameters } from './utils/parameterResolver';
import RoomSetup from './components/RoomSetup';
import DesignCanvas from './components/DesignCanvas';
import Sidebar from './components/Sidebar';
import LandingPage from './components/LandingPage';
import HomeHub from './components/HomeHub';
import ImportRoom from './components/ImportRoom';
import CreateAssetPage from './components/CreateAssetPage';
import { Settings, LogOut, Download, Home } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    stage: 'landing',
    roomType: RoomType.LIVING_ROOM,
    dimensions: { width: 4, length: 5, height: DEFAULT_ROOM_HEIGHT },
    items: [],
    backgroundImage: null
  });
  
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  
  // Track dirty state for unsaved changes warning
  const initialItemsRef = useRef<FurnitureItem[]>([]);
  const [isDirty, setIsDirty] = useState(false);
  
  // Update dirty state when items change
  useEffect(() => {
    if (appState.stage === 'design') {
      const hasChanges = JSON.stringify(appState.items) !== JSON.stringify(initialItemsRef.current);
      setIsDirty(hasChanges);
    }
  }, [appState.items, appState.stage]);

  // Navigation: Landing -> Home Hub
  const handleLaunchEditor = () => {
    setAppState((prev) => ({
      ...prev,
      stage: 'home'
    }));
  };
  
  // Navigation: Home Hub -> Design Room (setup)
  const handleDesignRoom = () => {
    setAppState((prev) => ({
      ...prev,
      stage: 'setup'
    }));
  };
  
  // Navigation: Home Hub -> Import Room
  const handleImportRoom = () => {
    setAppState((prev) => ({
      ...prev,
      stage: 'import'
    }));
  };
  
  // Navigation: Home Hub -> Create Asset
  const handleCreateAsset = () => {
    setAppState((prev) => ({
      ...prev,
      stage: 'createAsset'
    }));
  };
  
  // Navigation: Back to Home Hub (with dirty check)
  const handleBackToHome = () => {
    if (isDirty) {
      if (!window.confirm('You have unsaved changes. Are you sure you want to leave? Your work will be lost.')) {
        return;
      }
    }
    setAppState({
      stage: 'home',
      roomType: RoomType.LIVING_ROOM,
      dimensions: { width: 4, length: 5, height: DEFAULT_ROOM_HEIGHT },
      items: [],
      backgroundImage: null
    });
    setIsDirty(false);
    initialItemsRef.current = [];
  };

  const handleSetupComplete = (type: RoomType, dims: Dimensions, backgroundImage: string | null) => {
    setAppState((prev) => ({
      ...prev,
      stage: 'design',
      roomType: type,
      dimensions: dims,
      backgroundImage: backgroundImage,
      items: [], // Reset items on new room
    }));
    initialItemsRef.current = [];
    setIsDirty(false);
  };

  // Convert AssetDefinition to FurnitureItem when adding
  const handleAddItem = (asset: AssetDefinition | Partial<FurnitureItem>) => {
    // Check if it's an AssetDefinition (has assetId and dimensions structure)
    const isAssetDef = 'assetId' in asset && 'dimensions' in asset;
    
    const newItem: FurnitureItem = isAssetDef ? {
      // Convert from AssetDefinition
      id: crypto.randomUUID(),
      assetId: asset.assetId,           // ✅ PRESERVE assetId
      name: asset.name!,
      category: asset.category!,
      description: asset.description!,
      price: asset.price || 0,
      width: asset.dimensions!.width,
      depth: asset.dimensions!.depth,
      height: asset.dimensions!.height,
      x: appState.dimensions.width / 2 - asset.dimensions!.width / 2 + (Math.random() * 0.2),
      y: appState.dimensions.length / 2 - asset.dimensions!.depth / 2 + (Math.random() * 0.2),
      rotation: 0,
      color: asset.color || '#94a3b8',
      link: asset.link
    } : {
      // Legacy path for Partial<FurnitureItem>
      ...asset,
      id: crypto.randomUUID(),
      rotation: 0,
      x: appState.dimensions.width / 2 - (asset.width || 0) / 2 + (Math.random() * 0.2), 
      y: appState.dimensions.length / 2 - (asset.depth || 0) / 2 + (Math.random() * 0.2),
    } as FurnitureItem;

    setAppState((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
    setSelectedItemId(newItem.id);
  };

  const handleUpdateItem = (id: string, updates: Partial<FurnitureItem>) => {
    setAppState((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  };

  const handleRemoveItem = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const resetApp = () => {
    handleBackToHome();
  };
  
  // Handle asset save from Create Asset page
  // NOTE: Asset is already saved to catalog in AssetDefinitionEditor.handleSave()
  // This handler is just for any additional app-level logic after save
  const handleAssetSave = (asset: ParametricAssetDefinition) => {
    // Asset already saved by AssetDefinitionEditor - just navigate back
    console.log(`Asset "${asset.name}" (${asset.assetId}) saved to catalog.`);
  };

  // ============================================================================
  // PHASE 1: EXPORT FUNCTIONALITY
  // ============================================================================
  
  const exportLevel = (): LevelExport => {
    // Generate procedural walls from room dimensions
    const walls = generateWalls(
      appState.dimensions.width,
      appState.dimensions.length,
      appState.dimensions.height
    ).map(wall => ({
      ...wall,
      // Clamp to 3 decimal places for precision
      start: {
        x: clampPrecision(wall.start.x),
        y: clampPrecision(wall.start.y)
      },
      end: {
        x: clampPrecision(wall.end.x),
        y: clampPrecision(wall.end.y)
      },
      height: clampPrecision(wall.height),
      thickness: clampPrecision(wall.thickness)
    }));

    // Convert FurnitureItem instances to ObjectInstance format
    const objects = appState.items.map(item => ({
      instanceId: item.id,
      // Use stored assetId if available, otherwise generate from name (fallback)
      assetId: item.assetId || `${item.category.toLowerCase()}_${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      transform: {
        position: {
          x: clampPrecision(item.x),
          y: clampPrecision(item.y),
          z: clampPrecision(item.elevation || 0)
        },
        rotation: clampPrecision(item.rotation, 1),
        scale: { x: 1, y: 1, z: 1 }
      }
    }));

    return {
      version: "1.0.0",
      roomType: appState.roomType,
      dimensions: {
        width: clampPrecision(appState.dimensions.width),
        length: clampPrecision(appState.dimensions.length),
        height: clampPrecision(appState.dimensions.height)
      },
      walls: walls,
      objects: objects,
      metadata: {
        exportedAt: new Date().toISOString(),
        appVersion: "1.0.0"
      }
    };
  };

  const downloadExport = () => {
    const data = exportLevel();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kosmos_${appState.roomType.replace(/\s+/g, '_')}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ============================================================================
  // PHASE 1.5: EXPORT FUNCTIONALITY (v1.5.0 FORMAT)
  // ============================================================================

  const exportLevelV15 = (): KosmosExport => {
    // Collect all referenced asset definitions
    const referencedAssetIds = new Set<string>();
    const assetDefinitions: ParametricAssetDefinition[] = [];
    
    // Get merged catalog (system + user)
    const catalog = getMergedCatalog();
    const catalogMap = new Map(catalog.map(def => [def.assetId, def]));
    
    // Build asset definitions from current items
    appState.items.forEach(item => {
      const assetId = item.assetId || `system:${item.name.toLowerCase().replace(/\s+/g, '_')}`;
      
      if (!referencedAssetIds.has(assetId)) {
        referencedAssetIds.add(assetId);
        
        // Try to find in parametric catalog
        let assetDef = catalogMap.get(assetId);
        
        // If not found, try without namespace
        if (!assetDef && !assetId.includes(':')) {
          assetDef = catalogMap.get(`system:${assetId}`);
        }
        
        // If still not found, convert from legacy format
        if (!assetDef) {
          // Find in old catalog
          const legacyAsset = Object.values(ASSET_CATALOG)
            .flat()
            .find(a => a.assetId === assetId || a.assetId === assetId.replace('system:', ''));
          
          if (legacyAsset) {
            assetDef = convertAssetDefinitionToParametric(legacyAsset, 'system');
          }
        }
        
        if (assetDef) {
          assetDefinitions.push(assetDef);
        }
      }
    });
    
    // Build spatial context from room
    const spatialContext = {
      contextType: SpatialContextType.ROOM,
      bounds: {
        width: clampPrecision(appState.dimensions.width),
        length: clampPrecision(appState.dimensions.length),
        height: clampPrecision(appState.dimensions.height)
      },
      metadata: {
        roomType: appState.roomType
      }
    };
    
    // Convert items to parametric instances
    const instances: ParametricObjectInstance[] = appState.items.map(item => {
      const assetId = item.assetId || `system:${item.name.toLowerCase().replace(/\s+/g, '_')}`;
      
      return {
        instanceId: item.id,
        assetId: assetId.includes(':') ? assetId : `system:${assetId}`,
        transform: {
          position: {
            x: clampPrecision(item.x),
            y: clampPrecision(item.y),
            z: clampPrecision(item.elevation || 0)
          },
          rotation: {
            x: 0,
            y: clampPrecision(item.rotation, 1),
            z: 0
          }
        },
        parameterOverrides: {} // No overrides yet (will be added in Phase 3 UI)
      };
    });
    
    return {
      version: '1.5.0',
      assetDefinitions,
      spatialContext,
      instances,
      metadata: {
        exportedAt: new Date().toISOString(),
        exportedBy: 'KOSMOS v1.5.0',
        projectName: `${appState.roomType} - ${new Date().toLocaleDateString()}`
      }
    };
  };

  const downloadExportV15 = () => {
    const data = exportLevelV15();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kosmos_v15_${appState.roomType.replace(/\s+/g, '_')}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ============================================================================
  // PHASE 1: IMPORT FUNCTIONALITY (FIXED)
  // ============================================================================
  
  const importLevel = (jsonData: LevelExport) => {
    try {
      // Validate required fields
      if (!jsonData.version || !jsonData.roomType || !jsonData.dimensions || !jsonData.objects) {
        throw new Error('Invalid export file format: missing required fields');
      }

      // Build flat catalog lookup by assetId
      const catalogLookup = new Map<string, AssetDefinition>();
      Object.values(ASSET_CATALOG).forEach(assetList => {
        assetList.forEach(asset => {
          catalogLookup.set(asset.assetId, asset);
        });
      });

      // Convert ObjectInstance back to FurnitureItem using EXACT assetId match
      const importedItems: FurnitureItem[] = jsonData.objects.map(obj => {
        // Look up asset definition by assetId (AUTHORITATIVE)
        const assetDef = catalogLookup.get(obj.assetId);
        
        if (!assetDef) {
          throw new Error(
            `Asset not found in catalog: "${obj.assetId}"\n\n` +
            `This export contains an asset that doesn't exist in the current catalog.\n` +
            `Cannot import this level.`
          );
        }

        // Use AssetDefinition as SINGLE source of truth for dimensions
        return {
          id: obj.instanceId,
          assetId: obj.assetId,           // ✅ PRESERVE assetId for round-trip
          name: assetDef.name,
          category: assetDef.category,
          description: assetDef.description,
          price: assetDef.price || 0,
          width: assetDef.dimensions.width,
          depth: assetDef.dimensions.depth,
          height: assetDef.dimensions.height,
          x: obj.transform.position.x,
          y: obj.transform.position.y,
          elevation: obj.transform.position.z || 0,
          rotation: obj.transform.rotation,
          color: assetDef.color || '#94a3b8'
        };
      });

      // Update app state with imported data
      setAppState({
        stage: 'design',
        roomType: jsonData.roomType as RoomType,
        dimensions: jsonData.dimensions,
        items: importedItems,
        backgroundImage: null
      });

      alert(`Successfully imported level: ${jsonData.roomType}\n${importedItems.length} objects loaded`);
    } catch (error) {
      alert(`Import failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      console.error('Import error:', error);
    }
  };
  const importLevelV15 = (jsonData: any) => {
  try {
    const version = detectExportVersion(jsonData);
    let kosmosData: KosmosExport;
    
    if (version === '1.5.0') {
      kosmosData = jsonData as KosmosExport;
    } else if (version === '1.0.0') {
      console.log('Auto-migrating v1.0.0 to v1.5.0...');
      const legacyCatalog = Object.values(ASSET_CATALOG).flat();
      kosmosData = migrateToV15(jsonData, legacyCatalog);
    } else {
      throw new Error('Unknown export format');
    }
    
    if (!kosmosData.assetDefinitions || kosmosData.assetDefinitions.length === 0) {
      throw new Error('No asset definitions found');
    }
    
    const assetLookup = new Map(kosmosData.assetDefinitions.map(def => [def.assetId, def]));
    
    const importedItems: FurnitureItem[] = kosmosData.instances.map(instance => {
      const assetDef = assetLookup.get(instance.assetId);
      if (!assetDef) throw new Error(`Asset not found: ${instance.assetId}`);
      
      const resolvedParams = resolveParameters(assetDef, instance.parameterOverrides);
      const width = (resolvedParams.width as number) || assetDef.engineHints?.boundingBox?.width || 1;
      const depth = (resolvedParams.depth as number) || assetDef.engineHints?.boundingBox?.depth || 1;
      const height = (resolvedParams.height as number) || assetDef.engineHints?.boundingBox?.height || 1;
      
      return {
        id: instance.instanceId,
        assetId: instance.assetId,
        name: assetDef.name,
        category: assetDef.assetClass.charAt(0).toUpperCase() + assetDef.assetClass.slice(1),
        description: assetDef.description,
        price: 0,
        width, depth, height,
        x: instance.transform.position.x,
        y: instance.transform.position.y,
        elevation: instance.transform.position.z,
        rotation: instance.transform.rotation.y,
        color: '#94a3b8',
        link: undefined
      };
    });
    
    const dimensions: Dimensions = {
      width: kosmosData.spatialContext.bounds?.width || 4,
      length: kosmosData.spatialContext.bounds?.length || 5,
      height: kosmosData.spatialContext.bounds?.height || 2.7
    };
    
    const roomType = (kosmosData.spatialContext.metadata?.roomType as RoomType) || RoomType.EMPTY;
    
    setAppState(prev => ({
      ...prev,
      stage: 'design',
      roomType,
      dimensions,
      items: importedItems,
      backgroundImage: null
    }));
    
    const versionMsg = version === '1.0.0' ? ' (migrated from v1.0.0)' : '';
    alert(`Imported ${importedItems.length} items${versionMsg}`);
  } catch (error) {
    console.error('Import failed:', error);
    alert(`Import failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};
  const totalCost = appState.items.reduce((sum, item) => sum + item.price, 0);

  if (appState.stage === 'landing') {
    return <LandingPage onGetStarted={handleLaunchEditor} />;
  }

  if (appState.stage === 'home') {
    return (
      <HomeHub
        onDesignRoom={handleDesignRoom}
        onImportRoom={handleImportRoom}
        onCreateAsset={handleCreateAsset}
      />
    );
  }

  if (appState.stage === 'setup') {
    return <RoomSetup onComplete={handleSetupComplete} onBack={handleBackToHome} />;
  }
  
  if (appState.stage === 'import') {
    return (
      <ImportRoom
        onImport={importLevelV15}
        onBack={handleBackToHome}
      />
    );
  }
  
  if (appState.stage === 'createAsset') {
    return (
      <CreateAssetPage
        onBack={handleBackToHome}
        onSave={handleAssetSave}
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-30 shadow-sm">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">K</div>
            <span className="font-bold text-xl tracking-tight text-slate-800">KOSMOS</span>
        </div>
        
        <div className="flex items-center gap-4">
           {/* Home button */}
           <button 
              onClick={handleBackToHome}
              className="p-2 text-slate-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-slate-50" 
              title="Back to Home"
            >
               <Home size={20} />
            </button>
           
           <div className="hidden md:flex flex-col items-end mr-4">
              <span className="text-xs text-slate-400 font-semibold uppercase">Current Project</span>
              <span className="text-sm font-medium">{appState.roomType}</span>
           </div>
           
           <button 
             onClick={downloadExportV15}
             className="p-2 text-slate-400 hover:text-green-600 transition-colors rounded-lg hover:bg-slate-50" 
             title="Export Level Data (v1.5.0)"
           >
              <Download size={20} />
           </button>
           
           <button 
             onClick={resetApp}
             className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-slate-50" 
             title="Start Over"
           >
              <LogOut size={20} />
           </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        <DesignCanvas
          dimensions={appState.dimensions}
          items={appState.items}
          backgroundImage={appState.backgroundImage}
          onUpdateItem={handleUpdateItem}
          onRemoveItem={handleRemoveItem}
          onSelectItem={setSelectedItemId}
          selectedItemId={selectedItemId}
        />
        
        <Sidebar
          roomType={appState.roomType}
          items={appState.items}
          onAddItem={handleAddItem}
          totalCost={totalCost}
          dimensions={appState.dimensions}
        />
      </div>
    </div>
  );
};

export default App;