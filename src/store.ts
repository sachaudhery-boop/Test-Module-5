import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const CREATIVE_LIBRARY = [
  { id: 'c1', name: 'UGC Unboxing Video', bestFor: 'TRAFFIC', powerScore: 8 },
  {
    id: 'c2',
    name: 'High-End Cinematic B-Roll',
    bestFor: 'AWARENESS',
    powerScore: 7,
  },
  {
    id: 'c3',
    name: 'Static Image (Meme Style)',
    bestFor: 'TRAFFIC',
    powerScore: 9,
  },
  {
    id: 'c4',
    name: 'Founder "My Story" Video',
    bestFor: 'SALES',
    powerScore: 8,
  },
  {
    id: 'c5',
    name: 'Customer Testimonial Mashup',
    bestFor: 'SALES',
    powerScore: 9,
  },
  {
    id: 'c6',
    name: 'Product Demo / How-It-Works',
    bestFor: 'TRAFFIC',
    powerScore: 8,
  },
  {
    id: 'c7',
    name: 'Static Image (Features/Benefits)',
    bestFor: 'SALES',
    powerScore: 6,
  },
  {
    id: 'c8',
    name: 'Before & After (Policy Risk!)',
    bestFor: 'TRAFFIC',
    powerScore: 5,
  },
  {
    id: 'c9',
    name: 'Carousel (Product Catalog)',
    bestFor: 'SALES',
    powerScore: 8,
  },
  {
    id: 'c10',
    name: 'Giveaway / Contest Graphic',
    bestFor: 'AWARENESS',
    powerScore: 9,
  },
  {
    id: 'c11',
    name: 'Urgency / Flash Sale Graphic',
    bestFor: 'RETARGETING',
    powerScore: 10,
  },
  {
    id: 'c12',
    name: 'Long-form Copy (Storytelling)',
    bestFor: 'SALES',
    powerScore: 7,
  },
  {
    id: 'c13',
    name: 'Short Punchy Text (Mystery)',
    bestFor: 'TRAFFIC',
    powerScore: 7,
  },
  {
    id: 'c14',
    name: 'AI-Generated Avatar Video',
    bestFor: 'AWARENESS',
    powerScore: 4,
  },
];

export interface Campaign {
  id: string;
  name: string;
  objective: 'AWARENESS' | 'TRAFFIC' | 'SALES';
  budgetType: 'CBO' | 'ABO';
  campaignBudget: number;
  status: 'ACTIVE' | 'PAUSED';
}

export interface AdSetMetrics {
  spend: number;
  impressions: number;
  reach: number;
  linkClicks: number;
  messages: number;
  purchases: number;
  revenue: number;
}

export interface AdSet {
  id: string;
  campaignId: string;
  name: string;
  budget: number;
  funnelStage: 'COLD' | 'WARM' | 'RETARGETING';
  location: string;
  age: string;
  interests: string;
  status: 'ACTIVE' | 'PAUSED';
  metrics: AdSetMetrics;
}

export interface Ad {
  id: string;
  adSetId: string;
  name: string;
  creativeId: string;
  status: 'ACTIVE' | 'PAUSED';
}

interface AppState {
  view:
    | 'dashboard'
    | 'create_campaign'
    | 'create_adset'
    | 'create_ad'
    | 'edit_campaign'
    | 'edit_adset'
    | 'edit_ad';
  activeCampaignId: string | null;
  activeAdSetId: string | null;
  activeAdId: string | null;

  campaigns: Campaign[];
  adSets: AdSet[];
  ads: Ad[];

  setView: (view: any) => void;
  setActiveCampaignId: (id: string | null) => void;
  setActiveAdSetId: (id: string | null) => void;
  setActiveAdId: (id: string | null) => void;

  addCampaign: (campaign: Campaign) => void;
  addAdSet: (adSet: AdSet) => void;
  addAd: (ad: Ad) => void;

  updateCampaign: (id: string, updatedData: Partial<Campaign>) => void;
  updateAdSet: (id: string, updatedData: Partial<AdSet>) => void;
  updateAd: (id: string, updatedData: Partial<Ad>) => void;

  deleteCampaign: (id: string) => void;
  deleteAdSet: (id: string) => void;
  deleteAd: (id: string) => void;

  simulateHour: () => void; // THE NEW MATH ENGINE TRIGGER
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      view: 'dashboard',
      activeCampaignId: null,
      activeAdSetId: null,
      activeAdId: null,

      campaigns: [],
      adSets: [],
      ads: [],

      setView: (view) => set({ view }),
      setActiveCampaignId: (id) => set({ activeCampaignId: id }),
      setActiveAdSetId: (id) => set({ activeAdSetId: id }),
      setActiveAdId: (id) => set({ activeAdId: id }),

      addCampaign: (campaign) =>
        set((state) => {
          state.activeCampaignId = campaign.id;
          return { campaigns: [...state.campaigns, campaign] };
        }),
      addAdSet: (adSet) =>
        set((state) => {
          state.activeAdSetId = adSet.id;
          return { adSets: [...state.adSets, adSet] };
        }),
      addAd: (ad) => set((state) => ({ ads: [...state.ads, ad] })),

      updateCampaign: (id, updatedData) =>
        set((state) => ({
          campaigns: state.campaigns.map((c) =>
            c.id === id ? { ...c, ...updatedData } : c
          ),
        })),
      updateAdSet: (id, updatedData) =>
        set((state) => ({
          adSets: state.adSets.map((as) =>
            as.id === id ? { ...as, ...updatedData } : as
          ),
        })),
      updateAd: (id, updatedData) =>
        set((state) => ({
          ads: state.ads.map((a) =>
            a.id === id ? { ...a, ...updatedData } : a
          ),
        })),

      deleteCampaign: (id) =>
        set((state) => ({
          campaigns: state.campaigns.filter((c) => c.id !== id),
          adSets: state.adSets.filter((as) => as.campaignId !== id),
          ads: state.ads.filter((a) => {
            const parentAdSet = state.adSets.find((as) => as.id === a.adSetId);
            return parentAdSet?.campaignId !== id;
          }),
        })),
      deleteAdSet: (id) =>
        set((state) => ({
          adSets: state.adSets.filter((as) => as.id !== id),
          ads: state.ads.filter((a) => a.adSetId !== id),
        })),
      deleteAd: (id) =>
        set((state) => ({
          ads: state.ads.filter((a) => a.id !== id),
        })),

      // --- THE MATH ENGINE ---
      simulateHour: () =>
        set((state) => {
          const newAdSets = state.adSets.map((adSet) => {
            if (adSet.status !== 'ACTIVE') return adSet;

            const parentCampaign = state.campaigns.find(
              (c) => c.id === adSet.campaignId
            );
            if (!parentCampaign || parentCampaign.status !== 'ACTIVE')
              return adSet;

            // 1. Calculate Hourly Spend based on CBO vs ABO
            let hourlyBudget = 0;
            if (parentCampaign.budgetType === 'ABO') {
              hourlyBudget = adSet.budget / 24;
            } else {
              // CBO: Split campaign budget among active ad sets
              const activeSiblingAdSets = state.adSets.filter(
                (a) =>
                  a.campaignId === parentCampaign.id && a.status === 'ACTIVE'
              );
              if (activeSiblingAdSets.length > 0) {
                hourlyBudget =
                  parentCampaign.campaignBudget /
                  activeSiblingAdSets.length /
                  24;
              }
            }

            if (hourlyBudget <= 0) return adSet;

            // 2. Check if there are active ads (No ads = no delivery!)
            const activeAds = state.ads.filter(
              (a) => a.adSetId === adSet.id && a.status === 'ACTIVE'
            );
            if (activeAds.length === 0) return adSet;

            // Calculate average "Power Score" from the ads in this ad set
            let totalPowerScore = 0;
            activeAds.forEach((ad) => {
              const creative = CREATIVE_LIBRARY.find(
                (c) => c.id === ad.creativeId
              );
              totalPowerScore += creative ? creative.powerScore : 5;
            });
            const avgPowerScore = totalPowerScore / activeAds.length;

            // --- CORE META ADS MATH ---

            // A. CPM (Cost Per 1000 Impressions)
            let cpm = 150; // Base Broad CPM in PKR
            if (
              adSet.location === 'PK_TIER_1' ||
              adSet.location === 'KARACHI' ||
              adSet.location === 'LAHORE'
            )
              cpm += 100;
            if (adSet.interests === 'LUXURY' || adSet.interests === 'B2B')
              cpm += 150;
            if (parentCampaign.objective === 'SALES') cpm += 80;

            const impressionsThisHour = Math.floor((hourlyBudget / cpm) * 1000);

            // B. CTR (Click-Through Rate)
            let ctr = 0.01; // 1% Base
            ctr += avgPowerScore * 0.002; // Better creative = higher CTR
            if (parentCampaign.objective === 'TRAFFIC') ctr += 0.008;

            const clicksThisHour = Math.floor(impressionsThisHour * ctr);

            // C. CVR (Conversion Rate)
            let cvr = 0.005; // 0.5% Base
            if (parentCampaign.objective === 'SALES') cvr += 0.015; // Sales optimizes for buyers
            if (adSet.funnelStage === 'RETARGETING') cvr += 0.03; // Retargeting is much higher
            if (adSet.funnelStage === 'WARM') cvr += 0.01;

            // Calculate purchases (Adding a fractional chance so small budgets still get occasional sales)
            const fractionalPurchases = (clicksThisHour * cvr) % 1;
            const actualPurchasesThisHour =
              Math.floor(clicksThisHour * cvr) +
              (Math.random() < fractionalPurchases ? 1 : 0);

            // Assume Average Order Value is 2500 PKR
            const revenueThisHour = actualPurchasesThisHour * 2500;

            // Apply updates
            const m = adSet.metrics;
            return {
              ...adSet,
              metrics: {
                spend: m.spend + hourlyBudget,
                impressions: m.impressions + impressionsThisHour,
                reach: m.reach + Math.floor(impressionsThisHour * 0.8), // Reach is roughly 80% of impressions
                linkClicks: m.linkClicks + clicksThisHour,
                messages: m.messages + Math.floor(clicksThisHour * 0.1), // Assume 10% of clicks turn into messages
                purchases: m.purchases + actualPurchasesThisHour,
                revenue: m.revenue + revenueThisHour,
              },
            };
          });

          return { adSets: newAdSets };
        }),
    }),
    {
      name: 'meta-ads-storage',
    }
  )
);
