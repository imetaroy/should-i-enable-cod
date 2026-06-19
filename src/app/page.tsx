'use client';

import React, { useState, useEffect } from 'react';
import { calculateEconomics, DEFAULT_METRICS, BusinessMetrics } from '@/utils/calculations';
import { CalculatorInputs } from '@/components/CalculatorInputs';
import { ScoreGauge } from '@/components/ScoreGauge';
import { HiddenCostsView } from '@/components/HiddenCostsView';
import { AIInsights } from '@/components/AIInsights';
import { SimulatorSlider } from '@/components/SimulatorSlider';
import { RazorpayPromo } from '@/components/RazorpayPromo';
import { trackEvent } from '@/utils/analytics';
import { FileDown, IndianRupee, Sparkles, AlertCircle } from 'lucide-react';
import { RazorpayLogo } from '@/components/RazorpayLogo';

export default function Home() {
  const [metrics, setMetrics] = useState<BusinessMetrics>(DEFAULT_METRICS);
  const [prepaidAdoption, setPrepaidAdoption] = useState(35); // Initial prepaid adoption: (100 - codOrderPercent of 65) = 35%
  const [results, setResults] = useState(() => calculateEconomics(DEFAULT_METRICS));

  // Update economics when metrics change
  useEffect(() => {
    const freshResults = calculateEconomics(metrics);
    setResults(freshResults);
    
    // Automatically update simulator slider to align with inputs if changed
    setPrepaidAdoption(100 - metrics.codOrderPercent);
  }, [metrics]);

  // Trigger event on load
  useEffect(() => {
    trackEvent('Calculator Started', { page: '/' });
  }, []);

  const handleMetricsChange = (newMetrics: BusinessMetrics) => {
    setMetrics(newMetrics);
    trackEvent('Calculator Completed', {
      aov: newMetrics.aov,
      codShare: newMetrics.codOrderPercent,
      rtoRate: newMetrics.rtoRate,
    });
  };

  const handleSliderChange = (val: number) => {
    setPrepaidAdoption(val);
    trackEvent('Simulator Changed', { newPrepaidAdoption: val });
  };

  const handlePrintPdf = () => {
    trackEvent('PDF Downloaded', {
      profitabilityScore: results.profitabilityScore,
      riskCategory: results.riskCategory,
      monthlyOrders: metrics.monthlyOrders,
    });
    window.print();
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500 selection:text-white pb-20 relative overflow-hidden">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-[-300px] left-[50%] -translate-x-[50%] w-[1000px] h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-gradient-to-tr from-blue-950/15 to-transparent blur-[120px] pointer-events-none rounded-full" />

      {/* TOP HEADER / LOGO BAR */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex justify-between items-center no-print">
        <div className="flex items-center gap-2">
          <RazorpayLogo className="w-6 h-6 text-blue-500" />
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-300">Razorpay Magic</span>
        </div>
        <div className="text-xs text-zinc-500">
          Product Demo
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-12">
        
        {/* HERO SECTION */}
        <header className="text-center max-w-3xl mx-auto space-y-4 no-print">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/25">
            <Sparkles className="w-3.5 h-3.5" /> Razorpay Product Marketing Demo
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Should You Enable <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Cash on Delivery?</span>
          </h1>
          <p className="text-base md:text-lg text-zinc-400 font-medium">
            Calculate the true cost of COD before you launch your D2C brand.
          </p>
          <p className="text-xs md:text-sm text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            Most founders focus on sales. Few calculate the hidden costs of returns, failed deliveries, and cash collection delays. Find out whether COD will help or hurt your profitability.
          </p>
        </header>

        {/* PRINT ONLY HEADER */}
        <header className="hidden print-only border-b border-zinc-200 pb-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-extrabold text-black">Should I Enable COD? - Report</h1>
              <p className="text-xs text-zinc-600">Calculated with Razorpay Magic Checkout Economics Tool</p>
            </div>
            <div className="text-right text-xs text-zinc-500">
              Generated: {new Date().toLocaleDateString('en-IN')}
            </div>
          </div>
        </header>

        {/* DASHBOARD CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: Inputs (5/12) */}
          <div className="lg:col-span-5 space-y-6 no-print">
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 glass-panel">
              <div className="flex justify-between items-center mb-6 border-b border-zinc-800/80 pb-4">
                <div>
                  <h2 className="text-base font-bold text-white">Interactive Calculator</h2>
                  <p className="text-[11px] text-zinc-500">Adjust parameters to recalculate metrics</p>
                </div>
                {/* Reset or helper defaults can be stated here */}
              </div>
              <CalculatorInputs metrics={metrics} onChange={handleMetricsChange} />
            </div>
          </div>

          {/* PRINT-ONLY USER INPUTS SUMMARY */}
          <div className="hidden print-only w-full border border-zinc-300 rounded-lg p-4 mb-4">
            <h3 className="text-sm font-bold text-zinc-700 mb-2">User Business Inputs</h3>
            <div className="grid grid-cols-3 gap-4 text-xs">
              <div>AOV: ₹{metrics.aov}</div>
              <div>Product Cost: ₹{metrics.productCost}</div>
              <div>Shipping Cost: ₹{metrics.shippingCost}</div>
              <div>COD Order %: {metrics.codOrderPercent}%</div>
              <div>RTO Rate: {metrics.rtoRate}%</div>
              <div>Return Shipping: ₹{metrics.returnShippingCost}</div>
            </div>
          </div>

          {/* RIGHT PANEL: Results (7/12) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top score & summary widgets */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 h-full">
                <ScoreGauge score={results.profitabilityScore} category={results.riskCategory} />
              </div>
              
              {/* Short summary card */}
              <div className="md:col-span-7 bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-zinc-300 mb-2">Profitability Diagnostic</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Based on your input metrics, Cash on Delivery accounts for{' '}
                    <span className="text-white font-semibold">{metrics.codOrderPercent}%</span> of your order volume.
                  </p>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    This volume is subject to a{' '}
                    <span className="text-red-400 font-semibold">{metrics.rtoRate}% RTO (Failed delivery) rate</span>. 
                    This results in lost forward/return shipping and damaged packaging.
                  </p>
                </div>

                <div className="pt-6 border-t border-zinc-800 flex justify-between items-center no-print">
                  <span className="text-xs text-zinc-500">Need a printable report?</span>
                  <button
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 transition-all cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" /> Download PDF Report
                  </button>
                </div>
              </div>
            </div>

            {/* Hidden Cost Details */}
            <HiddenCostsView results={results} monthlyOrders={metrics.monthlyOrders} />

            {/* AI Advisor Panel */}
            <AIInsights results={results} aov={metrics.aov} />

            {/* Interactive simulator */}
            <div className="no-print">
              <SimulatorSlider
                metrics={metrics}
                prepaidAdoption={prepaidAdoption}
                onSliderChange={handleSliderChange}
              />
            </div>

            {/* Razorpay Positioning and magic checkout promotion */}
            <RazorpayPromo results={results} monthlyOrders={metrics.monthlyOrders} />

          </div>

        </div>

        {/* FOOTER */}
        <footer className="pt-12 border-t border-zinc-900 text-center space-y-2 no-print">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Razorpay Magic Checkout Demo. Built for modern D2C brands in India.
          </p>
          <p className="text-[10px] text-zinc-700">
            Calculations are indicative and based on general industry benchmarks for D2C logistics and RTO performance.
          </p>
        </footer>

      </div>
    </main>
  );
}
