
import React, { useState, useRef, useEffect } from 'react';
import { CampaignData } from '../types';
import { Plus, Search, Filter, MoreVertical, Settings, Download, ArrowUpRight, Trash2, ChevronDown, PlayCircle, PauseCircle } from 'lucide-react';

interface Props {
  campaigns: CampaignData[];
  onCreateNew: () => void;
  onViewCampaign: (campaign: CampaignData) => void;
  onUpdateCampaigns: (ids: string[], data: Partial<CampaignData>) => void;
  onDeleteCampaigns: (ids: string[]) => void;
}

export const Dashboard: React.FC<Props> = ({ campaigns, onCreateNew, onViewCampaign, onUpdateCampaigns, onDeleteCampaigns }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [openStatusId, setOpenStatusId] = useState<string | null>(null);
  const editMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        // Close Edit Menu
        if (editMenuRef.current && !editMenuRef.current.contains(event.target as Node)) {
            setIsEditOpen(false);
        }
        
        // Close Status Dropdown if click is outside any status dropdown container
        const target = event.target as HTMLElement;
        if (!target.closest('.status-dropdown-container')) {
            setOpenStatusId(null);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSelectAll = () => {
    if (selectedIds.size === campaigns.length) {
        setSelectedIds(new Set());
    } else {
        setSelectedIds(new Set(campaigns.map(c => c.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const handleStatusChange = (status: 'Enabled' | 'Paused') => {
    onUpdateCampaigns(Array.from(selectedIds), { status });
    setIsEditOpen(false);
    setSelectedIds(new Set());
  };

  const handleRowStatusChange = (id: string, status: 'Enabled' | 'Paused') => {
    onUpdateCampaigns([id], { status });
    setOpenStatusId(null);
  };

  const handleRemove = () => {
    if (confirm(`Are you sure you want to remove ${selectedIds.size} campaign(s)?`)) {
        onDeleteCampaigns(Array.from(selectedIds));
        setIsEditOpen(false);
        setSelectedIds(new Set());
    }
  };

  return (
    <div className="animate-fade-in space-y-4">
        {/* Top Controls */}
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-normal text-gray-800">Campaigns</h1>
                <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500">
                    <span className="border-b-2 border-transparent hover:border-gray-300 cursor-pointer pb-0.5">All enabled</span>
                </div>
            </div>
            <div className="flex items-center gap-2">
                 <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
                    <Search className="w-5 h-5" />
                 </button>
                 <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
                    <Filter className="w-5 h-5" />
                 </button>
                 <button 
                    onClick={onCreateNew}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-sm font-medium transition-colors"
                 >
                    <Plus className="w-5 h-5" />
                    <span className="hidden sm:inline">New campaign</span>
                 </button>
            </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white border border-gray-200 rounded-t-lg p-2 flex items-center gap-2 overflow-x-auto min-h-[50px]">
            <div className="relative" ref={editMenuRef}>
                <button 
                    onClick={() => setIsEditOpen(!isEditOpen)}
                    disabled={selectedIds.size === 0}
                    className={`px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 ${selectedIds.size > 0 ? 'text-gray-700 hover:bg-gray-100' : 'text-gray-400 cursor-not-allowed'}`}
                >
                    Edit <ChevronDownIcon />
                </button>
                {isEditOpen && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-gray-200 z-50 py-1">
                        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Change Status
                        </div>
                        <button 
                            onClick={() => handleStatusChange('Enabled')}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                        >
                            <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
                            Enable
                        </button>
                        <button 
                            onClick={() => handleStatusChange('Paused')}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                        >
                            <div className="w-2.5 h-2.5 rounded-full bg-gray-500"></div>
                            Pause
                        </button>
                        <div className="border-t border-gray-100 my-1"></div>
                        <button 
                            onClick={handleRemove}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            Remove
                        </button>
                    </div>
                )}
            </div>

            <div className="h-4 w-px bg-gray-300 mx-1"></div>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2">
                Settings <Settings className="w-3.5 h-3.5" />
            </button>
             <button className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2 ml-auto">
                Columns <ChevronDownIcon />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600">
                <Download className="w-4 h-4" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600">
                <ArrowUpRight className="w-4 h-4" />
            </button>
        </div>

        {/* Table */}
        <div className="bg-white border-x border-b border-gray-200 shadow-sm overflow-x-auto min-h-[400px]">
            <table className="min-w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 font-medium">
                    <tr>
                        <th className="px-4 py-3 w-10">
                            <input 
                                type="checkbox" 
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                checked={campaigns.length > 0 && selectedIds.size === campaigns.length}
                                onChange={toggleSelectAll}
                            />
                        </th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Campaign</th>
                        <th className="px-4 py-3">Budget</th>
                        <th className="px-4 py-3">Optimization score</th>
                        <th className="px-4 py-3">Campaign type</th>
                        <th className="px-4 py-3 text-right">Impr.</th>
                        <th className="px-4 py-3 text-right">Clicks</th>
                        <th className="px-4 py-3 text-right">Cost</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {campaigns.length === 0 ? (
                        <tr>
                            <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                                        <Search className="w-6 h-6 text-gray-400" />
                                    </div>
                                    <p className="font-medium text-gray-900">No campaigns found</p>
                                    <p className="text-sm">Create a new campaign to get started</p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        campaigns.map((campaign) => (
                            <tr key={campaign.id} className={`hover:bg-gray-50 group transition-colors ${selectedIds.has(campaign.id) ? 'bg-blue-50/30' : ''}`}>
                                <td className="px-4 py-3">
                                     <input 
                                        type="checkbox" 
                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        checked={selectedIds.has(campaign.id)}
                                        onChange={() => toggleSelect(campaign.id)}
                                     />
                                </td>
                                <td className="px-4 py-3">
                                    <div className="relative status-dropdown-container">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setOpenStatusId(openStatusId === campaign.id ? null : campaign.id);
                                            }}
                                            className="flex items-center gap-2 text-gray-700 hover:bg-gray-200 px-2 py-1 -ml-2 rounded transition-colors group/status"
                                        >
                                            {campaign.status === 'Enabled' ? (
                                                <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
                                            ) : (
                                                <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
                                            )}
                                            <span className={campaign.status === 'Enabled' ? 'text-green-700' : 'text-gray-500'}>{campaign.status}</span>
                                            <ChevronDown className="w-3 h-3 text-gray-400 opacity-0 group-hover/status:opacity-100 transition-opacity" />
                                        </button>

                                        {openStatusId === campaign.id && (
                                            <div className="absolute top-full left-0 mt-1 w-32 bg-white rounded-md shadow-lg border border-gray-200 z-50 py-1 animate-fade-in">
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRowStatusChange(campaign.id, 'Enabled');
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                                                >
                                                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                                    Enable
                                                </button>
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRowStatusChange(campaign.id, 'Paused');
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                                                >
                                                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                                                    Pause
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <button 
                                        onClick={() => onViewCampaign(campaign)}
                                        className="text-blue-600 hover:underline font-medium flex items-center gap-2"
                                    >
                                        {campaign.campaignName || '(Untitled)'}
                                        <div className="hidden group-hover:block text-gray-400">
                                            <MoreVertical className="w-4 h-4" />
                                        </div>
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-gray-900">
                                    ${campaign.budget.toFixed(2)}<span className="text-gray-500 text-xs">/day</span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-blue-600 font-medium">92%</span>
                                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-600 w-[92%]"></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-gray-600">
                                    {campaign.campaignType || 'Search'}
                                </td>
                                <td className="px-4 py-3 text-right text-gray-900">0</td>
                                <td className="px-4 py-3 text-right text-gray-900">0</td>
                                <td className="px-4 py-3 text-right text-gray-900">$0.00</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );
};

// Helper for the chevron
const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="opacity-50">
        <path d="m6 9 6 6 6-6"/>
    </svg>
);
