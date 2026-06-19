'use client';

import React from 'react';
import { ArrowRight, CheckCircle, ExternalLink, Sparkles, TrendingUp, IndianRupee } from 'lucide-react';
import { CODAnalysisResults } from '@/utils/calculations';
import { trackEvent } from '@/utils/analytics';

interface RazorpayPromoProps {
  results: CODAnalysisResults;
  monthlyOrders: number;
}

export const RazorpayPromo: React.FC<RazorpayPromoProps> = ({ results, monthlyOrders }) => {
  const { riskCategory, annualProfitIncrease, monthlyProfitIncrease, blended, potentialOptimizedBlended } = results;

  // Determine CTA Button logic based on COD Risk
  const getCtaData = () => {
    switch (riskCategory) {
      case 'High':
        return {
          buttonText: 'Reduce My COD Risk',
          color: 'from-red-500 to-orange-500 hover:shadow-red-500/20',
        };
      case 'Moderate':
        return {
          buttonText: 'Improve My Checkout Economics',
          color: 'from-blue-600 to-indigo-600 hover:shadow-blue-500/20',
        };
      case 'Safe':
        return {
          buttonText: '✨ Make Magic Happen',
          color: 'from-emerald-500 to-teal-500 hover:shadow-emerald-500/20',
        };
    }
  };

  const cta = getCtaData();
  const typeformUrl = 'https://razorpay.typeform.com/to/Zuozx1fN';

  const handleCtaClick = () => {
    trackEvent('CTA Clicked', {
      riskCategory,
      typeformUrl,
      estimatedAnnualBoost: annualProfitIncrease,
    });
  };

  return (
    <div className="space-y-8 pt-8 border-t border-zinc-800">
      
      {/* Razorpay Positioning Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-xl md:text-3xl font-extrabold text-white tracking-tight">
          How Leading D2C Brands Reduce COD Risk
        </h3>
        <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Many modern ecommerce brands reduce COD dependency by increasing prepaid conversion through a better checkout experience. 
          Introduce Razorpay Magic Checkout as an educational recommendation based on your numbers.
        </p>
      </div>

      {/* Side-by-side Simulation Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Current State */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-5 space-y-3">
          <span className="text-[10px] uppercase font-bold text-zinc-500">Current Scenario</span>
          <div className="space-y-1">
            <span className="block text-[10px] text-zinc-400">COD Share:</span>
            <span className="text-lg font-bold text-white">65% (Avg D2C Share)</span>
          </div>
          <div className="space-y-1">
            <span className="block text-[10px] text-zinc-400">Monthly Profit (Estimated):</span>
            <span className="text-lg font-bold text-zinc-300">
              ₹{Math.round(blended.netContribution * monthlyOrders).toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Improved Checkout State */}
        <div className="bg-blue-950/15 border border-blue-900/40 rounded-xl p-5 space-y-3 md:col-span-2 relative overflow-hidden">
          <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-bold text-blue-400 uppercase tracking-widest px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
            <Sparkles className="w-2.5 h-2.5" /> Magic Checkout Scenario
          </div>
          <span className="text-[10px] uppercase font-bold text-blue-400">Optimized State</span>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="block text-[10px] text-zinc-400">Target COD Share:</span>
              <span className="text-lg font-bold text-white">30% (UPI First)</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[10px] text-zinc-400">RTO Reduction:</span>
              <span className="text-lg font-bold text-emerald-400">Up to 50% Lower</span>
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center border-t border-blue-900/20">
            <div>
              <span className="block text-[10px] text-zinc-400">Monthly Profit Boost:</span>
              <span className="text-xl font-extrabold text-blue-400 flex items-center">
                <IndianRupee className="w-4 h-4 mr-0.5" />
                +{Math.round(monthlyProfitIncrease).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] text-zinc-400">Annual Increase:</span>
              <span className="text-sm font-semibold text-emerald-400">
                ₹{Math.round(annualProfitIncrease).toLocaleString('en-IN')} / yr
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Value Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          'One-click checkout experience to minimize drop-offs',
          'Higher prepaid conversion rates via native UPI-first design',
          'Reduced checkout abandonment & faster delivery validation',
        ].map((feature, i) => (
          <div key={i} className="flex gap-2.5 items-start p-3 bg-zinc-900/20 border border-zinc-850 rounded-lg">
            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span className="text-xs text-zinc-300">{feature}</span>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 text-center space-y-6">
        <div className="space-y-2">
          <h4 className="text-lg md:text-2xl font-extrabold text-white">
            Ready to Reduce COD Risk and Increase Prepaid Orders?
          </h4>
          <p className="text-xs text-zinc-400 max-w-xl mx-auto">
            Your analysis suggests that improving prepaid conversion could significantly improve profitability, reduce RTO losses, and accelerate cash flow.
          </p>
        </div>

        {/* Dynamic Button */}
        <div>
          <a
            href={typeformUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r ${cta.color} shadow-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer`}
          >
            {cta.buttonText}
            <ExternalLink className="w-4 h-4" />
          </a>
          <p className="text-[10px] text-zinc-500 mt-3">
            Learn how leading D2C brands use Razorpay Magic Checkout to increase prepaid conversions and reduce COD dependency.
          </p>
        </div>
      </div>

    </div>
  );
};
