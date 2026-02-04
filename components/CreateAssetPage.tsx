import React, { useState } from 'react';
import { ArrowLeft, Box, Info, Cpu, Layers } from 'lucide-react';
import AssetDefinitionEditor from './AssetDefinitionEditor';
import { ParametricAssetDefinition } from '../types';

interface CreateAssetPageProps {
  onBack: () => void;
  onSave: (asset: ParametricAssetDefinition) => void;
}

const CreateAssetPage: React.FC<CreateAssetPageProps> = ({ onBack, onSave }) => {
  const [isDirty, setIsDirty] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const handleBack = () => {
    if (isDirty) {
      if (window.confirm('You have unsaved changes. Are you sure you want to leave? Your work will be lost.')) {
        onBack();
      }
    } else {
      onBack();
    }
  };

  const handleSave = (asset: ParametricAssetDefinition) => {
    onSave(asset);
    setIsDirty(false);
    setShowEditor(false);
  };

  const handleEditorClose = () => {
    if (isDirty) {
      if (window.confirm('You have unsaved changes. Are you sure you want to close? Your work will be lost.')) {
        setShowEditor(false);
        setIsDirty(false);
      }
    } else {
      setShowEditor(false);
    }
  };

  // If editor is open, show it full screen
  if (showEditor) {
    return (
      <div className="min-h-screen bg-black">
        <AssetDefinitionEditor
          onClose={handleEditorClose}
          onSave={handleSave}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl w-full">
        {/* Back button */}
        <button
          onClick={handleBack}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 border border-gray-700 mb-6">
            <Box className="w-8 h-8 text-gray-300" />
          </div>
          <h1 className="text-4xl font-black mb-4 tracking-tight">
            CREATE ASSET DEFINITION
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Define reusable assets with parameters, constraints, and engine hints.
          </p>
        </div>

        {/* Explanation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-gray-900/50 border border-gray-800 p-6">
            <Info className="w-6 h-6 text-gray-400 mb-3" />
            <h3 className="text-white font-bold mb-2">What is an Asset Definition?</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A semantic blueprint that describes an asset's purpose, parameters, and behavior — not its mesh or texture.
            </p>
          </div>
          
          <div className="bg-gray-900/50 border border-gray-800 p-6">
            <Cpu className="w-6 h-6 text-gray-400 mb-3" />
            <h3 className="text-white font-bold mb-2">Engine Realization</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Unreal Engine (or other engines) will interpret your definition and generate the actual 3D asset at runtime.
            </p>
          </div>
          
          <div className="bg-gray-900/50 border border-gray-800 p-6">
            <Layers className="w-6 h-6 text-gray-400 mb-3" />
            <h3 className="text-white font-bold mb-2">Reusability</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Asset definitions can be instantiated multiple times across rooms with different parameter configurations.
            </p>
          </div>
        </div>

        {/* What you'll define */}
        <div className="bg-gray-900/50 border border-gray-800 p-8 mb-8">
          <h2 className="text-lg font-bold mb-4">What You'll Define</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Asset ID:</span> Unique identifier
              </p>
              <p className="text-gray-400">
                <span className="text-white font-semibold">Asset Class:</span> weapon, prop, furniture, vehicle, etc.
              </p>
              <p className="text-gray-400">
                <span className="text-white font-semibold">Parameters:</span> Configurable properties
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Constraints:</span> Min/max values, options
              </p>
              <p className="text-gray-400">
                <span className="text-white font-semibold">Engine Hints:</span> Rendering suggestions
              </p>
              <p className="text-gray-400">
                <span className="text-white font-semibold">Description:</span> Semantic purpose
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => setShowEditor(true)}
          className="w-full py-5 bg-white text-black font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-3"
        >
          <Box className="w-5 h-5" />
          Start Creating Asset
        </button>

        {/* Note */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Saved assets will be available in the Room Editor's asset catalog.
        </p>
      </div>
    </div>
  );
};

export default CreateAssetPage;
