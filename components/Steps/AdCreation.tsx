import React, { useState } from 'react';
import { CampaignData, Ad } from '../../types';
import { generateAdCopy } from '../../services/geminiService';
import { Sparkles, Monitor, Smartphone, Globe } from 'lucide-react';

interface Props {
  data: CampaignData;
  updateData: (data: Partial<CampaignData>) => void;
}

const AdCreation: React.FC<Props> = ({ data, updateData }) => {
  const [activeAdIndex, setActiveAdIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState<'mobile' | 'desktop'>('mobile');

  const currentAd = data.ads[activeAdIndex];
  const keywords = data.adGroups[0]?.keywords || [];

  const updateAd = (updatedAd: Partial<Ad>) => {
    const newAds = [...data.ads];
    newAds[activeAdIndex] = { ...currentAd, ...updatedAd };
    updateData({ ads: newAds });
  };

  const handleHeadlineChange = (index: number, value: string) => {
    const newHeadlines = [...currentAd.headlines];
    newHeadlines[index] = value;
    updateAd({ headlines: newHeadlines });
  };

  const handleDescChange = (index: number, value: string) => {
    const newDesc = [...currentAd.descriptions];
    newDesc[index] = value;
    updateAd({ descriptions: newDesc });
  };

  const addHeadline = () => {
    if (currentAd.headlines.length < 15) {
      updateAd({ headlines: [...currentAd.headlines, ''] });
    }
  };

   const addDescription = () => {
    if (currentAd.descriptions.length < 4) {
      updateAd({ descriptions: [...currentAd.descriptions, ''] });
    }
  };

  const generateIdeas = async () => {
    setLoading(true);
    const result = await generateAdCopy(keywords.slice(0, 10), currentAd.finalUrl || 'example.com');
    updateAd({
        headlines: [...result.headlines.slice(0, 5), ...currentAd.headlines.slice(5)].filter(Boolean),
        descriptions: [...result.descriptions.slice(0, 2), ...currentAd.descriptions.slice(2)].filter(Boolean)
    });
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-full">
        {/* Editor Column */}
        <div className="space-y-6 overflow-y-auto pb-20">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                     <h2 className="text-lg font-medium text-gray-900">Create ads</h2>
                     <button 
                        onClick={generateIdeas}
                        disabled={loading}
                        className="text-sm flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50"
                     >
                        {loading ? <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"/> : <Sparkles className="w-4 h-4" />}
                        Generate ideas
                     </button>
                </div>

                <div className="space-y-4">
                     <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Final URL</label>
                        <input
                            type="text"
                            placeholder="http://www.example.com"
                            value={currentAd.finalUrl}
                            onChange={(e) => updateAd({ finalUrl: e.target.value })}
                            className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                        />
                     </div>
                     
                     <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Display Path</label>
                        <div className="flex items-center space-x-2">
                             <span className="text-gray-500 text-sm">example.com /</span>
                             <input
                                type="text"
                                maxLength={15}
                                placeholder="Summer"
                                value={currentAd.displayPath1}
                                onChange={(e) => updateAd({ displayPath1: e.target.value })}
                                className="block w-24 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                             />
                             <span className="text-gray-400">/</span>
                             <input
                                type="text"
                                maxLength={15}
                                placeholder="Sale"
                                value={currentAd.displayPath2}
                                onChange={(e) => updateAd({ displayPath2: e.target.value })}
                                className="block w-24 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                             />
                        </div>
                     </div>

                     <div className="space-y-3">
                        <label className="block text-xs font-semibold text-gray-500 uppercase">Headlines (min 3)</label>
                        {currentAd.headlines.map((headline, idx) => (
                            <div key={`h-${idx}`} className="relative">
                                <input
                                    type="text"
                                    maxLength={30}
                                    value={headline}
                                    onChange={(e) => handleHeadlineChange(idx, e.target.value)}
                                    placeholder={`Headline ${idx + 1}`}
                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2 pr-10"
                                />
                                <span className="absolute right-3 top-2 text-xs text-gray-400">{headline.length}/30</span>
                            </div>
                        ))}
                        {currentAd.headlines.length < 15 && (
                             <button onClick={addHeadline} className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                                <span className="text-lg">+</span> Headline
                             </button>
                        )}
                     </div>

                     <div className="space-y-3">
                        <label className="block text-xs font-semibold text-gray-500 uppercase">Descriptions (min 2)</label>
                        {currentAd.descriptions.map((desc, idx) => (
                            <div key={`d-${idx}`} className="relative">
                                <input
                                    type="text"
                                    maxLength={90}
                                    value={desc}
                                    onChange={(e) => handleDescChange(idx, e.target.value)}
                                    placeholder={`Description ${idx + 1}`}
                                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2 pr-10"
                                />
                                <span className="absolute right-3 top-2 text-xs text-gray-400">{desc.length}/90</span>
                            </div>
                        ))}
                         {currentAd.descriptions.length < 4 && (
                             <button onClick={addDescription} className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                                <span className="text-lg">+</span> Description
                             </button>
                        )}
                     </div>
                </div>
            </div>
        </div>

        {/* Preview Column */}
        <div className="sticky top-20 h-fit space-y-4">
             <div className="flex items-center justify-end space-x-2 text-sm text-gray-600 bg-white p-2 rounded-lg border border-gray-200 w-fit ml-auto">
                 <button 
                    onClick={() => setPreviewMode('mobile')}
                    className={`p-1.5 rounded ${previewMode === 'mobile' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                 >
                    <Smartphone className="w-4 h-4" />
                 </button>
                 <button 
                     onClick={() => setPreviewMode('desktop')}
                     className={`p-1.5 rounded ${previewMode === 'desktop' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                 >
                    <Monitor className="w-4 h-4" />
                 </button>
             </div>

             <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 text-xs font-medium text-gray-500">
                    Preview
                </div>
                <div className="p-8 bg-white min-h-[300px] flex items-center justify-center">
                    {/* Google Search Result Mockup */}
                    <div className={`w-full ${previewMode === 'mobile' ? 'max-w-sm' : 'max-w-xl'}`}>
                        <div className="flex items-center gap-2 mb-1">
                             <span className="font-bold text-black text-sm">Ad</span>
                             <span className="text-xs text-gray-500">·</span>
                             <span className="text-sm text-gray-600 truncate">{currentAd.finalUrl || 'www.example.com'}</span>
                        </div>
                        <div className="group cursor-pointer">
                             <h3 className="text-xl text-[#1a0dab] hover:underline leading-tight">
                                {currentAd.headlines[0] || 'Headline 1'} 
                                {currentAd.headlines[1] ? ` | ${currentAd.headlines[1]}` : ''}
                                {currentAd.headlines[2] ? ` | ${currentAd.headlines[2]}` : ''}
                             </h3>
                        </div>
                        <div className="mt-1 text-sm text-gray-600 leading-snug">
                            {currentAd.descriptions[0] || 'Description 1 text goes here. Make it compelling and relevant.'}
                            {' '}
                            {currentAd.descriptions[1]}
                        </div>
                        {/* Sitelink extensions mock */}
                        <div className="mt-4 flex gap-4 text-sm text-[#1a0dab]">
                            <span className="hover:underline cursor-pointer">Contact Us</span>
                            <span className="hover:underline cursor-pointer">Our Services</span>
                            <span className="hover:underline cursor-pointer">About</span>
                        </div>
                    </div>
                </div>
             </div>
             
             {/* Ad Strength Meter Mock */}
             <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center justify-between">
                <div>
                    <div className="text-sm font-medium text-gray-900">Ad Strength</div>
                    <div className="text-xs text-gray-500">Incomplete</div>
                </div>
                <div className="w-24 h-24 relative flex items-center justify-center rounded-full border-4 border-gray-100 border-t-blue-500">
                    <span className="text-xs font-bold text-blue-600">Poor</span>
                </div>
             </div>
        </div>
    </div>
  );
};

export default AdCreation;