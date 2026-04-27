import React, { useState } from 'react';
import { useStore, CREATIVE_LIBRARY } from './store';

export default function CreateAd() {
  const view = useStore((state) => state.view);
  const setView = useStore((state) => state.setView);
  const addAd = useStore((state) => state.addAd);
  const updateAd = useStore((state) => state.updateAd);

  const ads = useStore((state) => state.ads);
  const activeAdId = useStore((state) => state.activeAdId);
  const activeAdSetId = useStore((state) => state.activeAdSetId);
  const adSets = useStore((state) => state.adSets);

  const isEditing = view === 'edit_ad';
  const existingData = isEditing ? ads.find((a) => a.id === activeAdId) : null;

  const parentAdSetId = isEditing ? existingData?.adSetId : activeAdSetId;
  const parentAdSet = adSets.find((as) => as.id === parentAdSetId);

  const [formData, setFormData] = useState({
    name: existingData?.name || 'Ad 1 - Primary Creative',
    creativeId: existingData?.creativeId || CREATIVE_LIBRARY[0].id,
  });

  const handleSave = () => {
    if (isEditing && activeAdId) {
      updateAd(activeAdId, formData);
      setView('dashboard');
    } else {
      const newAd = {
        id: 'ad_' + Date.now(),
        adSetId: parentAdSetId!,
        status: 'ACTIVE' as const,
        ...formData,
      };
      addAd(newAd);
      setView('dashboard');
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded shadow-lg border-t-4 border-blue-600 animate-fade-in">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {isEditing ? 'Edit Ad' : 'Step 3: Ad Level (Creative)'}
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Ad Set: {parentAdSet?.name}
        </p>
      </div>

      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-sm font-bold mb-2 text-gray-700">
            Ad Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <h4 className="font-bold text-gray-800 mb-2">The Creative Library</h4>
          <p className="text-sm text-gray-600 mb-4">
            Select the ad creative format you want to run.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto p-2 border rounded bg-gray-50">
            {CREATIVE_LIBRARY.map((creative) => (
              <div
                key={creative.id}
                onClick={() =>
                  setFormData({ ...formData, creativeId: creative.id })
                }
                className={`p-4 border-2 rounded cursor-pointer transition ${
                  formData.creativeId === creative.id
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="font-bold text-gray-800">{creative.name}</div>
                <div className="text-xs mt-2 flex items-center gap-1">
                  <span className="text-gray-500">Best for:</span>
                  <span
                    className={`px-2 py-0.5 rounded font-semibold text-[10px] ${
                      creative.bestFor === 'AWARENESS'
                        ? 'bg-purple-100 text-purple-700'
                        : creative.bestFor === 'TRAFFIC'
                        ? 'bg-orange-100 text-orange-700'
                        : creative.bestFor === 'RETARGETING'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {creative.bestFor}
                  </span>
                </div>
              </div>
            ))}
          </div>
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
          className="px-6 py-2 bg-green-500 text-white hover:bg-green-600 font-bold rounded shadow transition"
        >
          {isEditing ? 'Save Changes' : 'Publish'}
        </button>
      </div>
    </div>
  );
}
