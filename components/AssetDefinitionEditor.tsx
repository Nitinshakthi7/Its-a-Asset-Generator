import React, { useState } from 'react';
import { ParametricAssetDefinition, AssetClass, ParameterDefinition } from '../types';
import { addUserAsset } from '../utils/catalogManager';
import { X, Plus, Trash2, Save } from 'lucide-react';

interface AssetDefinitionEditorProps {
  onClose: () => void;
  onSave: (asset: ParametricAssetDefinition) => void;
}

const AssetDefinitionEditor: React.FC<AssetDefinitionEditorProps> = ({ onClose, onSave }) => {
  const [assetName, setAssetName] = useState('');
  const [assetClass, setAssetClass] = useState<AssetClass>(AssetClass.FURNITURE);
  const [description, setDescription] = useState('');
  const [parameters, setParameters] = useState<ParameterDefinition[]>([
    {
      parameterId: 'width',
      label: 'Width',
      type: 'number',
      defaultValue: 1.0,
      constraints: { min: 0.1, max: 10, step: 0.1, unit: 'meters' },
      engineHint: 'Controls asset width (X-axis)'
    },
    {
      parameterId: 'depth',
      label: 'Depth',
      type: 'number',
      defaultValue: 1.0,
      constraints: { min: 0.1, max: 10, step: 0.1, unit: 'meters' },
      engineHint: 'Controls asset depth (Y-axis)'
    },
    {
      parameterId: 'height',
      label: 'Height',
      type: 'number',
      defaultValue: 1.0,
      constraints: { min: 0.1, max: 10, step: 0.1, unit: 'meters' },
      engineHint: 'Controls asset height (Z-axis)'
    }
  ]);

  const addParameter = () => {
    const newParam: ParameterDefinition = {
      parameterId: `param_${Date.now()}`,
      label: 'New Parameter',
      type: 'string',
      defaultValue: '',
      engineHint: ''
    };
    setParameters([...parameters, newParam]);
  };

  const removeParameter = (index: number) => {
    setParameters(parameters.filter((_, i) => i !== index));
  };

  const updateParameter = (index: number, updates: Partial<ParameterDefinition>) => {
    setParameters(parameters.map((param, i) => i === index ? { ...param, ...updates } : param));
  };


  const handleSave = () => {
    if (!assetName.trim()) {
      alert('Please enter an asset name');
      return;
    }

    // Generate a proper unique ID using crypto.randomUUID()
    // Asset ID is INDEPENDENT of the asset name - names can be duplicated
    const assetId = `user:${crypto.randomUUID()}`;
    
    const newAsset: ParametricAssetDefinition = {
      assetId,
      name: assetName,
      assetClass,
      description,
      parameterSchema: {
        parameters
      },
      metadata: {
        version: '1.0',
        author: 'User',
        tags: [assetClass]
      }
    };

    try {
      addUserAsset(newAsset);
      onSave(newAsset);
      alert(`Asset "${assetName}" created successfully!`);
      onClose();
    } catch (error) {
      alert(`Failed to save asset: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800">Create Asset Definition</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-700">Basic Information</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Asset Name *</label>
              <input
                type="text"
                value={assetName}
                onChange={(e) => setAssetName(e.target.value)}
                placeholder="e.g., Custom Table"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Asset Class *</label>
              <select
                value={assetClass}
                onChange={(e) => setAssetClass(e.target.value as AssetClass)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {Object.values(AssetClass).map(cls => (
                  <option key={cls} value={cls}>{cls.charAt(0).toUpperCase() + cls.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe this asset..."
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Parameters */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-700">Parameters</h3>
              <button
                onClick={addParameter}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
              >
                <Plus size={16} />
                Add Parameter
              </button>
            </div>

            <div className="space-y-3">
              {parameters.map((param, index) => (
                <div key={index} className="p-4 border border-slate-200 rounded-lg space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Parameter ID</label>
                        <input
                          type="text"
                          value={param.parameterId}
                          onChange={(e) => updateParameter(index, { parameterId: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Label</label>
                        <input
                          type="text"
                          value={param.label}
                          onChange={(e) => updateParameter(index, { label: e.target.value })}
                          className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => removeParameter(index)}
                      className="p-1.5 hover:bg-red-50 text-red-500 rounded transition-colors"
                      title="Remove parameter"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
                      <select
                        value={param.type}
                        onChange={(e) => updateParameter(index, { type: e.target.value as any })}
                        className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                      >
                        <option value="number">Number</option>
                        <option value="string">String</option>
                        <option value="boolean">Boolean</option>
                        <option value="enum">Enum</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Default Value</label>
                      <input
                        type={param.type === 'number' ? 'number' : 'text'}
                        value={param.defaultValue as any}
                        onChange={(e) => updateParameter(index, { 
                          defaultValue: param.type === 'number' ? parseFloat(e.target.value) : e.target.value 
                        })}
                        className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                      />
                    </div>
                  </div>

                  {param.type === 'number' && (
                    <div className="grid grid-cols-4 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Min</label>
                        <input
                          type="number"
                          value={param.constraints?.min ?? ''}
                          onChange={(e) => updateParameter(index, { 
                            constraints: { ...param.constraints, min: parseFloat(e.target.value) } 
                          })}
                          className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Max</label>
                        <input
                          type="number"
                          value={param.constraints?.max ?? ''}
                          onChange={(e) => updateParameter(index, { 
                            constraints: { ...param.constraints, max: parseFloat(e.target.value) } 
                          })}
                          className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Step</label>
                        <input
                          type="number"
                          value={param.constraints?.step ?? ''}
                          onChange={(e) => updateParameter(index, { 
                            constraints: { ...param.constraints, step: parseFloat(e.target.value) } 
                          })}
                          className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Unit</label>
                        <input
                          type="text"
                          value={param.constraints?.unit ?? ''}
                          onChange={(e) => updateParameter(index, { 
                            constraints: { ...param.constraints, unit: e.target.value } 
                          })}
                          className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Engine Hint</label>
                    <input
                      type="text"
                      value={param.engineHint ?? ''}
                      onChange={(e) => updateParameter(index, { engineHint: e.target.value })}
                      placeholder="Hint for game engine..."
                      className="w-full px-2 py-1 text-sm border border-slate-300 rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save size={18} />
            Save Asset
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetDefinitionEditor;
