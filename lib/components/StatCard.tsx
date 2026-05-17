'use client';
import { Metric } from '@/lib/data';
import { trendArrow } from '@/lib/utils';

interface StatCardProps {
  metric: Metric;
}

export default function StatCard({ metric }: StatCardProps) {
  const colorMap: Record<string, string> = {
    red: 'border-red-500 bg-red-900/20',
    amber: 'border-amber-500 bg-amber-900/20',
    emerald: 'border-emerald-500 bg-emerald-900/20',
    blue: 'border-blue-500 bg-blue-900/20',
  };
  const textColorMap: Record<string, string> = {
    red: 'text-red-400',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
    blue: 'text-blue-400',
  };
  return (
    <div className={`rounded-lg border-l-4 p-4 ${colorMap[metric.color] || 'border-slate-500 bg-slate-800'}`}>
      <div className="text-sm text-slate-400 uppercase tracking-wide">{metric.label}</div>
      <div className="text-3xl font-bold mt-1 text-white">{metric.value}</div>
      <div className={`flex items-center mt-2 text-sm ${textColorMap[metric.color] || 'text-slate-400'}`}>
        <span className="mr-1">{trendArrow(metric.change, metric.direction)}</span>
        <span>{metric.change}% {metric.direction === 'up' ? 'increase' : 'decrease'}</span>
      </div>
    </div>
  );
}
