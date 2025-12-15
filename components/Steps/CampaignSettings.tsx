
import React, { useState } from 'react';
import { CampaignData, CampaignGoal, CampaignType, BiddingStrategy } from '../../types';
import { Target, DollarSign, Globe, MapPin, MousePointer, TrendingUp, DollarSign as DollarIcon, Activity, Search, LayoutGrid, Share2, Ban, Plus, X, Users, Type, Wrench, Zap, Image as ImageIcon, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  data: CampaignData;
  updateData: (data: Partial<CampaignData>) => void;
}

const CampaignSettings: React.FC<Props> = ({ data, updateData }) => {
  const [exLocInput, setExLocInput] = useState('');
  const [negKeyInput, setNegKeyInput] = useState('');
  const [exAudInput, setExAudInput] = useState('');
  const [showLocationOptions, setShowLocationOptions] = useState(false);

  const toggleGoal = (goal: CampaignGoal) => {
    updateData({ goal: data.goal === goal ? null : goal });
  };

  const setCampaignType = (type: CampaignType) => {
    updateData({ campaignType: type });
  };

  const toggleNetwork = (type: 'search' | 'display') => {
      updateData({ 
          networks: { 
              ...data.networks, 
              [type]: !data.networks[type] 
          } 
      });
  };

  const addItem = (field: 'excludedLocations' | 'negativeKeywords' | 'excludedAudiences', value: string, setter: (v: string) => void) => {
    if (!value.trim()) return;
    updateData({
        [field]: [...(data[field] || []), value.trim()]
    });
    setter('');
  };

  const removeItem = (field: 'excludedLocations' | 'negativeKeywords' | 'excludedAudiences', index: number) => {
    const newList = [...(data[field] || [])];
    newList.splice(index, 1);
    updateData({ [field]: newList });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Campaign Name */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Campaign Name</h2>
        <input
          type="text"
          value={data.campaignName}
          onChange={(e) => updateData({ campaignName: e.target.value })}
          placeholder="e.g. Summer Sale Search"
          className="w-full max-w-md border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
        />
      </div>

      {/* Campaign Goal */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            What's your campaign objective?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.values(CampaignGoal).map((goal) => (
            <div
              key={goal}
              onClick={() => toggleGoal(goal)}
              className={`cursor-pointer border rounded-lg p-4 flex flex-col items-center justify-center text-center space-y-2 transition-all ${
                data.goal === goal
                  ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div className={`p-2 rounded-full ${data.goal === goal ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                {goal === CampaignGoal.SALES && <DollarIcon className="w-6 h-6" />}
                {goal === CampaignGoal.LEADS && <Activity className="w-6 h-6" />}
                {goal === CampaignGoal.WEBSITE_TRAFFIC && <MousePointer className="w-6 h-6" />}
                {goal === CampaignGoal.BRAND_AWARENESS && <Globe className="w-6 h-6" />}
                {goal === CampaignGoal.APP_PROMOTION && <TrendingUp className="w-6 h-6" />}
                {goal === CampaignGoal.WITHOUT_GUIDANCE && <Wrench className="w-6 h-6" />}
              </div>
              <span className="font-medium text-gray-800">{goal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Campaign Type */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-blue-600" />
            Campaign type
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
                onClick={() => setCampaignType(CampaignType.SEARCH)}
                className={`cursor-pointer border rounded-lg p-4 flex flex-col gap-3 transition-all ${
                    data.campaignType === CampaignType.SEARCH
                    ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
            >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.campaignType === CampaignType.SEARCH ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                    <Search className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-medium text-gray-900">Search</h3>
                    <p className="text-xs text-gray-500 mt-1">Get in front of high-intent customers at the right time on Google Search</p>
                </div>
            </div>

             <div 
                onClick={() => setCampaignType(CampaignType.PERFORMANCE_MAX)}
                className={`cursor-pointer border rounded-lg p-4 flex flex-col gap-3 transition-all ${
                    data.campaignType === CampaignType.PERFORMANCE_MAX
                    ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
            >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.campaignType === CampaignType.PERFORMANCE_MAX ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                    <Zap className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-medium text-gray-900">Performance Max</h3>
                    <p className="text-xs text-gray-500 mt-1">Reach audiences across all of Google with a single campaign</p>
                </div>
            </div>

            <div 
                onClick={() => setCampaignType(CampaignType.DISPLAY)}
                className={`cursor-pointer border rounded-lg p-4 flex flex-col gap-3 transition-all ${
                    data.campaignType === CampaignType.DISPLAY
                    ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
            >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.campaignType === CampaignType.DISPLAY ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                    <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-medium text-gray-900">Display</h3>
                    <p className="text-xs text-gray-500 mt-1">Reach customers across 3 million sites and apps with engaging creative</p>
                </div>
            </div>
        </div>
      </div>

      {/* Networks */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Share2 className="w-5 h-5 text-blue-600" />
            Networks
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Search Network Card */}
            <div 
                onClick={() => toggleNetwork('search')}
                className={`relative flex flex-col p-5 border rounded-xl cursor-pointer transition-all duration-200 ${data.networks.search ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
            >
                <div className="flex items-start justify-between mb-4">
                     <div className={`p-2 rounded-lg ${data.networks.search ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                         <Search className="w-6 h-6" />
                     </div>
                     <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${data.networks.search ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white'}`}>
                        {data.networks.search && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                     </div>
                </div>
                <h3 className={`font-medium mb-2 ${data.networks.search ? 'text-blue-900' : 'text-gray-900'}`}>Search Network</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                    Ads appear near Google Search results and other Google sites when people search for terms relevant to your keywords.
                </p>
            </div>

            {/* Display Network Card */}
            <div 
                onClick={() => toggleNetwork('display')}
                className={`relative flex flex-col p-5 border rounded-xl cursor-pointer transition-all duration-200 ${data.networks.display ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
            >
                <div className="flex items-start justify-between mb-4">
                     <div className={`p-2 rounded-lg ${data.networks.display ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                         <LayoutGrid className="w-6 h-6" />
                     </div>
                     <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${data.networks.display ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white'}`}>
                        {data.networks.display && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                     </div>
                </div>
                <h3 className={`font-medium mb-2 ${data.networks.display ? 'text-blue-900' : 'text-gray-900'}`}>Display Network</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                    Expand your reach by showing ads to relevant customers as they browse websites, apps, and watch videos.
                </p>
            </div>
        </div>
      </div>

      {/* Locations */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Locations
        </h2>
        <div className="space-y-4">
             <div className="space-y-3">
                 <div className="flex items-center">
                    <input id="all-countries" name="location" type="radio" className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" />
                    <label htmlFor="all-countries" className="ml-3 block text-sm font-medium text-gray-700">All countries and territories</label>
                 </div>
                 <div className="flex items-center">
                    <input id="us" name="location" type="radio" defaultChecked className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" />
                    <label htmlFor="us" className="ml-3 block text-sm font-medium text-gray-700">United States</label>
                 </div>
                 <div className="flex items-center">
                    <input id="custom" name="location" type="radio" className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" />
                    <label htmlFor="custom" className="ml-3 block text-sm font-medium text-gray-700">Enter another location</label>
                 </div>
             </div>
             
             {/* Location Options Toggle */}
             <div>
                <button 
                    onClick={() => setShowLocationOptions(!showLocationOptions)}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 mt-2 focus:outline-none"
                >
                    Location options
                    {showLocationOptions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                
                {showLocationOptions && (
                    <div className="mt-4 pl-4 border-l-2 border-gray-100 space-y-6 animate-fade-in">
                        {/* Target */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-2">Target</h4>
                            <div className="space-y-2">
                                <div className="flex items-start">
                                    <input 
                                        id="target-pres-int" 
                                        name="target-opt" 
                                        type="radio" 
                                        checked={data.locationOptions.target === 'presence_interest'}
                                        onChange={() => updateData({ locationOptions: { ...data.locationOptions, target: 'presence_interest' } })}
                                        className="mt-0.5 focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" 
                                    />
                                    <label htmlFor="target-pres-int" className="ml-3 block text-sm text-gray-700">
                                        <span className="font-medium">Presence or interest:</span> People in, regularly in, or who've shown interest in your targeted locations (Recommended)
                                    </label>
                                </div>
                                <div className="flex items-start">
                                    <input 
                                        id="target-pres" 
                                        name="target-opt" 
                                        type="radio"
                                        checked={data.locationOptions.target === 'presence'}
                                        onChange={() => updateData({ locationOptions: { ...data.locationOptions, target: 'presence' } })} 
                                        className="mt-0.5 focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" 
                                    />
                                    <label htmlFor="target-pres" className="ml-3 block text-sm text-gray-700">
                                        <span className="font-medium">Presence:</span> People in or regularly in your targeted locations
                                    </label>
                                </div>
                                <div className="flex items-start">
                                    <input 
                                        id="target-search" 
                                        name="target-opt" 
                                        type="radio" 
                                        checked={data.locationOptions.target === 'search_interest'}
                                        onChange={() => updateData({ locationOptions: { ...data.locationOptions, target: 'search_interest' } })}
                                        className="mt-0.5 focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" 
                                    />
                                    <label htmlFor="target-search" className="ml-3 block text-sm text-gray-700">
                                        <span className="font-medium">Search interest:</span> People searching for your targeted locations
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Exclude */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-2">Exclude</h4>
                            <div className="flex items-start">
                                <input 
                                    id="exclude-pres" 
                                    name="exclude-opt" 
                                    type="radio" 
                                    defaultChecked 
                                    className="mt-0.5 focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300" 
                                />
                                <label htmlFor="exclude-pres" className="ml-3 block text-sm text-gray-700">
                                    <span className="font-medium">Presence:</span> People in your excluded locations (Recommended)
                                </label>
                            </div>
                        </div>
                    </div>
                )}
             </div>

             {/* Excluded Locations Input */}
             <div className="pt-4 border-t border-gray-100">
                 <label className="block text-sm font-medium text-red-700 mb-2 flex items-center gap-2">
                     <Ban className="w-4 h-4" />
                     Excluded Locations
                 </label>
                 <div className="flex gap-2 mb-2">
                     <input 
                        type="text" 
                        value={exLocInput}
                        onChange={(e) => setExLocInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addItem('excludedLocations', exLocInput, setExLocInput)}
                        placeholder="Type a location to exclude"
                        className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm border p-2"
                     />
                     <button 
                        onClick={() => addItem('excludedLocations', exLocInput, setExLocInput)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-md font-medium text-sm flex items-center"
                     >
                         <Plus className="w-4 h-4" />
                     </button>
                 </div>
                 <div className="flex flex-wrap gap-2">
                     {data.excludedLocations?.map((loc, idx) => (
                         <span key={idx} className="bg-red-50 text-red-700 px-2 py-1 rounded text-sm flex items-center gap-1 border border-red-200">
                             {loc}
                             <X 
                                className="w-3 h-3 cursor-pointer hover:text-red-900" 
                                onClick={() => removeItem('excludedLocations', idx)}
                             />
                         </span>
                     ))}
                 </div>
             </div>
        </div>
      </div>

       {/* Additional Exclusions */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Ban className="w-5 h-5 text-blue-600" />
            Additional Exclusions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Negative Keywords */}
            <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                     <Type className="w-4 h-4 text-gray-500" />
                     Negative Keywords
                 </label>
                 <p className="text-xs text-gray-500 mb-2">Prevent ads from showing on specific searches.</p>
                 <div className="flex gap-2 mb-2">
                     <input 
                        type="text" 
                        value={negKeyInput}
                        onChange={(e) => setNegKeyInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addItem('negativeKeywords', negKeyInput, setNegKeyInput)}
                        placeholder="e.g. free, cheap"
                        className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                     />
                     <button 
                        onClick={() => addItem('negativeKeywords', negKeyInput, setNegKeyInput)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-md font-medium text-sm flex items-center"
                     >
                         <Plus className="w-4 h-4" />
                     </button>
                 </div>
                 <div className="flex flex-wrap gap-2">
                     {data.negativeKeywords?.map((kw, idx) => (
                         <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm flex items-center gap-1">
                             {kw}
                             <X 
                                className="w-3 h-3 cursor-pointer hover:text-gray-900" 
                                onClick={() => removeItem('negativeKeywords', idx)}
                             />
                         </span>
                     ))}
                 </div>
            </div>

            {/* Excluded Audiences */}
            <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                     <Users className="w-4 h-4 text-gray-500" />
                     Excluded Audiences
                 </label>
                 <p className="text-xs text-gray-500 mb-2">Prevent ads from showing to specific people.</p>
                 <div className="flex gap-2 mb-2">
                     <input 
                        type="text" 
                        value={exAudInput}
                        onChange={(e) => setExAudInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addItem('excludedAudiences', exAudInput, setExAudInput)}
                        placeholder="e.g. Current Customers"
                        className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm border p-2"
                     />
                     <button 
                        onClick={() => addItem('excludedAudiences', exAudInput, setExAudInput)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-md font-medium text-sm flex items-center"
                     >
                         <Plus className="w-4 h-4" />
                     </button>
                 </div>
                 <div className="flex flex-wrap gap-2">
                     {data.excludedAudiences?.map((aud, idx) => (
                         <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm flex items-center gap-1">
                             {aud}
                             <X 
                                className="w-3 h-3 cursor-pointer hover:text-gray-900" 
                                onClick={() => removeItem('excludedAudiences', idx)}
                             />
                         </span>
                     ))}
                 </div>
            </div>
        </div>
      </div>

      {/* Bidding */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Bidding
        </h2>
        <div className="max-w-xl">
             <label className="block text-sm font-medium text-gray-700 mb-2">What do you want to focus on?</label>
             <select
                value={data.biddingStrategy}
                onChange={(e) => updateData({ biddingStrategy: e.target.value as BiddingStrategy })}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border"
             >
                {Object.values(BiddingStrategy).map((strat) => (
                    <option key={strat} value={strat}>{strat}</option>
                ))}
             </select>
             <p className="mt-2 text-xs text-gray-500">
                 The bid strategy determines how you pay for users to interact with your ads.
             </p>
        </div>
      </div>

      {/* Budget */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
            Budget
        </h2>
        <label className="block text-sm font-medium text-gray-700 mb-2">Set your average daily budget for this campaign</label>
        <div className="relative rounded-md shadow-sm max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">$</span>
            </div>
            <input
              type="number"
              min="1"
              value={data.budget || ''}
              onChange={(e) => updateData({ budget: parseFloat(e.target.value) })}
              className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md border p-2"
              placeholder="0.00"
            />
             <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">/day</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignSettings;
