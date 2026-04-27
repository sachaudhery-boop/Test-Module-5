import React from 'react';
import { useStore } from './store';

export default function Dashboard() {
  const campaigns = useStore((state) => state.campaigns);
  const adSets = useStore((state) => state.adSets);
  const ads = useStore((state) => state.ads);

  const setView = useStore((state) => state.setView);
  const setActiveCampaignId = useStore((state) => state.setActiveCampaignId);
  const setActiveAdSetId = useStore((state) => state.setActiveAdSetId);
  const setActiveAdId = useStore((state) => state.setActiveAdId);

  const deleteCampaign = useStore((state) => state.deleteCampaign);
  const deleteAdSet = useStore((state) => state.deleteAdSet);
  const deleteAd = useStore((state) => state.deleteAd);

  if (campaigns.length === 0) {
    return (
      <div className="bg-white rounded shadow p-10 text-center text-gray-500 border-t-4 border-blue-600">
        No active campaigns. Click "+ Create" to begin.
      </div>
    );
  }

  return (
    <div className="bg-white rounded shadow overflow-hidden border-t-4 border-blue-600 animate-fade-in">
      {campaigns.map((campaign) => (
        <div
          key={campaign.id}
          className="border-b-4 border-gray-300 last:border-b-0"
        >
          {/* Campaign Row */}
          <div className="bg-gray-200 p-4 flex justify-between items-center border-b border-gray-300">
            <div>
              <span className="px-2 py-1 bg-blue-700 text-white text-xs font-bold rounded mr-3 shadow-sm">
                CAMPAIGN
              </span>
              <span className="font-bold text-lg text-gray-900">
                {campaign.name}
              </span>
              <span className="text-sm text-gray-600 ml-4 border-l border-gray-400 pl-4">
                Objective:{' '}
                <span className="font-semibold">{campaign.objective}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="font-bold text-gray-700 bg-white px-3 py-1 rounded shadow-sm border mr-2">
                {campaign.budgetType === 'CBO'
                  ? `CBO Budget: Rs. ${campaign.campaignBudget}/day`
                  : 'ABO'}
              </div>
              <button
                onClick={() => {
                  setActiveCampaignId(campaign.id);
                  setView('edit_campaign');
                }}
                className="text-xs text-blue-600 hover:text-blue-800 font-bold px-2 py-1 transition"
              >
                Edit
              </button>
              <button
                onClick={() => deleteCampaign(campaign.id)}
                className="text-xs text-red-500 hover:text-red-700 font-bold px-2 py-1 transition"
              >
                Delete
              </button>
              <div className="w-px h-4 bg-gray-400 mx-1"></div>
              <button
                onClick={() => {
                  setActiveCampaignId(campaign.id);
                  setView('create_adset');
                }}
                className="text-xs bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1.5 rounded font-bold transition border border-green-300"
              >
                + Ad Set
              </button>
            </div>
          </div>

          {/* Ad Sets */}
          <div className="bg-white">
            {adSets
              .filter((as) => as.campaignId === campaign.id)
              .map((adSet) => {
                const m = adSet.metrics || {
                  spend: 0,
                  impressions: 0,
                  reach: 0,
                  linkClicks: 0,
                  messages: 0,
                  purchases: 0,
                  revenue: 0,
                };
                const frequency =
                  m.reach > 0 ? (m.impressions / m.reach).toFixed(2) : '0.00';
                const ctr =
                  m.impressions > 0
                    ? ((m.linkClicks / m.impressions) * 100).toFixed(2)
                    : '0.00';
                const roas =
                  m.spend > 0 ? (m.revenue / m.spend).toFixed(2) : '0.00';

                return (
                  <div
                    key={adSet.id}
                    className="pl-6 pr-6 py-4 border-b border-gray-200 last:border-b-0 block"
                  >
                    {/* Ad Set Header */}
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center">
                        <span className="text-gray-400 mr-2">↳</span>
                        <span className="px-2 py-1 text-[10px] font-bold rounded mr-3 bg-gray-100 text-gray-600 border border-gray-300 uppercase tracking-wide">
                          {adSet.funnelStage} AUDIENCE
                        </span>
                        <span className="font-semibold text-gray-800">
                          {adSet.name}
                        </span>
                        <span className="text-xs text-gray-500 ml-3">
                          📍 {adSet.location} | 👥 {adSet.age} | 🎯{' '}
                          {adSet.interests}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-medium text-gray-600 mr-2">
                          {campaign.budgetType === 'ABO' ? (
                            `Budget: Rs. ${adSet.budget}/day`
                          ) : (
                            <span className="italic text-gray-400">CBO</span>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setActiveAdSetId(adSet.id);
                            setView('edit_adset');
                          }}
                          className="text-xs text-blue-500 hover:text-blue-700 font-bold px-2 py-1 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteAdSet(adSet.id)}
                          className="text-xs text-red-400 hover:text-red-600 font-bold px-2 py-1 transition"
                        >
                          Delete
                        </button>
                        <div className="w-px h-4 bg-gray-300 mx-1"></div>
                        <button
                          onClick={() => {
                            setActiveAdSetId(adSet.id);
                            setView('create_ad');
                          }}
                          className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded font-bold transition border border-blue-200"
                        >
                          + Ad
                        </button>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-200 text-center shadow-inner ml-6 mb-3">
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          Spend
                        </div>
                        <div className="font-bold text-gray-800">
                          Rs. {m.spend.toFixed(0)}
                        </div>
                      </div>
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          Impr.
                        </div>
                        <div className="font-bold text-gray-800">
                          {m.impressions}
                        </div>
                      </div>
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          Reach
                        </div>
                        <div className="font-bold text-gray-800">{m.reach}</div>
                      </div>
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          Freq.
                        </div>
                        <div className="font-bold text-gray-800">
                          {frequency}
                        </div>
                      </div>
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          Clicks
                        </div>
                        <div className="font-bold text-blue-600">
                          {m.linkClicks}
                        </div>
                      </div>
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          CTR
                        </div>
                        <div className="font-bold text-gray-800">{ctr}%</div>
                      </div>
                      <div className="flex-1 border-r border-gray-300">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          Purchases
                        </div>
                        <div className="font-bold text-green-600">
                          {m.purchases}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-[10px] text-gray-500 font-bold uppercase">
                          ROAS
                        </div>
                        <div className="font-bold text-gray-800">{roas}x</div>
                      </div>
                    </div>

                    {/* Ads Display */}
                    <div className="ml-10 space-y-1">
                      {ads
                        .filter((a) => a.adSetId === adSet.id)
                        .map((ad) => (
                          <div
                            key={ad.id}
                            className="flex justify-between items-center text-xs bg-white p-2 rounded border border-gray-100"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-gray-300">↳</span>
                              <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded font-bold text-[9px]">
                                AD
                              </span>
                              <span className="font-medium text-gray-700">
                                {ad.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setActiveAdId(ad.id);
                                  setView('edit_ad');
                                }}
                                className="text-blue-400 hover:text-blue-600 font-bold px-2"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => deleteAd(ad.id)}
                                className="text-red-400 hover:text-red-600 font-bold px-2"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      {ads.filter((a) => a.adSetId === adSet.id).length ===
                        0 && (
                        <div className="text-xs text-red-400 italic mt-2 flex items-center gap-2">
                          <span className="text-gray-300">↳</span> No ads
                          created. This Ad Set will not deliver.
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}
