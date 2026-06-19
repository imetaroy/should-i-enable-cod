'use client';

import React from 'react';
import { Sparkles, IndianRupee } from 'lucide-react';
import { BusinessMetrics, calculateEconomics } from '@/utils/calculations';

interface SimulatorSliderProps {
  metrics: BusinessMetrics;
  prepaidAdoption: number; // 20 to 80
  onSliderChange: (value: number) => void;
}

export const SimulatorSlider: React.FC<SimulatorSliderProps> = ({
  metrics,
  prepaidAdoption,
  onSliderChange,
}) => {
  // Compute simulation based on slider value (slider represents Prepaid Adoption percentage)
  // COD Mix is 100 - Prepaid Adoption
  const simulatedCodPercent = 100 - prepaidAdoption;

  // Let's compute simulated metrics. Magic checkout decreases RTO as prepaid adoption scales
  const simulatedRtoRate = Math.max(
    8,
    Math.round(metrics.rtoRate * (1 - (prepaidAdoption - 20) / 120))
  );

  const simulatedMetrics: BusinessMetrics = {
    ...metrics,
    codOrderPercent: simulatedCodPercent,
    rtoRate: simulatedRtoRate,
  };

  const currentResult = calculateEconomics(metrics);
  const simulatedResult = calculateEconomics(simulatedMetrics);

  const profitDiff = simulatedResult.blended.netContribution * metrics.monthlyOrders - currentResult.blended.netContribution * metrics.monthlyOrders;

  return (
    <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 glow-effect">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-400" />
            Interactive Prepaid Conversion Simulator
          </h4>
          <p className="text-xs text-zinc-500">
            Slide to see how shifting orders from COD to Prepaid increases your net profit.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-400">Prepaid Adoption:</span>
          <span className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold">
            {prepaidAdoption}%
          </span>
        </div>
      </div>

      {/* The Slider Input */}
      <div className="space-y-2 mb-6">
        <label className="block text-xs font-medium text-zinc-400">
          What Happens If More Customers Prepay? (Prepaid %: 20% → 80%)
        </label>
        <input
          type="range"
          min="20"
          max="80"
          step="5"
          value={prepaidAdoption}
          onChange={(e) => onSliderChange(Number(e.target.value))}
          className="w-full h-2.5 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
        />
        <div className="flex justify-between text-[10px] text-zinc-500">
          <span>20% Prepaid (High COD Mix)</span>
          <span>50% (Balanced)</span>
          <span>80% Prepaid (Highly Optimized)</span>
        </div>
      </div>

      {/* Simulator Realtime Response Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-800/85">
        <div>
          <span className="block text-[10px] text-zinc-500 uppercase font-semibold">COD Mix</span>
          <span className="text-sm font-bold text-white">{simulatedCodPercent}%</span>
        </div>
        <div>
          <span className="block text-[10px] text-zinc-500 uppercase font-semibold">RTO Exposure</span>
          <span className="text-sm font-bold text-red-400">{simulatedRtoRate}%</span>
        </div>
        <div>
          <span className="block text-[10px] text-zinc-500 uppercase font-semibold">Contribution Margin</span>
          <span className="text-sm font-bold text-emerald-400">
            {simulatedResult.blended.profitMarginPercent.toFixed(1)}%
          </span>
        </div>
        <div>
          <span className="block text-[10px] text-zinc-500 uppercase font-semibold">Monthly Profit Boost</span>
          <span className="text-sm font-bold text-blue-400 flex items-center">
            <IndianRupee className="w-3.5 h-3.5 mr-0.5" />
            {Math.max(0, Math.round(profitDiff)).toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
};
