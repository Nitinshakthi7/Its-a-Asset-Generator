import React, { useState } from 'react';
import { Upload, AlertCircle, CheckCircle, ArrowLeft, FileJson } from 'lucide-react';

interface ImportRoomProps {
  onImport: (jsonData: any) => void;
  onBack: () => void;
}

const ImportRoom: React.FC<ImportRoomProps> = ({ onImport, onBack }) => {
  const [error, setError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      setError(null);
      setIsValidating(true);

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const jsonData = JSON.parse(event.target?.result as string);
          
          // Validate required fields
          if (!jsonData.version) {
            throw new Error('Missing version field. This may not be a valid Kosmos export.');
          }
          
          // Check for v1.0.0 format
          if (jsonData.version === '1.0.0') {
            if (!jsonData.roomType || !jsonData.dimensions || !jsonData.objects) {
              throw new Error('Invalid v1.0.0 export: missing required fields (roomType, dimensions, objects).');
            }
          }
          // Check for v1.5.0 format
          else if (jsonData.version === '1.5.0') {
            if (!jsonData.assetDefinitions || !jsonData.spatialContext || !jsonData.instances) {
              throw new Error('Invalid v1.5.0 export: missing required fields (assetDefinitions, spatialContext, instances).');
            }
          } else {
            throw new Error(`Unsupported version: ${jsonData.version}. Expected 1.0.0 or 1.5.0.`);
          }

          setIsValidating(false);
          onImport(jsonData);
        } catch (err) {
          setIsValidating(false);
          setError(err instanceof Error ? err.message : 'Failed to parse JSON file.');
        }
      };
      
      reader.onerror = () => {
        setIsValidating(false);
        setError('Failed to read file. Please try again.');
      };
      
      reader.readAsText(file);
    };
    
    input.click();
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 border border-gray-700 mb-6">
            <Upload className="w-8 h-8 text-gray-300" />
          </div>
          <h1 className="text-4xl font-black mb-4 tracking-tight">
            IMPORT EXISTING ROOM
          </h1>
          <p className="text-lg text-gray-400">
            Load a previously exported Kosmos room file to continue editing.
          </p>
        </div>

        {/* Explanation Section */}
        <div className="bg-gray-900/50 border border-gray-800 p-8 mb-8">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <FileJson className="w-5 h-5 text-gray-400" />
            Import Requirements
          </h2>
          
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="text-white font-semibold mb-2">Supported Format</h3>
              <ul className="text-gray-400 space-y-1 list-disc list-inside">
                <li>JSON files exported from Kosmos (.json)</li>
                <li>Version 1.0.0 or 1.5.0 export formats</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-2">Required Contents</h3>
              <ul className="text-gray-400 space-y-1 list-disc list-inside">
                <li>Version identifier</li>
                <li>Room dimensions and type</li>
                <li>Object instances with valid asset references</li>
                <li>Asset definitions (v1.5.0 format)</li>
              </ul>
            </div>
            
            <div className="pt-4 border-t border-gray-800">
              <p className="text-yellow-500/80 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Importing will replace your current workspace. This action cannot be undone.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-900/20 border border-red-800 p-4 mb-8 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-red-400 font-semibold mb-1">Import Failed</h3>
              <p className="text-red-300/80 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Import Button */}
        <button
          onClick={handleFileSelect}
          disabled={isValidating}
          className="w-full py-5 bg-white text-black font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isValidating ? (
            <>
              <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
              Validating...
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              Select Kosmos File
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ImportRoom;
