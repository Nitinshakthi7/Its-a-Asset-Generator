import React from 'react';
import { ArrowRight, Maximize2, Box, DollarSign, Download, Eye, Grid3x3, Layers } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="mb-8 inline-block">
            <div className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-4 animate-fade-in">
              Deterministic Space Authoring
            </div>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter animate-slide-up">
            <span className="bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
              KOSMOS
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-delay">
            A developer-facing level editor for creating precise, engine-ready rectangular interior spaces.
            <br />
            <span className="text-gray-500">Define rooms, place catalog assets, export deterministic JSON.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-delay-2">
            <button
              onClick={onGetStarted}
              className="group relative px-12 py-5 bg-white text-black font-bold text-lg rounded-none overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20"
            >
              <span className="relative z-10 flex items-center gap-3">
                LAUNCH EDITOR
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            
            <button className="px-12 py-5 border-2 border-white/20 text-white font-bold text-lg rounded-none hover:bg-white/5 hover:border-white/40 transition-all duration-300">
              VIEW DOCUMENTATION
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              BUILT FOR <span className="text-gray-500">DETERMINISTIC SYSTEMS</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Strict separation between asset definitions and object instances. Dimensions are authoritative and immutable. Walls are procedurally generated from room bounds. Export format is engine-agnostic and versioned.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 hover:border-gray-600 transition-all duration-500 hover:scale-105">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="mb-6 w-14 h-14 bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Maximize2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">PRECISION DESIGN SYSTEM</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Exact measurements in meters with millimeter-level precision. All object dimensions sourced from an authoritative catalog. No dimension drift, no ambiguity.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Positions clamped to 3 decimals</li>
                <li>• Rotation to 1 decimal (0.1°)</li>
                <li>• Catalog dimensions authoritative</li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 hover:border-gray-600 transition-all duration-500 hover:scale-105">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="mb-6 w-14 h-14 bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">3D VISUALIZATION</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Real-time 3D projection of your spatial data. Both 2D and 3D views render from the same authoritative state, guaranteeing identical spatial relationships.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Synchronized 2D/3D views</li>
                <li>• Single source of truth</li>
                <li>• No divergence possible</li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 hover:border-gray-600 transition-all duration-500 hover:scale-105">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="mb-6 w-14 h-14 bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Box className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">ASSET CATALOG SYSTEM</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Code-defined catalog of furniture and objects. Each asset has a unique semantic ID and authoritative dimensions. Instances reference definitions, never duplicate data.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Semantic asset IDs</li>
                <li>• Immutable dimensions</li>
                <li>• No dimension drift</li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 hover:border-gray-600 transition-all duration-500 hover:scale-105">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="mb-6 w-14 h-14 bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Download className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">EXPORT & IMPORT</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Deterministic JSON export with semantic asset references. Same room plus same catalog equals identical output. Strict validation on import—fails fast if catalog mismatch detected.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Deterministic output</li>
                <li>• Versioned format (1.0.0)</li>
                <li>• Fail-fast validation</li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 hover:border-gray-600 transition-all duration-500 hover:scale-105">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="mb-6 w-14 h-14 bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <DollarSign className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">COST TRACKING</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Real-time cost calculation from catalog pricing data. Computed values are never stored—always derived from placed instances and catalog definitions.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Derived from catalog</li>
                <li>• Never stored in state</li>
                <li>• Real-time calculation</li>
              </ul>
            </div>

            {/* Feature 6 */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 hover:border-gray-600 transition-all duration-500 hover:scale-105">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="mb-6 w-14 h-14 bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Grid3x3 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">ROOM TYPE CLASSIFICATION</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Semantic room classification (Living Room, Bedroom, Kitchen, Office). Type is metadata only—does not affect data model or spatial constraints.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Semantic metadata</li>
                <li>• No model impact</li>
                <li>• Export included</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              SYSTEM <span className="text-gray-500">PIPELINE</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Four-stage deterministic workflow from definition to export
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>

            {/* Step 1 */}
            <div className="relative text-center group">
              <div className="mb-6 mx-auto w-20 h-20 bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700 flex items-center justify-center text-3xl font-black group-hover:border-white transition-colors">
                01
              </div>
              <h3 className="text-xl font-bold mb-3">DEFINE SPACE</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Specify room dimensions and semantic type. Walls generated procedurally from bounds.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center group">
              <div className="mb-6 mx-auto w-20 h-20 bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700 flex items-center justify-center text-3xl font-black group-hover:border-white transition-colors">
                02
              </div>
              <h3 className="text-xl font-bold mb-3">INSTANTIATE ASSETS</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Place catalog objects. Each instance stores position, rotation, and asset ID reference.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center group">
              <div className="mb-6 mx-auto w-20 h-20 bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700 flex items-center justify-center text-3xl font-black group-hover:border-white transition-colors">
                03
              </div>
              <h3 className="text-xl font-bold mb-3">PROJECT VIEWS</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                2D and 3D views render from same state. Both use catalog dimensions.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative text-center group">
              <div className="mb-6 mx-auto w-20 h-20 bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700 flex items-center justify-center text-3xl font-black group-hover:border-white transition-colors">
                04
              </div>
              <h3 className="text-xl font-bold mb-3">SERIALIZE DATA</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Export to deterministic JSON. Precision-clamped, validated, engine-agnostic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 bg-gradient-to-t from-black to-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">
            INITIALIZE YOUR SPACE
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Launch the KOSMOS editor and begin authoring deterministic interior environments.
          </p>
          <button
            onClick={onGetStarted}
            className="group relative px-16 py-6 bg-white text-black font-bold text-xl rounded-none overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20"
          >
            <span className="relative z-10 flex items-center gap-3">
              LAUNCH KOSMOS
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-12 px-6 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white flex items-center justify-center text-black font-black text-xl">
              K
            </div>
            <span className="font-bold text-xl tracking-tight">KOSMOS</span>
          </div>
          <div className="text-gray-500 text-sm">
            © 2026 KOSMOS. Phase-1 Level Editor.
          </div>
          <div className="text-gray-600 text-xs">
            v1.0.0
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s both;
        }
        
        .animate-fade-in-delay-2 {
          animation: fade-in 1s ease-out 0.6s both;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
