import React from 'react';
import { CampaignData } from '../../types';
import { CheckCircle, AlertCircle, Pencil } from 'lucide-react';

interface Props {
  data: CampaignData;
  goToStep?: (step: number) => void;
  readOnly?: boolean;
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
  onEdit?: () => void;
}

const Section: React.FC<SectionProps> = ({ title, children, onEdit }) => (
  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-4">
    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
      <h3 className="font-medium text-gray-900">{title}</h3>
      {onEdit && (
        <button onClick={onEdit} className="text-gray-400 hover:text-blue-600">
          <Pencil className="w-4 h-4" />
        </button>
      )}
    </div>
    <div className="p-6 text-sm text-gray-700 space-y-2">
      {children}
    </div>
  </div>
);

const Review: React.FC<Props> = ({ data, goToStep, readOnly = false }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in pb-20">
      {!readOnly && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
                <h4 className="font-medium text-blue-900">Review your campaign</h4>
                <p className="text-sm text-blue-700 mt-1">Your campaign is ready to publish. Please review the details below.</p>
            </div>
          </div>
      )}
      
      {readOnly && (
          <div className="mb-4">
              <h1 className="text-2xl font-normal text-gray-800">{data.campaignName || 'Untitled Campaign'}</h1>
              <p className="text-sm text-gray-500">Campaign details</p>
          </div>
      )}

      <Section 
        title="Campaign Settings" 
        onEdit={(!readOnly && goToStep) ? () => goToStep(0) : undefined}
      >
        <div className="grid grid-cols-3 gap-4">
             <span className="text-gray-500">Campaign Name</span>
             <span className="col-span-2 font-medium">{data.campaignName || 'Untitled Campaign'}</span>

             <span className="text-gray-500">Goal</span>
             <span className="col-span-2">{data.goal || 'None'}</span>

             <span className="text-gray-500">Network</span>
             <span className="col-span-2">
                {data.networks.search && 'Google Search Network'}
                {data.networks.search && data.networks.display && ', '}
                {data.networks.display && 'Google Display Network'}
             </span>

             <span className="text-gray-500">Locations</span>
             <div className="col-span-2 space-y-1">
                 <div>Target: {data.locations.join(', ')}</div>
                 {data.excludedLocations?.length > 0 && (
                     <div className="text-red-600">Excluded: {data.excludedLocations.join(', ')}</div>
                 )}
             </div>
             
             <span className="text-gray-500">Languages</span>
             <span className="col-span-2">{data.languages.join(', ')}</span>

             <span className="text-gray-500">Budget</span>
             <span className="col-span-2 font-medium">${data.budget}/day</span>

             <span className="text-gray-500">Bidding</span>
             <span className="col-span-2">{data.biddingStrategy}</span>
             
             <span className="text-gray-500">Status</span>
             <span className="col-span-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${data.status === 'Enabled' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {data.status}
                </span>
             </span>
        </div>
      </Section>
      
      {(data.negativeKeywords?.length > 0 || data.excludedAudiences?.length > 0) && (
        <Section 
            title="Exclusions" 
            onEdit={(!readOnly && goToStep) ? () => goToStep(0) : undefined}
        >
            <div className="grid grid-cols-3 gap-4">
                {data.negativeKeywords?.length > 0 && (
                    <>
                        <span className="text-gray-500">Negative Keywords</span>
                        <div className="col-span-2 flex flex-wrap gap-1">
                            {data.negativeKeywords.map((k, i) => (
                                <span key={i} className="bg-gray-100 px-2 py-0.5 rounded text-xs">{k}</span>
                            ))}
                        </div>
                    </>
                )}
                
                {data.excludedAudiences?.length > 0 && (
                    <>
                        <span className="text-gray-500">Excluded Audiences</span>
                        <div className="col-span-2 flex flex-wrap gap-1">
                            {data.excludedAudiences.map((a, i) => (
                                <span key={i} className="bg-gray-100 px-2 py-0.5 rounded text-xs">{a}</span>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </Section>
      )}

      <Section 
        title="Keywords" 
        onEdit={(!readOnly && goToStep) ? () => goToStep(1) : undefined}
      >
        <div className="flex flex-wrap gap-2">
            {data.adGroups[0].keywords.slice(0, 10).map((k, i) => (
                <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{k}</span>
            ))}
            {data.adGroups[0].keywords.length > 10 && (
                <span className="text-gray-500 text-xs py-1">+{data.adGroups[0].keywords.length - 10} more</span>
            )}
            {data.adGroups[0].keywords.length === 0 && <span className="text-gray-400 italic">No keywords added</span>}
        </div>
      </Section>

      <Section 
        title="Ads" 
        onEdit={(!readOnly && goToStep) ? () => goToStep(2) : undefined}
      >
         <div className="flex items-center gap-4">
             <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-gray-400">
                Ad
             </div>
             <div>
                 <p className="font-medium text-blue-600 truncate max-w-md">{data.ads[0].headlines[0]} | {data.ads[0].headlines[1]}</p>
                 <p className="text-gray-500 text-xs truncate max-w-md">{data.ads[0].descriptions[0]}</p>
             </div>
         </div>
      </Section>
    </div>
  );
};

export default Review;