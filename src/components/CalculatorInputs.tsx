'use client';

import React from 'react';
import { BusinessMetrics } from '@/utils/calculations';
import { HelpCircle, Percent, IndianRupee } from 'lucide-react';

interface CalculatorInputsProps {
  metrics: BusinessMetrics;
  onChange: (metrics: BusinessMetrics) => void;
}

export const CalculatorInputs: React.FC<CalculatorInputsProps> = ({ metrics, onChange }) => {
  const updateMetric = (key: keyof BusinessMetrics, value: number) => {
    onChange({
      ...metrics,
      [key]: value,
    });
  };

  return (
    <div className="space-y-8">
      {/* Business Metrics Section */}
      <div>
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Core Business Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Average Order Value */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-1.5">
                Average Order Value (AOV)
                <span className="group relative cursor-help">
                  <HelpCircle className="w-3.5 h-3.5 text-zinc-500 hover:text-zinc-300" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-zinc-950 text-xs text-zinc-400 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 border border-zinc-800 z-10 shadow-xl">
                    Average basket value per order paid by customer.
                  </span>
                </span>
              </label>
              <div className="flex items-center text-sm font-semibold text-white">
                <IndianRupee className="w-3.5 h-3.5 mr-0.5 text-blue-500" />
                {metrics.aov.toLocaleString('en-IN')}
              </div>
            </div>
            <input
              type="range"
              min="200"
              max="10000"
              step="50"
              value={metrics.aov}
              onChange={(e) => updateMetric('aov', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>₹200</span>
              <span>₹10,000</span>
            </div>
          </div>

          {/* Product Cost */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-1.5">
                Product Cost (COGS)
                <span className="group relative cursor-help">
                  <HelpCircle className="w-3.5 h-3.5 text-zinc-500 hover:text-zinc-300" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-zinc-950 text-xs text-zinc-400 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 border border-zinc-800 z-10 shadow-xl">
                    Cost of Goods Sold (manufacturing/procuring the item).
                  </span>
                </span>
              </label>
              <div className="flex items-center text-sm font-semibold text-white">
                <IndianRupee className="w-3.5 h-3.5 mr-0.5 text-blue-500" />
                {metrics.productCost.toLocaleString('en-IN')}
              </div>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="10"
              value={metrics.productCost}
              onChange={(e) => updateMetric('productCost', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>₹50</span>
              <span>₹5,000</span>
            </div>
          </div>

          {/* Shipping Cost */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-1.5">
                Shipping Cost
                <span className="group relative cursor-help">
                  <HelpCircle className="w-3.5 h-3.5 text-zinc-500 hover:text-zinc-300" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-zinc-950 text-xs text-zinc-400 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 border border-zinc-800 z-10 shadow-xl">
                    Average forward shipping charge paid to delivery partner.
                  </span>
                </span>
              </label>
              <div className="flex items-center text-sm font-semibold text-white">
                <IndianRupee className="w-3.5 h-3.5 mr-0.5 text-blue-500" />
                {metrics.shippingCost}
              </div>
            </div>
            <input
              type="range"
              min="30"
              max="300"
              step="5"
              value={metrics.shippingCost}
              onChange={(e) => updateMetric('shippingCost', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>₹30</span>
              <span>₹300</span>
            </div>
          </div>

          {/* Expected Monthly Orders */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300">Expected Monthly Orders</label>
              <div className="text-sm font-semibold text-white">
                {metrics.monthlyOrders.toLocaleString('en-IN')}
              </div>
            </div>
            <input
              type="range"
              min="50"
              max="25000"
              step="50"
              value={metrics.monthlyOrders}
              onChange={(e) => updateMetric('monthlyOrders', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>50 orders</span>
              <span>25,000 orders</span>
            </div>
          </div>
        </div>
      </div>

      {/* COD Metrics Section */}
      <div>
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">COD Specific Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* COD Order % */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300">Expected COD Order Share</label>
              <div className="flex items-center text-sm font-semibold text-white">
                {metrics.codOrderPercent}%
              </div>
            </div>
            <input
              type="range"
              min="10"
              max="95"
              step="1"
              value={metrics.codOrderPercent}
              onChange={(e) => updateMetric('codOrderPercent', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>10%</span>
              <span>95%</span>
            </div>
          </div>

          {/* RTO Rate */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-1.5">
                Estimated COD RTO Rate
                <span className="group relative cursor-help">
                  <HelpCircle className="w-3.5 h-3.5 text-zinc-500 hover:text-zinc-300" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-zinc-950 text-xs text-zinc-400 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 border border-zinc-800 z-10 shadow-xl">
                    % of COD packages returned to origin due to refusal, failure, or customer absence.
                  </span>
                </span>
              </label>
              <div className="text-sm font-semibold text-red-400">{metrics.rtoRate}%</div>
            </div>
            <input
              type="range"
              min="2"
              max="60"
              step="1"
              value={metrics.rtoRate}
              onChange={(e) => updateMetric('rtoRate', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-red-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>2%</span>
              <span>60%</span>
            </div>
          </div>

          {/* Return Shipping Cost */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300">Avg Return Shipping (RTO Fee)</label>
              <div className="flex items-center text-sm font-semibold text-white">
                <IndianRupee className="w-3.5 h-3.5 mr-0.5 text-blue-500" />
                {metrics.returnShippingCost}
              </div>
            </div>
            <input
              type="range"
              min="20"
              max="250"
              step="5"
              value={metrics.returnShippingCost}
              onChange={(e) => updateMetric('returnShippingCost', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>₹20</span>
              <span>₹250</span>
            </div>
          </div>

          {/* COD Collection Fee */}
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-zinc-300">Courier COD Collection Fee</label>
              <div className="flex items-center text-sm font-semibold text-white">
                <IndianRupee className="w-3.5 h-3.5 mr-0.5 text-blue-500" />
                {metrics.codCollectionFee}
              </div>
            </div>
            <input
              type="range"
              min="15"
              max="150"
              step="5"
              value={metrics.codCollectionFee}
              onChange={(e) => updateMetric('codCollectionFee', Number(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>₹15</span>
              <span>₹150</span>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Metrics Accordion Toggle */}
      <div className="pt-4 border-t border-zinc-800">
        <details className="group">
          <summary className="text-sm font-medium text-zinc-400 hover:text-white cursor-pointer select-none flex items-center gap-2">
            <span className="transition-transform group-open:rotate-90">▶</span>
            Advanced Inputs & Margins
          </summary>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {/* PG Fee */}
            <div className="bg-zinc-900/30 p-3 rounded-lg border border-zinc-800/80">
              <label className="block text-xs font-medium text-zinc-400 mb-1">PG Fee for Prepaid (%)</label>
              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={metrics.pgFee}
                onChange={(e) => updateMetric('pgFee', Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-md py-1.5 px-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            {/* Packaging Fee */}
            <div className="bg-zinc-900/30 p-3 rounded-lg border border-zinc-800/80">
              <label className="block text-xs font-medium text-zinc-400 mb-1">Packaging Cost (₹)</label>
              <input
                type="number"
                min="0"
                max="200"
                step="1"
                value={metrics.packagingCost}
                onChange={(e) => updateMetric('packagingCost', Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-md py-1.5 px-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            {/* Repeat Purchase Rate */}
            <div className="bg-zinc-900/30 p-3 rounded-lg border border-zinc-800/80">
              <label className="block text-xs font-medium text-zinc-400 mb-1">Repeat Rate (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="1"
                value={metrics.repeatRate}
                onChange={(e) => updateMetric('repeatRate', Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-md py-1.5 px-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </details>
      </div>
    </div>
  );
};
