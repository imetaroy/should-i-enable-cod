'use client';

import React from 'react';
import { IndianRupee, TrendingUp, AlertTriangle } from 'lucide-react';
import { CODAnalysisResults } from '@/utils/calculations';

interface HiddenCostsViewProps {
  results: CODAnalysisResults;
  monthlyOrders: number;
}

export const HiddenCostsView: React.FC<HiddenCostsViewProps> = ({ results, monthlyOrders }) => {
  const { prepaid, cod, monthlyLeakage } = results;

  // Compute unit metrics
  // Difference between prepaid margin and COD margin per order
  const unitDifference = prepaid.netContribution - cod.netContribution;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Visual Unit Comparison Card */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
          <h4 className="text-sm font-semibold text-zinc-300 mb-4">Unit Margin Comparison (₹ per Order)</h4>
          
          <div className="space-y-5">
            {/* Prepaid Scenario */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-medium text-emerald-400">Prepaid Order (Delivered)</span>
                <span className="font-semibold text-white">₹{Math.round(prepaid.netContribution)} margin</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-3.5 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(10, (prepaid.netContribution / prepaid.revenue) * 100))}%` }}
                />
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                AOV: ₹{Math.round(prepaid.revenue)} | Gateway Fee: ₹{Math.round(prepaid.transactionFee)} | Shipping: ₹{Math.round(prepaid.shippingCost)}
              </p>
            </div>

            {/* COD Scenario */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-medium text-red-400">COD Order (Factoring RTO)</span>
                <span className="font-semibold text-white">₹{Math.round(cod.netContribution)} margin</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-3.5 overflow-hidden">
                <div 
                  className="bg-red-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(5, (cod.netContribution / prepaid.revenue) * 100))}%` }}
                />
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">
                Expected RTO: ₹{Math.round(cod.rtoLoss)} | Collection Fee: ₹{Math.round(cod.transactionFee)} | Returns: ₹{Math.round(cod.returnShipping)}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-400 leading-relaxed">
              Every COD order reduces your margins by <span className="font-semibold text-white">₹{Math.round(unitDifference)}</span> compared to a prepaid order due to RTO costs and collection fees.
            </div>
          </div>
        </div>

        {/* Hidden Loss Breakdown Chart / List */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-semibold text-zinc-300 mb-4">Estimated Monthly COD Profit Leakage</h4>
            
            <div className="space-y-3">
              {/* RTO Damage */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-850/50 border border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="text-xs text-zinc-300">RTO Damaged Inventory & Processing</span>
                </div>
                <span className="text-xs font-semibold text-white">
                  ₹{Math.round(cod.rtoLoss * (monthlyOrders * (100 - results.profitabilityScore) / 100 * 0.5)).toLocaleString('en-IN')}
                </span>
              </div>

              {/* Return Shipping */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-850/50 border border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-400" />
                  <span className="text-xs text-zinc-300">RTO Outward + Return Shipping Waste</span>
                </div>
                <span className="text-xs font-semibold text-white">
                  ₹{Math.round(cod.returnShipping * (monthlyOrders * 0.6)).toLocaleString('en-IN')}
                </span>
              </div>

              {/* Collection Fees */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-850/50 border border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="text-xs text-zinc-300">Courier Cash Collection Charges</span>
                </div>
                <span className="text-xs font-semibold text-white">
                  ₹{Math.round(cod.transactionFee * (monthlyOrders * 0.6)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-between items-center">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-semibold">Total Leakage</p>
              <div className="flex items-center text-lg font-bold text-red-400">
                <IndianRupee className="w-4 h-4 mr-0.5" />
                {Math.round(monthlyLeakage).toLocaleString('en-IN')}
                <span className="text-xs font-normal text-zinc-500 ml-1">/mo</span>
              </div>
            </div>
            <div className="text-right text-xs text-zinc-400 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-red-400" />
              Annual: ₹{Math.round(monthlyLeakage * 12).toLocaleString('en-IN')}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
