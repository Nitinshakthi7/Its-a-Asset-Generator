import React, { useState } from 'react';
import { RoomType, Dimensions } from '../types';
import { ROOM_PRESETS, DEFAULT_ROOM_DIMS } from '../constants';
import { Ruler, ArrowRight, ArrowLeft, Maximize2 } from 'lucide-react';

interface RoomSetupProps {
  onComplete: (type: RoomType, dims: Dimensions, backgroundImage: string | null) => void;
  onBack?: () => void;
}

const RoomSetup: React.FC<RoomSetupProps> = ({ onComplete, onBack }) => {
  const [selectedType, setSelectedType] = useState<RoomType>(RoomType.LIVING_ROOM);
  const [dims, setDims] = useState<Dimensions>(DEFAULT_ROOM_DIMS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(selectedType, dims, null);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full">
        {/* Back button */}
        {onBack && (
          <button
            onClick={onBack}
            className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white mb-6">
            <Maximize2 className="text-black w-10 h-10" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">
            DEFINE YOUR SPACE
          </h1>
          <p className="text-xl text-gray-400">
            Set up room dimensions and semantic type to begin authoring
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Room Type Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest">
              Room Type
            </label>
            <div className="grid grid-cols-2 gap-4">
              {ROOM_PRESETS.map((preset) => (
                <button
                  key={preset.type}
                  type="button"
                  onClick={() => setSelectedType(preset.type)}
                  className={`group relative px-6 py-5 border-2 transition-all duration-300 ${
                    selectedType === preset.type
                      ? 'border-white bg-white/10'
                      : 'border-gray-800 hover:border-gray-600 hover:bg-white/5'
                  }`}
                >
                  <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white to-transparent transition-opacity ${
                    selectedType === preset.type ? 'opacity-100' : 'opacity-0'
                  }`}></div>
                  <span className="text-base font-bold tracking-tight">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions */}
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest">
              Dimensions (Meters)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Ruler className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="number"
                  required
                  min="2"
                  max="20"
                  step="0.1"
                  value={dims.width}
                  onChange={(e) => setDims({ ...dims, width: parseFloat(e.target.value) })}
                  className="pl-12 pr-4 block w-full bg-gray-900 border-2 border-gray-800 focus:border-white py-4 text-white placeholder-gray-600 transition-colors"
                  placeholder="Width"
                />
                <span className="absolute right-4 top-4 text-xs text-gray-600 font-bold tracking-wider">WIDTH</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Ruler className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="number"
                  required
                  min="2"
                  max="20"
                  step="0.1"
                  value={dims.length}
                  onChange={(e) => setDims({ ...dims, length: parseFloat(e.target.value) })}
                  className="pl-12 pr-4 block w-full bg-gray-900 border-2 border-gray-800 focus:border-white py-4 text-white placeholder-gray-600 transition-colors"
                  placeholder="Length"
                />
                <span className="absolute right-4 top-4 text-xs text-gray-600 font-bold tracking-wider">LENGTH</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-500 text-center">
              Standard room is approximately 4m × 5m
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="group relative w-full px-12 py-5 bg-white text-black font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                START AUTHORING
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default RoomSetup;