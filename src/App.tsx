import React, { useEffect, useState } from 'react';
import { useStore } from './store';
import Dashboard from './Dashboard';
import CreateCampaign from './CreateCampaign';
import CreateAdSet from './CreateAdSet';
import CreateAd from './CreateAd';

export default function App() {
  const view = useStore((state) => state.view);
  const setView = useStore((state) => state.setView);

  // Bring the Math Engine function in from the Brain
  const simulateHour = useStore((state) => state.simulateHour);

  const [simulatedHour, setSimulatedHour] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSimulatedHour((prev) => prev + 1);

      // FIRE THE MATH ENGINE!
      simulateHour();
    }, 4000); // Ticks every 4 real seconds = 1 simulated hour

    return () => clearInterval(timer);
  }, []); // Note: the empty array means this loop starts once when the app loads

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-gray-100">
      <nav className="bg-[#1877F2] text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold flex items-center">
          Meta Ads Simulator
          <span className="text-[10px] tracking-wider bg-blue-800 px-2 py-1 rounded ml-3 font-semibold border border-blue-400">
            BSMT E-COMMERCE
          </span>
        </h1>

        <div className="flex items-center gap-6">
          <div className="bg-blue-800 px-4 py-1.5 rounded text-sm font-medium border border-blue-600 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Simulated Time: Day {Math.floor(simulatedHour / 24) + 1} (
            {simulatedHour % 24}:00)
          </div>
          <button
            onClick={() => setView('create_campaign')}
            className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded font-bold transition cursor-pointer shadow"
          >
            + Create
          </button>
        </div>
      </nav>

      <div className="p-8 max-w-6xl mx-auto">
        {view === 'dashboard' && <Dashboard />}
        {(view === 'create_campaign' || view === 'edit_campaign') && (
          <CreateCampaign />
        )}
        {(view === 'create_adset' || view === 'edit_adset') && <CreateAdSet />}
        {(view === 'create_ad' || view === 'edit_ad') && <CreateAd />}
      </div>
    </div>
  );
}
