
export enum CampaignGoal {
  SALES = 'Sales',
  LEADS = 'Leads',
  WEBSITE_TRAFFIC = 'Website Traffic',
  BRAND_AWARENESS = 'Brand Awareness',
  APP_PROMOTION = 'App Promotion',
  WITHOUT_GUIDANCE = 'Create a campaign without guidance',
}

export enum CampaignType {
  SEARCH = 'Search',
  DISPLAY = 'Display',
  PERFORMANCE_MAX = 'Performance Max',
}

export enum BiddingStrategy {
  MAXIMIZE_CLICKS = 'Maximize Clicks',
  MAXIMIZE_CONVERSIONS = 'Maximize Conversions',
  TARGET_CPA = 'Target CPA',
  TARGET_ROAS = 'Target ROAS',
}

export enum CampaignStep {
  CAMPAIGN_SETTINGS = 0,
  AD_GROUP_SETTINGS = 1,
  AD_CREATION = 2,
  REVIEW = 3,
}

export interface AdGroup {
  id: string;
  name: string;
  keywords: string[];
  url?: string; // For scanning
}

export interface Ad {
  headlines: string[]; // Up to 15
  descriptions: string[]; // Up to 4
  finalUrl: string;
  displayPath1: string;
  displayPath2: string;
}

export interface CampaignData {
  id: string;
  status: 'Enabled' | 'Paused' | 'Draft';
  createdAt: string;
  accountName: string;
  campaignName: string;
  goal: CampaignGoal | null;
  campaignType: CampaignType;
  budget: number;
  biddingStrategy: BiddingStrategy;
  locations: string[];
  locationOptions: {
    target: 'presence_interest' | 'presence' | 'search_interest';
    exclude: 'presence';
  };
  excludedLocations: string[];
  languages: string[];
  networks: {
    search: boolean;
    display: boolean;
  };
  negativeKeywords: string[];
  excludedAudiences: string[];
  adGroups: AdGroup[];
  ads: Ad[];
}

export const createInitialCampaignData = (): CampaignData => ({
  id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2),
  status: 'Draft',
  createdAt: new Date().toISOString(),
  accountName: 'Demo Account (123-456-7890)',
  campaignName: '',
  goal: null,
  campaignType: CampaignType.SEARCH,
  budget: 0,
  biddingStrategy: BiddingStrategy.MAXIMIZE_CLICKS,
  locations: ['United States'],
  locationOptions: {
    target: 'presence_interest',
    exclude: 'presence'
  },
  excludedLocations: [],
  languages: ['English'],
  networks: { search: true, display: false },
  negativeKeywords: [],
  excludedAudiences: [],
  adGroups: [
    {
      id: 'ag-1',
      name: 'Ad Group 1',
      keywords: [],
      url: ''
    }
  ],
  ads: [
    {
      headlines: ['', '', ''],
      descriptions: ['', ''],
      finalUrl: '',
      displayPath1: '',
      displayPath2: ''
    }
  ]
});

export const INITIAL_CAMPAIGN_DATA = createInitialCampaignData();
