import React, { useState } from 'react';
import { Header, Sidebar } from './components/ui/Layout';
import { Dashboard } from './components/Dashboard';
import CampaignSettings from './components/Steps/CampaignSettings';
import AdGroupSettings from './components/Steps/AdGroupSettings';
import AdCreation from './components/Steps/AdCreation';
import Review from './components/Steps/Review';
import { CampaignData, CampaignStep, createInitialCampaignData } from './types';
import { ChevronRight, Check } from 'lucide-react';

type ViewMode = 'DASHBOARD' | 'WIZARD' | 'DETAILS';

const App: React.FC = () => {
  // Navigation State
  const [view, setView] = useState<ViewMode>('DASHBOARD');
  const [activeSidebarItem, setActiveSidebarItem] = useState('Overview');

  // Campaign Management State
  const [campaigns, setCampaigns] = useState<CampaignData[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignData | null>(null);

  // Wizard State
  const [currentStep, setCurrentStep] = useState<CampaignStep>(CampaignStep.CAMPAIGN_SETTINGS);
  const [wizardData, setWizardData] = useState<CampaignData>(createInitialCampaignData());

  const updateWizardData = (newData: Partial<CampaignData>) => {
    setWizardData((prev) => ({ ...prev, ...newData }));
  };

  const steps = [
    { id: CampaignStep.CAMPAIGN_SETTINGS, label: 'Campaign settings' },
    { id: CampaignStep.AD_GROUP_SETTINGS, label: 'Keywords' },
    { id: CampaignStep.AD_CREATION, label: 'Ads' },
    { id: CampaignStep.REVIEW, label: 'Review' },
  ];

  // Actions
  const handleStartNewCampaign = () => {
      setWizardData(createInitialCampaignData());
      setCurrentStep(CampaignStep.CAMPAIGN_SETTINGS);
      setView('WIZARD');
      setActiveSidebarItem('Campaigns');
  };

  const handlePublish = () => {
    // Save campaign
    const newCampaign: CampaignData = {
        ...wizardData,
        status: 'Enabled'
    };
    setCampaigns(prev => [...prev, newCampaign]);
    
    // Switch to dashboard
    setView('DASHBOARD');
    setActiveSidebarItem('Campaigns');
  };

  const handleUpdateCampaigns = (ids: string[], updates: Partial<CampaignData>) => {
    setCampaigns(prev => prev.map(c => ids.includes(c.id) ? { ...c, ...updates } : c));
  };

  const handleDeleteCampaigns = (ids: string[]) => {
    setCampaigns(prev => prev.filter(c => !ids.includes(c.id)));
  };

  const handleViewCampaign = (campaign: CampaignData) => {
      setSelectedCampaign(campaign);
      setView('DETAILS');
  };

  const handleSidebarNav = (itemLabel: string) => {
      setActiveSidebarItem(itemLabel);
      if (itemLabel === 'Campaigns' || itemLabel === 'Overview') {
          setView('DASHBOARD');
      }
  };

  const handleWizardNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
        handlePublish();
    }
  };

  const handleWizardBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    } else {
        // Cancel wizard
        setView('DASHBOARD');
    }
  };

  const renderWizardStep = () => {
    switch (currentStep) {
      case CampaignStep.CAMPAIGN_SETTINGS:
        return <CampaignSettings data={wizardData} updateData={updateWizardData} />;
      case CampaignStep.AD_GROUP_SETTINGS:
        return <AdGroupSettings data={wizardData} updateData={updateWizardData} />;
      case CampaignStep.AD_CREATION:
        return <AdCreation data={wizardData} updateData={updateWizardData} />;
      case CampaignStep.REVIEW:
        return <Review data={wizardData} goToStep={setCurrentStep} />;
      default:
        return <div>Unknown step</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Header />
      
      <div className="flex flex-1 pt-16">
        <Sidebar currentView={activeSidebarItem} onNavigate={handleSidebarNav} />
        
        <main className="flex-1 lg:ml-60 p-6 lg:p-8 max-w-7xl mx-auto w-full">
            
            {/* View: DASHBOARD */}
            {view === 'DASHBOARD' && (
                <Dashboard 
                    campaigns={campaigns} 
                    onCreateNew={handleStartNewCampaign}
                    onViewCampaign={handleViewCampaign}
                    onUpdateCampaigns={handleUpdateCampaigns}
                    onDeleteCampaigns={handleDeleteCampaigns}
                />
            )}

            {/* View: CAMPAIGN DETAILS (Read Only) */}
            {view === 'DETAILS' && selectedCampaign && (
                <div className="space-y-6">
                    <button onClick={() => setView('DASHBOARD')} className="text-sm text-gray-500 hover:text-gray-800 flex items-center gap-1">
                        &larr; Back to Campaigns
                    </button>
                    <Review data={selectedCampaign} readOnly={true} />
                </div>
            )}

            {/* View: WIZARD */}
            {view === 'WIZARD' && (
                <>
                    {/* Breadcrumbs / Stepper */}
                    <div className="mb-8">
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={() => setView('DASHBOARD')}>All campaigns</span>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-gray-900 font-medium">New campaign</span>
                        </div>
                        
                        <div className="relative">
                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                                <div style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600 transition-all duration-500"></div>
                            </div>
                            <div className="flex justify-between text-sm font-medium">
                                {steps.map((step, idx) => (
                                    <div 
                                        key={step.id}
                                        className={`flex items-center gap-2 cursor-pointer ${currentStep === step.id ? 'text-blue-700' : currentStep > step.id ? 'text-green-600' : 'text-gray-400'}`}
                                        onClick={() => {
                                            if(currentStep > step.id) setCurrentStep(step.id);
                                        }}
                                    >
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border ${
                                            currentStep === step.id ? 'border-blue-600 bg-blue-50' : 
                                            currentStep > step.id ? 'border-green-600 bg-green-50' : 'border-gray-300'
                                        }`}>
                                            {currentStep > step.id ? <Check className="w-3 h-3" /> : idx + 1}
                                        </div>
                                        <span className="hidden sm:inline">{step.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="mb-24">
                        {renderWizardStep()}
                    </div>

                    {/* Footer Actions */}
                    <div className="fixed bottom-0 left-0 right-0 lg:left-60 bg-white border-t border-gray-200 p-4 flex items-center justify-between z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                        <button 
                            onClick={handleWizardBack}
                            className="px-4 py-2 text-sm font-medium rounded text-gray-700 hover:bg-gray-100"
                        >
                            {currentStep === 0 ? 'Cancel' : 'Back'}
                        </button>
                        <div className="flex space-x-3">
                            <button className="px-4 py-2 text-sm font-medium rounded text-gray-600 hover:text-gray-900">
                                Save for later
                            </button>
                            <button 
                                onClick={handleWizardNext}
                                className="px-6 py-2 text-sm font-medium rounded bg-blue-600 text-white hover:bg-blue-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                {currentStep === CampaignStep.REVIEW ? 'Publish Campaign' : 'Next'}
                            </button>
                        </div>
                    </div>
                </>
            )}

        </main>
      </div>
    </div>
  );
};

export default App;