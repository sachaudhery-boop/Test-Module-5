import React, { useState } from 'react';
import { useStore } from './store';

export default function CreateCampaign() {
  const view = useStore((state) => state.view);
  const setView = useStore((state) => state.setView);
  const addCampaign = useStore((state) => state.addCampaign);
  const updateCampaign = useStore((state) => state.updateCampaign);
  const campaigns = useStore((state) => state.campaigns);
  const activeCampaignId = useStore((state) => state.activeCampaignId);

  const isEditing = view === 'edit_campaign';
  const existingData = isEditing
    ? campaigns.find((c) => c.id === activeCampaignId)
    : null;

  const [formData, setFormData] = useState({
    name: existingData?.name || 'Winter Collection 2026',
    objective:
      existingData?.objective || ('SALES' as 'AWARENESS' | 'TRAFFIC' | 'SALES'),
    budgetType: existingData?.budgetType || ('CBO' as 'CBO' | 'ABO'),
    campaignBudget: existingData?.campaignBudget || 5000,
  });

  const handleSave = () => {
    if (isEditing && activeCampaignId) {
      updateCampaign(activeCampaignId, formData);
      setView('dashboard');
    } else {
      const newCampaign = {
        id: 'camp_' + Date.now(),
        status: 'ACTIVE' as const,
        ...formData,
      };
      addCampaign(newCampaign);
      setView('create_adset');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow-lg border-t-4 border-blue-600 animate-fade-in">
      <div className="mb-8 border-b pb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">
          {isEditing ? 'Edit Campaign' : 'Step 1: Campaign Strategy'}
        </h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
          CAMPAIGN CREATION
        </span>
      </div>

      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-sm font-bold mb-2 text-gray-700">
            Campaign Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-bold mb-2 text-gray-700">
            Objective
          </label>
          <select
            value={formData.objective}
            onChange={(e) =>
              setFormData({ ...formData, objective: e.target.value as any })
            }
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="AWARENESS">
              Awareness (Top of Funnel - Cheap reach, no intent)
            </option>
            <option value="TRAFFIC">
              Traffic (Middle of Funnel - Link clicks, moderate intent)
            </option>
            <option value="SALES">
              Sales (Bottom of Funnel - Expensive, high purchase intent)
            </option>
          </select>
        </div>

        <div className="bg-gray-50 p-6 rounded border">
          <label className="block text-sm font-bold mb-2 text-gray-700">
            Budget Strategy
          </label>
          <div className="flex gap-4 mb-4">
            <label
              className={`flex-1 p-4 border rounded cursor-pointer transition ${
                formData.budgetType === 'CBO'
                  ? 'bg-blue-50 border-blue-500'
                  : 'bg-white'
              }`}
            >
              <input
                type="radio"
                name="budgetType"
                value="CBO"
                checked={formData.budgetType === 'CBO'}
                onChange={() => setFormData({ ...formData, budgetType: 'CBO' })}
                className="mr-2"
              />
              <strong>CBO</strong> (Algorithm distributes budget)
            </label>
            <label
              className={`flex-1 p-4 border rounded cursor-pointer transition ${
                formData.budgetType === 'ABO'
                  ? 'bg-blue-50 border-blue-500'
                  : 'bg-white'
              }`}
            >
              <input
                type="radio"
                name="budgetType"
                value="ABO"
                checked={formData.budgetType === 'ABO'}
                onChange={() => setFormData({ ...formData, budgetType: 'ABO' })}
                className="mr-2"
              />
              <strong>ABO</strong> (You control Ad Set budgets)
            </label>
          </div>

          {formData.budgetType === 'CBO' && (
            <div className="animate-fade-in">
              <label className="block text-sm font-bold mb-2 text-gray-700">
                Daily Campaign Budget (PKR)
              </label>
              <input
                type="number"
                value={formData.campaignBudget}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    campaignBudget: Number(e.target.value),
                  })
                }
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          )}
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
          {isEditing ? 'Save Changes' : 'Save & Continue to Ad Set'}
        </button>
      </div>
    </div>
  );
}
