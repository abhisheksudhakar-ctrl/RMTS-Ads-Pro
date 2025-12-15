import React, { useState } from 'react';
import { CampaignData, AdGroup } from '../../types';
import { generateKeywords } from '../../services/geminiService';
import { Sparkles, Search, Plus, X } from 'lucide-react';

interface Props {
  data: CampaignData;
  updateData: (data: Partial<CampaignData>) => void;
}

const AdGroupSettings: React.FC<Props> = ({ data, updateData }) => {
  const [activeAdGroupIndex, setActiveAdGroupIndex] = useState(0);
  const [productDesc, setProductDesc] = useState('');
  const [loading, setLoading] = useState(false);

  const currentAdGroup = data.adGroups[activeAdGroupIndex];

  const updateAdGroup = (updatedGroup: Partial<AdGroup>) => {
    const newAdGroups = [...data.adGroups];
    newAdGroups[activeAdGroupIndex] = { ...currentAdGroup, ...updatedGroup };
    updateData({ adGroups: newAdGroups });
  };

  const handleGetKeywords = async () => {
    if (!currentAdGroup.url && !productDesc) return;
    setLoading(true);
    const keywords = await generateKeywords(currentAdGroup.url || '', productDesc);
    updateAdGroup({ keywords });
    setLoading(false);
  };

  const handleKeywordChange = (text: string) => {
    // Split by new line
    const keywords = text.split('\n');
    updateAdGroup({ keywords });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
         <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-gray-900">Ad Group Settings</h2>
            <span className="text-sm text-gray-500">Ad Group 1 of 1</span>
         </div>

         {/* Naming */}
         <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Ad Group Name</label>
            <input 
                type="text" 
                value={currentAdGroup.name}
                onChange={(e) => updateAdGroup({ name: e.target.value })}
                className="block w-full max-w-md border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
            />
         </div>

         <div className="border-t border-gray-200 pt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
             {/* Left: Input for Suggestions */}
             <div className="space-y-4">
                 <h3 className="text-md font-medium text-gray-800 flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Scan for keywords
                 </h3>
                 <div className="p-4 bg-gray-50 rounded-md border border-gray-200 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">URL to scan</label>
                        <input 
                            type="text" 
                            placeholder="https://www.example.com"
                            value={currentAdGroup.url || ''}
                            onChange={(e) => updateAdGroup({ url: e.target.value })}
                            className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Product or Service</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Organic Coffee Beans"
                            value={productDesc}
                            onChange={(e) => setProductDesc(e.target.value)}
                            className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                        />
                    </div>
                    <button
                        onClick={handleGetKeywords}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
                    >
                        {loading ? (
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <Sparkles className="w-4 h-4" />
                        )}
                        Get keyword suggestions
                    </button>
                 </div>
             </div>

             {/* Right: Keyword List */}
             <div>
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-md font-medium text-gray-800">Keywords</h3>
                    <span className="text-xs text-gray-500">Paste one per line</span>
                </div>
                <div className="relative">
                    <textarea
                        rows={10}
                        value={currentAdGroup.keywords.join('\n')}
                        onChange={(e) => handleKeywordChange(e.target.value)}
                        className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-3 font-mono text-sm leading-6 resize-none bg-white"
                        placeholder="keyword 1&#10;keyword 2&#10;keyword 3"
                    ></textarea>
                    <div className="absolute top-2 right-2 text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">
                        {currentAdGroup.keywords.filter(k => k.trim() !== '').length} keywords
                    </div>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                    <p>Match types: <span className="font-mono">keyword</span> (Broad), <span className="font-mono">"keyword"</span> (Phrase), <span className="font-mono">[keyword]</span> (Exact)</p>
                </div>
             </div>
         </div>
      </div>
    </div>
  );
};

export default AdGroupSettings;