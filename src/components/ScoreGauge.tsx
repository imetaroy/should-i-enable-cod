'use client';

import React from 'react';
import { AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';

interface ScoreGaugeProps {
  score: number;
  category: 'High' | 'Moderate' | 'Safe';
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, category }) => {
  // Determine color matching risk status
  const getColorClasses = () => {
    switch (category) {
      case 'High':
        return {
          text: 'text-red-500',
          bg: 'bg-red-500/10',
          border: 'border-red-500/20',
          stroke: 'stroke-red-500',
          trail: 'stroke-red-950',
          desc: 'High Risk to Enable COD. RTO leakage is heavily draining margins.',
        };
      case 'Moderate':
        return {
          text: 'text-amber-500',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/20',
          stroke: 'stroke-amber-500',
          trail: 'stroke-amber-950',
          desc: 'Moderate Risk. Monitor metrics closely and apply checkout guardrails.',
        };
      case 'Safe':
        return {
          text: 'text-emerald-500',
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/20',
          stroke: 'stroke-emerald-500',
          trail: 'stroke-emerald-950',
          desc: 'Safe to Enable COD. Your economics, order value, or RTO controls are healthy.',
        };
    }
  };

  const colors = getColorClasses();
  
  // SVG gauge constants
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  // Make gauge a semi-circle (rotated -225deg to 45deg, total 270deg length)
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl glow-effect text-center h-full">
      <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-6">
        Profitability Score
        <span className="group relative cursor-help">
          <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-zinc-950 text-xs text-zinc-400 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 border border-zinc-800 z-10">
            A metric representing total risk exposure from RTO, COD collection fees, and delayed cash flows. High score (70+) means low relative cash drain.
          </span>
        </span>
      </div>

      {/* SVG Arc Gauge */}
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Inner circle border */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            className={`${colors.trail}`}
            strokeWidth={strokeWidth}
          />
          {/* Active progress */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            className={`${colors.stroke} transition-all duration-500 ease-out`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Counter in absolute center */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold tracking-tight text-white">{score}</span>
          <span className="text-xs text-zinc-400">/ 100</span>
        </div>
      </div>

      <div className={`mt-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${colors.text} ${colors.bg} border ${colors.border}`}>
        {category === 'High' && <AlertCircle className="w-3.5 h-3.5" />}
        {category === 'Moderate' && <AlertCircle className="w-3.5 h-3.5" />}
        {category === 'Safe' && <CheckCircle className="w-3.5 h-3.5" />}
        {category} Risk
      </div>

      <p className="mt-3 text-xs text-zinc-400 max-w-[220px] leading-relaxed">
        {colors.desc}
      </p>
    </div>
  );
};
