import React, { useState } from 'react';
import { useStore } from './store';

export default function CreateAdSet() {
  const view = useStore((state) => state.view);
  const setView = useStore((state) => state.setView);
  const addAdSet = useStore((state) => state.addAdSet);
  const updateAdSet = useStore((state) => state.updateAdSet);

  const adSets = useStore((state) => state.adSets);
  const activeCampaignId = useStore((state) => state.activeCampaignId);
  const activeAdSetId = useStore((state) => state.activeAdSetId);
  const campaigns = useStore((state) => state.campaigns);

  const isEditing = view === 'edit_adset';
  const existingData = isEditing
    ? adSets.find((as) => as.id === activeAdSetId)
    : null;

  // If editing, the parent is the existing campaignId. Otherwise, it's the activeCampaignId from the wizard.
  const parentCampaignId = isEditing
    ? existingData?.campaignId
    : activeCampaignId;
  const parentCampaign = campaigns.find((c) => c.id === parentCampaignId);

  const [formData, setFormData] = useState({
    name: existingData?.name || 'Broad Audience - Cold',
    funnelStage:
      existingData?.funnelStage || ('COLD' as 'COLD' | 'WARM' | 'RETARGETING'),
    budget: existingData?.budget || 2000,
    location: existingData?.location || 'PK_BROAD',
    age: existingData?.age || '18-65',
    interests: existingData?.interests || 'NONE',
  });

  const handleSave = () => {
    if (isEditing && activeAdSetId) {
      updateAdSet(activeAdSetId, formData);
      setView('dashboard');
    } else {
      const newAdSet = {
        id: 'adset_' + Date.now(),
        campaignId: parentCampaignId!,
        status: 'ACTIVE' as const,
        ...formData,
        metrics: {
          spend: 0,
          impressions: 0,
          reach: 0,
          linkClicks: 0,
          messages: 0,
          purchases: 0,
          revenue: 0,
        },
      };
      addAdSet(newAdSet);
      setView('create_ad');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow-lg border-t-4 border-blue-600 animate-fade-in">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {isEditing ? 'Edit Ad Set' : 'Step 2: Ad Set (Audience & Targeting)'}
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Campaign: {parentCampaign?.name}
        </p>
      </div>

      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-sm font-bold mb-2 text-gray-700">
            Ad Set Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="bg-gray-50 p-6 rounded border">
          <label className="block text-sm font-bold mb-2 text-gray-700">
            Audience Strategy
          </label>
          <select
            value={formData.funnelStage}
            onChange={(e) =>
              setFormData({ ...formData, funnelStage: e.target.value as any })
            }
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white mb-4"
          >
            <option value="COLD">
              Cold (Prospecting - Never heard of you)
            </option>
            <option value="WARM">
              Warm (Engaged with IG/FB, Watched Video)
            </option>
            <option value="RETARGETING">
              Retargeting (Website Visitors, Add to Cart)
            </option>
          </select>

          {parentCampaign?.budgetType === 'ABO' ? (
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-700">
                Daily Ad Set Budget (PKR)
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: Number(e.target.value) })
                }
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          ) : (
            <div className="bg-blue-50 text-blue-800 p-3 rounded text-sm border border-blue-200">
              🔒 <strong>Budget is locked.</strong> You selected CBO at the
              campaign level.
            </div>
          )}
        </div>

        <div className="bg-gray-50 p-6 rounded border">
          <h4 className="font-bold text-gray-800 mb-4 border-b pb-2">
            Audience Definition
          </h4>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-700">
                Location
              </label>
              <select
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                className="w-full p-3 border border-gray-300 rounded outline-none bg-white"
              >
                <option value="PK_BROAD">All Pakistan</option>
                <option value="PK_TIER_1">Tier 1 (KHI, LHR, ISB)</option>
                <option value="PK_TIER_2">Tier 2 Cities</option>
                <option value="KARACHI">Karachi Only</option>
                <option value="LAHORE">Lahore Only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-700">
                Age Range
              </label>
              <select
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
                className="w-full p-3 border border-gray-300 rounded outline-none bg-white"
              >
                <option value="18-65">18-65+ (Broad)</option>
                <option value="18-24">18-24</option>
                <option value="25-34">25-34</option>
                <option value="35-50">35-50</option>
              </select>
            </div>
          </div>

          <label className="block text-sm font-bold mb-2 text-gray-700">
            Interests / Demographics
          </label>
          <select
            value={formData.interests}
            onChange={(e) =>
              setFormData({ ...formData, interests: e.target.value })
            }
            className="w-full p-3 border border-gray-300 rounded outline-none bg-white"
          >
            <option value="NONE">Advantage+ Broad (No restrictions)</option>
            <option value="FASHION">Fashion & Apparel</option>
            <option value="BEAUTY">Health & Beauty</option>
            <option value="TECH">Technology & Gadgets</option>
            <option value="LUXURY">Luxury Goods</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between pt-4 border-t">
        <button
          onClick={() => setView('dashboard')}
          className="px-6 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold rounded transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 font-bold rounded shadow transition"
        >
          {isEditing ? 'Save Changes' : 'Save & Continue to Ad'}
        </button>
      </div>
    </div>
  );
}
