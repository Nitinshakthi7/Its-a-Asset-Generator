import React, { useState } from 'react';
import { FurnitureItem } from '../types';
import { Sliders, Info } from 'lucide-react';

interface ItemPropertiesPanelProps {
  item: FurnitureItem;
  onUpdateItem: (id: string, updates: Partial<FurnitureItem>) => void;
}

/**
 * Simplified properties panel for current FurnitureItem architecture
 * Shows item dimensions and basic properties
 * Future: Will be replaced with full ParameterEditor when parametric instances are integrated
 */
const ItemPropertiesPanel: React.FC<ItemPropertiesPanelProps> = ({
  item,
  onUpdateItem
}) => {
  const [expanded, setExpanded] = useState(true);
  
  return (
    <div className="bg-white border-l border-slate-200 w-80 flex flex-col">
      <div 
        className="p-4 border-b border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2">
          <Sliders size={18} className="text-slate-600" />
          <h3 className="font-semibold text-slate-800">Properties</h3>
        </div>
        <span className="text-slate-400">{expanded ? '−' : '+'}</span>
      </div>
      
      {expanded && (
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Item</h4>
            <p className="text-sm font-medium text-slate-800">{item.name}</p>
            <p className="text-xs text-slate-500">{item.category}</p>
          </div>
          
          {item.description && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Description</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          )}
          
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">Dimensions</h4>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Width</span>
                <span className="font-medium text-slate-800">{item.width.toFixed(2)}m</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Depth</span>
                <span className="font-medium text-slate-800">{item.depth.toFixed(2)}m</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Height</span>
                <span className="font-medium text-slate-800">{item.height.toFixed(2)}m</span>
              </div>
            </div>
          </div>
          
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">Position</h4>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">X</span>
                <span className="font-medium text-slate-800">{item.x.toFixed(2)}m</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Y</span>
                <span className="font-medium text-slate-800">{item.y.toFixed(2)}m</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600">Rotation</span>
                <span className="font-medium text-slate-800">{item.rotation.toFixed(1)}°</span>
              </div>
              {item.elevation !== undefined && (
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Elevation</span>
                  <span className="font-medium text-slate-800">{item.elevation.toFixed(2)}m</span>
                </div>
              )}
            </div>
          </div>
          
          {item.price > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Price</h4>
              <p className="text-lg font-bold text-green-600">${item.price}</p>
            </div>
          )}
          
          <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-start gap-2">
              <Info size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-blue-800 leading-relaxed">
                <strong>Phase-1.5 Note:</strong> Full parametric editing (adjustable width, height, materials, etc.) will be available once parametric instances are integrated into the canvas.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemPropertiesPanel;
