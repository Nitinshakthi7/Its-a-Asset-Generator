import React from 'react';
import { Layout, Upload, Box, ArrowRight } from 'lucide-react';

interface HomeHubProps {
  onDesignRoom: () => void;
  onImportRoom: () => void;
  onCreateAsset: () => void;
}

interface WorkflowCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  ctaText: string;
  onClick: () => void;
}

const WorkflowCard: React.FC<WorkflowCardProps> = ({ icon, title, description, ctaText, onClick }) => (
  <div className="group flex flex-col bg-gray-900/50 border border-gray-800 hover:border-gray-600 transition-all duration-300">
    {/* Icon */}
    <div className="p-8 flex justify-center">
      <div className="w-16 h-16 bg-white/5 border border-gray-700 flex items-center justify-center group-hover:bg-white/10 transition-colors">
        {icon}
      </div>
    </div>
    
    {/* Content */}
    <div className="px-8 pb-6 flex-1">
      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
    
    {/* CTA */}
    <div className="px-8 pb-8">
      <button
        onClick={onClick}
        className="w-full py-4 bg-white text-black font-bold text-sm tracking-wide hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group-hover:gap-3"
      >
        {ctaText}
        <ArrowRight className="w-4 h-4 transition-all" />
      </button>
    </div>
  </div>
);

const HomeHub: React.FC<HomeHubProps> = ({ onDesignRoom, onImportRoom, onCreateAsset }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white mb-6">
            <span className="text-black font-black text-2xl">K</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            KOSMOS
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Choose a workflow to begin. Each option leads to a purpose-built authoring experience.
          </p>
        </div>

        {/* Workflow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <WorkflowCard
            icon={<Layout className="w-8 h-8 text-gray-300" />}
            title="Design Room"
            description="Create a new spatial layout by defining dimensions and placing assets. Your room will be exportable to Unreal Engine."
            ctaText="Start Room Design"
            onClick={onDesignRoom}
          />
          
          <WorkflowCard
            icon={<Upload className="w-8 h-8 text-gray-300" />}
            title="Import Existing Room"
            description="Load a previously exported Kosmos room file (.json) and continue editing where you left off."
            ctaText="Import Room"
            onClick={onImportRoom}
          />
          
          <WorkflowCard
            icon={<Box className="w-8 h-8 text-gray-300" />}
            title="Design Custom Asset"
            description="Create reusable asset definitions with parameters and constraints. Assets can be instantiated in rooms or consumed by game engines."
            ctaText="Create Asset Definition"
            onClick={onCreateAsset}
          />
        </div>

        {/* Footer hint */}
        <p className="text-center text-gray-600 text-sm mt-12">
          All workflows are independent. Your work is preserved within each context.
        </p>
      </div>
    </div>
  );
};

export default HomeHub;
