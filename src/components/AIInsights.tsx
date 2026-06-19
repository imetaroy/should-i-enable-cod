'use client';

import React from 'react';
import { Sparkles, TrendingDown, HelpCircle, Lightbulb, ShieldAlert } from 'lucide-react';
import { CODAnalysisResults } from '@/utils/calculations';

interface AIInsightsProps {
  results: CODAnalysisResults;
  aov: number;
}

export const AIInsights: React.FC<AIInsightsProps> = ({ results, aov }) => {
  const { profitabilityScore, riskCategory, monthlyLeakage } = results;

  // Consultant-style text builder
  const getInsights = () => {
    if (riskCategory === 'High') {
      return {
        biggestRisk: 'High RTO Exposure draining contribution margins.',
        largestCost: 'Unsellable/Damaged inventory and lost two-way shipping fees on failed deliveries.',
        recommendation: 'Avoid COD immediately or implement strict prepaid-only incentives until COD verification steps are in place.',
        action: 'Integrate automated RTO risk flagging or use one-click prepaid checkout options like Magic Checkout to convert COD intent to prepaid.',
        analysisSummary: `At your current economics, every COD order exposes you to ₹${Math.round(results.prepaid.netContribution - results.cod.netContribution)} of additional risk. With your projected RTO rate, you stand to lose approximately ₹${Math.round(monthlyLeakage).toLocaleString('en-IN')} per month from failed deliveries. Profitability is severely impacted.`
      };
    } else if (riskCategory === 'Moderate') {
      return {
        biggestRisk: 'Cash Collection delays and payment leakage from RTO returns.',
        largestCost: 'Courier Cash Collection charges combined with return shipping overheads.',
        recommendation: 'Enable COD only with checkout guardrails. Offer small prepaid discounts to lower the COD share.',
        action: 'Implement a post-checkout WhatsApp order verification or block COD for high-risk postal codes.',
        analysisSummary: `Your brand operates with moderate risk. COD orders are profitable but represent a significant cash drag. Improving prepaid orders by even 15% will unlock significant working capital and save over ₹${Math.round(monthlyLeakage * 0.25).toLocaleString('en-IN')} in lost shipping costs annually.`
      };
    } else {
      return {
        biggestRisk: 'Payment gateway fees on high AOV and general checkout abandonment.',
        largestCost: 'Opportunity cost from cart abandonment if prepaid checkout takes too many steps.',
        recommendation: 'Safe to Enable COD, but ensure checkout friction is minimal to maximize total conversion.',
        action: 'Upgrade to a fast 1-click checkout experience to capture direct impulse buyers.',
        analysisSummary: `Your economics are robust. Low COD RTO rate and healthy margins indicate that cash-on-delivery is a safe growth channel for you. Focus now on optimizing checkout completion speed to boost top-line conversions.`
      };
    }
  };

  const insights = getInsights();

  return (
    <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-blue-950/20 border border-zinc-800 rounded-2xl p-6 glow-effect">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-1.5 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">AI Founder Economics Insights</h4>
          <p className="text-[10px] text-zinc-500">Tailored analysis for Indian D2C Brands</p>
        </div>
      </div>

      {/* Main explanation text */}
      <blockquote className="text-sm text-zinc-300 italic pl-4 border-l-2 border-blue-500 mb-6 leading-relaxed">
        "{insights.analysisSummary}"
      </blockquote>

      {/* Grid of highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Biggest Profitability Risk */}
        <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-850 flex gap-3">
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold text-zinc-200 mb-1">Biggest Profitability Risk</h5>
            <p className="text-xs text-zinc-400 leading-relaxed">{insights.biggestRisk}</p>
          </div>
        </div>

        {/* Largest Hidden Cost */}
        <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-850 flex gap-3">
          <TrendingDown className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold text-zinc-200 mb-1">Largest Hidden Cost</h5>
            <p className="text-xs text-zinc-400 leading-relaxed">{insights.largestCost}</p>
          </div>
        </div>

        {/* Most Impactful Action */}
        <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-850 flex gap-3">
          <Lightbulb className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold text-zinc-200 mb-1">Most Impactful Action</h5>
            <p className="text-xs text-zinc-400 leading-relaxed">{insights.action}</p>
          </div>
        </div>

        {/* Strategy Advice */}
        <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-850 flex gap-3">
          <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold text-zinc-200 mb-1">Consultant Recommendation</h5>
            <p className="text-xs text-zinc-400 leading-relaxed">{insights.recommendation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
