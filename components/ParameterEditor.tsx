import React, { useState } from 'react';
import { ParametricAssetDefinition, ParameterDefinition, ParametricObjectInstance } from '../types';
import { resolveParameters, validateParameterValue } from '../utils/parameterResolver';
import { Sliders, RotateCcw } from 'lucide-react';

interface ParameterEditorProps {
  assetDefinition: ParametricAssetDefinition;
  instance: ParametricObjectInstance;
  onUpdateInstance: (instanceId: string, updates: Partial<ParametricObjectInstance>) => void;
}

const ParameterEditor: React.FC<ParameterEditorProps> = ({
  assetDefinition,
  instance,
  onUpdateInstance
}) => {
  const [expanded, setExpanded] = useState(true);
  
  const resolvedParams = resolveParameters(assetDefinition, instance.parameterOverrides);
  
  const handleParameterChange = (parameterId: string, value: any) => {
    const param = assetDefinition.parameterSchema.parameters.find(p => p.parameterId === parameterId);
    if (!param) return;
    
    // Validate: validateParameterValue returns null if valid, error string if invalid
    const validationError = validateParameterValue(param, value);
    if (validationError) {
      alert(`Invalid value: ${validationError}`);
      return;
    }
    
    // Update overrides directly (setParameterOverride has different signature)
    const newOverrides = {
      ...instance.parameterOverrides,
      [parameterId]: value
    };
    
    onUpdateInstance(instance.instanceId, {
      parameterOverrides: newOverrides
    });
  };
  
  const handleReset = (parameterId: string) => {
    const newOverrides = { ...instance.parameterOverrides };
    delete newOverrides[parameterId];
    
    onUpdateInstance(instance.instanceId, {
      parameterOverrides: newOverrides
    });
  };
  
  const renderParameterInput = (param: ParameterDefinition) => {
    const currentValue = resolvedParams[param.parameterId];
    const isOverridden = param.parameterId in instance.parameterOverrides;
    
    switch (param.type) {
      case 'number':
        const min = param.constraints?.min ?? 0;
        const max = param.constraints?.max ?? 100;
        const step = param.constraints?.step ?? 0.01;
        
        return (
          <div key={param.parameterId} className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-slate-700">
                {param.label}
                {isOverridden && <span className="ml-1 text-xs text-blue-600">*</span>}
              </label>
              {isOverridden && (
                <button
                  onClick={() => handleReset(param.parameterId)}
                  className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1"
                  title="Reset to default"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={currentValue as number}
                onChange={(e) => handleParameterChange(param.parameterId, parseFloat(e.target.value))}
                className="flex-1"
              />
              <input
                type="number"
                min={min}
                max={max}
                step={step}
                value={currentValue as number}
                onChange={(e) => handleParameterChange(param.parameterId, parseFloat(e.target.value))}
                className="w-20 px-2 py-1 text-sm border border-slate-300 rounded"
              />
              {param.constraints?.unit && (
                <span className="text-xs text-slate-500">{param.constraints.unit}</span>
              )}
            </div>
            
            {param.engineHint && (
              <p className="text-xs text-slate-500 mt-1">{param.engineHint}</p>
            )}
          </div>
        );
        
      case 'string':
        return (
          <div key={param.parameterId} className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-slate-700">
                {param.label}
                {isOverridden && <span className="ml-1 text-xs text-blue-600">*</span>}
              </label>
              {isOverridden && (
                <button
                  onClick={() => handleReset(param.parameterId)}
                  className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
            <input
              type="text"
              value={currentValue as string}
              onChange={(e) => handleParameterChange(param.parameterId, e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            />
          </div>
        );
        
      case 'enum':
        return (
          <div key={param.parameterId} className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-slate-700">
                {param.label}
                {isOverridden && <span className="ml-1 text-xs text-blue-600">*</span>}
              </label>
              {isOverridden && (
                <button
                  onClick={() => handleReset(param.parameterId)}
                  className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
            <select
              value={currentValue as string}
              onChange={(e) => handleParameterChange(param.parameterId, e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded"
            >
              {param.constraints?.options?.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        );
        
      case 'boolean':
        return (
          <div key={param.parameterId} className="mb-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={currentValue as boolean}
                  onChange={(e) => handleParameterChange(param.parameterId, e.target.checked)}
                  className="rounded"
                />
                {param.label}
                {isOverridden && <span className="text-xs text-blue-600">*</span>}
              </label>
              {isOverridden && (
                <button
                  onClick={() => handleReset(param.parameterId)}
                  className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className="bg-white border-l border-slate-200 w-80 flex flex-col">
      <div 
        className="p-4 border-b border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2">
          <Sliders size={18} className="text-slate-600" />
          <h3 className="font-semibold text-slate-800">Parameters</h3>
        </div>
        <span className="text-slate-400">{expanded ? '−' : '+'}</span>
      </div>
      
      {expanded && (
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Asset</h4>
            <p className="text-sm font-medium text-slate-800">{assetDefinition.name}</p>
            <p className="text-xs text-slate-500">{assetDefinition.assetClass}</p>
          </div>
          
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase mb-3">Properties</h4>
            {assetDefinition.parameterSchema.parameters.map(param => renderParameterInput(param))}
          </div>
          
          <div className="text-xs text-slate-400 mt-4 pt-4 border-t border-slate-200">
            <p>* Modified from default</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParameterEditor;
