import React, { useState, useMemo } from 'react';
import { FurnitureItem, RoomType, BudgetCategory, AIAnalysis, AssetDefinition, ParametricAssetDefinition, AssetClass } from '../types';
import { generateProductSuggestions, analyzeRoomDesign } from '../services/geminiService';
import { getMergedCatalog } from '../utils/catalogManager';
import { Search, Plus, DollarSign, PieChart as PieChartIcon, AlertTriangle, Lightbulb, Loader2, Sparkles, ShoppingBag, ExternalLink, ChevronDown, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface SidebarProps {
  roomType: RoomType;
  items: FurnitureItem[];
  onAddItem: (item: Partial<FurnitureItem>) => void;
  totalCost: number;
  dimensions: { width: number, length: number };
}

const Sidebar: React.FC<SidebarProps> = ({ roomType, items, onAddItem, totalCost, dimensions }) => {
  const [activeTab, setActiveTab] = useState<'add' | 'budget' | 'ai'>('add');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<AssetDefinition[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set(['furniture']));

  // Get unified catalog (built-in + user assets) and convert to display format
  const unifiedCatalog = useMemo(() => {
    const parametricAssets = getMergedCatalog();
    return parametricAssets.map((asset): AssetDefinition => ({
      assetId: asset.assetId,
      name: asset.name,
      category: asset.assetClass.charAt(0).toUpperCase() + asset.assetClass.slice(1),
      description: asset.description || '',
      dimensions: {
        width: (asset.parameterSchema?.parameters?.find(p => p.parameterId === 'width')?.defaultValue as number) || asset.engineHints?.boundingBox?.width || 1,
        depth: (asset.parameterSchema?.parameters?.find(p => p.parameterId === 'depth')?.defaultValue as number) || asset.engineHints?.boundingBox?.depth || 1,
        height: (asset.parameterSchema?.parameters?.find(p => p.parameterId === 'height')?.defaultValue as number) || asset.engineHints?.boundingBox?.height || 1,
      },
      price: 0,
      color: '#94a3b8',
    }));
  }, []); // Catalog is re-fetched on component mount

  // Group catalog by assetClass
  const catalogByClass = useMemo(() => {
    const grouped: Record<string, AssetDefinition[]> = {};
    for (const asset of unifiedCatalog) {
      const cls = asset.category.toLowerCase();
      if (!grouped[cls]) grouped[cls] = [];
      grouped[cls].push(asset);
    }
    return grouped;
  }, [unifiedCatalog]);

  const toggleClass = (cls: string) => {
    setExpandedClasses(prev => {
      const next = new Set(prev);
      if (next.has(cls)) next.delete(cls);
      else next.add(cls);
      return next;
    });
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    const results = await generateProductSuggestions(searchQuery, roomType);
    setSearchResults(results);
    setIsSearching(false);
  };

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzeRoomDesign(roomType, dimensions.width, dimensions.length, items);
    setAnalysis({
      crowdedness: "Check warnings",
      styleScore: 8,
      missingEssentials: [],
      suggestions: result.suggestions,
      warnings: result.warnings,
      analysis: result.analysis
    });
    setIsAnalyzing(false);
  };

  // Prepare budget data
  const budgetData = items.reduce((acc, item) => {
    const existing = acc.find(c => c.name === item.category);
    if (existing) {
      existing.value += item.price;
    } else {
      acc.push({ name: item.category, value: item.price });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  // Determine what items to show in the Product tab
  const displayItems = searchQuery.length > 0 || searchResults.length > 0 
    ? searchResults 
    : unifiedCatalog; // Use unified catalog instead of room-type specific

  const isUsingPresets = searchQuery.length === 0 && searchResults.length === 0;

  return (
    <div className="w-96 bg-white border-l border-slate-200 flex flex-col h-full shadow-xl z-20">
      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('add')}
          className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'add' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Search size={18} />
          Products
        </button>
        <button
          onClick={() => setActiveTab('budget')}
          className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'budget' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <DollarSign size={18} />
          Budget
        </button>
        <button
          onClick={() => {
            setActiveTab('ai');
            if (!analysis) runAnalysis();
          }}
          className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'ai' ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50/50' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles size={18} />
          Advice
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
        {activeTab === 'add' && (
          <div className="space-y-6">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search specific furniture..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm shadow-sm"
              />
              <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
            </form>

            {isUsingPresets && (
               <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                 Curated Essentials for {roomType}
               </div>
            )}

            {isSearching ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <Loader2 className="animate-spin mb-2" size={24} />
                <span className="text-xs">Finding matches...</span>
              </div>
            ) : isUsingPresets ? (
              // Grouped view by assetClass
              <div className="space-y-2">
                {Object.keys(catalogByClass).length === 0 && (
                  <div className="text-center text-slate-400 py-8 text-sm">No assets available.</div>
                )}
                
                {(Object.entries(catalogByClass) as [string, AssetDefinition[]][]).map(([cls, assets]) => (
                  <div key={cls} className="border border-slate-200 rounded-xl overflow-hidden">
                    {/* Class header - clickable */}
                    <button
                      onClick={() => toggleClass(cls)}
                      className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        {expandedClasses.has(cls) ? (
                          <ChevronDown size={16} className="text-slate-400" />
                        ) : (
                          <ChevronRight size={16} className="text-slate-400" />
                        )}
                        <span className="font-semibold text-slate-700 capitalize">{cls}</span>
                        <span className="text-xs text-slate-400 bg-slate-200 px-2 py-0.5 rounded-full">{assets.length}</span>
                      </div>
                    </button>
                    
                    {/* Assets in this class */}
                    {expandedClasses.has(cls) && (
                      <div className="p-3 space-y-3 bg-white">
                        {assets.map((item, idx) => (
                          <div key={item.assetId || idx} className="group flex flex-col p-3 border border-slate-100 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all bg-white relative">
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-semibold text-slate-800 text-sm line-clamp-1 pr-2">{item.name}</h4>
                              {item.assetId?.startsWith('user:') && (
                                <span className="text-[10px] px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded font-medium">USER</span>
                              )}
                            </div>
                            
                            {item.description && (
                              <p className="text-xs text-slate-500 line-clamp-1 mb-2">{item.description}</p>
                            )}
                            
                            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                              <span>{item.dimensions.width.toFixed(1)}m × {item.dimensions.depth.toFixed(1)}m</span>
                            </div>

                            <button
                              onClick={() => onAddItem(item)}
                              className="w-full py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-slate-800 transition-colors flex items-center justify-center gap-1"
                            >
                              <Plus size={12} /> Add
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              // Search results (flat list)
              <div className="space-y-4">
                {displayItems.length === 0 && (
                   <div className="text-center text-slate-400 py-8 text-sm">No items found. Try a different search.</div>
                )}

                {displayItems.map((item, idx) => (
                  <div key={idx} className="group flex flex-col p-4 border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all bg-white relative">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-slate-800 line-clamp-1 pr-2">{item.name}</h4>
                      <span className="text-sm font-bold text-green-600 whitespace-nowrap">${item.price}</span>
                    </div>
                    
                    {item.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3 h-8">{item.description}</p>
                    )}
                    
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-3 bg-slate-50 p-2 rounded-lg">
                        <span>{item.dimensions.width}m x {item.dimensions.depth}m</span>
                        <div className="flex items-center gap-1">
                            <div className="w-3 h-3 rounded-full border border-slate-300 shadow-sm" style={{background: item.color}}></div>
                            <span>{item.category}</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                         <button
                          onClick={() => onAddItem(item)}
                          className="flex-1 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100 flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
                        >
                          <Plus size={14} /> Add
                        </button>
                        <a 
                             href={`https://www.google.com/search?q=${encodeURIComponent(item.name || '')}&tbm=shop`} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="p-2 border border-slate-200 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                             title="Find on Google Shopping"
                        >
                             <ExternalLink size={16} />
                        </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="space-y-6">
            <div className="text-center py-4 bg-green-50 rounded-xl border border-green-100">
              <span className="block text-xs text-green-600 font-semibold uppercase tracking-wider mb-1">Total Estimated Cost</span>
              <span className="text-3xl font-bold text-green-700">${totalCost.toLocaleString()}</span>
            </div>

            {items.length > 0 ? (
              <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={budgetData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {budgetData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `$${value}`} />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                 </ResponsiveContainer>
              </div>
            ) : (
               <div className="text-center text-slate-400 py-10 text-sm">Add items to see budget breakdown</div>
            )}

            <div className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-700">Item List</h3>
                {items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm py-2 border-b border-slate-100 last:border-0 group">
                        <div className="flex items-center gap-2 overflow-hidden">
                             <div className="w-2 h-2 rounded-full flex-shrink-0" style={{background: item.color}}></div>
                             <span className="text-slate-600 truncate">{item.name}</span>
                        </div>
                        <span className="font-medium text-slate-900">${item.price}</span>
                    </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-6">
             <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl border border-purple-100 shadow-sm">
                <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-3">
                    <Sparkles size={18} className="text-purple-600" /> AI Design Assistant
                </h3>
                {isAnalyzing ? (
                     <div className="flex flex-col items-center py-6 text-purple-700 text-sm gap-2">
                        <Loader2 className="animate-spin" size={24} /> 
                        Analyzing your layout for flow and safety...
                     </div>
                ) : analysis ? (
                    <div className="space-y-4">
                        <p className="text-sm text-slate-700 leading-relaxed italic border-l-2 border-purple-300 pl-3">
                            "{analysis.analysis}"
                        </p>
                    </div>
                ) : (
                    <p className="text-sm text-slate-600 leading-relaxed">
                        I can analyze your current furniture arrangement to check for overcrowding, path blocking, and design consistency.
                    </p>
                )}
                
                {!isAnalyzing && (
                    <button 
                        onClick={runAnalysis} 
                        className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                    >
                        {analysis ? "Re-Analyze Layout" : "Analyze My Room"}
                    </button>
                )}
            </div>

            {analysis && (
                <>
                {analysis.warnings && analysis.warnings.length > 0 && (
                     <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                        <h4 className="flex items-center gap-2 text-amber-700 font-bold text-sm mb-3">
                            <AlertTriangle size={16} /> Caution Areas
                        </h4>
                        <ul className="space-y-2">
                            {analysis.warnings.map((w, i) => (
                                <li key={i} className="flex gap-2 text-xs text-amber-900">
                                    <span className="font-bold">•</span> {w}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                 {analysis.suggestions && analysis.suggestions.length > 0 && (
                     <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                        <h4 className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-3">
                            <Lightbulb size={16} /> Suggestions
                        </h4>
                        <ul className="space-y-2">
                            {analysis.suggestions.map((s, i) => (
                                <li key={i} className="flex gap-2 text-xs text-blue-900">
                                    <span className="font-bold">•</span> {s}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;