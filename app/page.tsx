'use client';
import { useState } from 'react';
import { metrics, screeningHistory, ageGroupBreakdown, clinicInfo } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import DataTable from '@/lib/components/DataTable';

export default function DashboardPage() {
  const [filter, setFilter] = useState<'all' | 'children' | 'adults'>('all');

  return (
    <div className="min-h-screen bg-slate-1000 text-white p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mental Health Impact Tracker</h1>
            <p className="text-sm text-slate-400 mt-1">{clinicInfo.name} · {clinicInfo.location}</p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <div>Last updated: {clinicInfo.lastUpdated}</div>
            <div>Source: <a href={clinicInfo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline text-blue-400">{clinicInfo.source}</a></div>
          </div>
        </div>
        {/* Status indicator */}
        <div className="mt-2 flex items-center">
          <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse mr-2"></span>
          <span className="text-sm text-red-400">Crisis level: Elevated — sharp increases across all metrics since ICE enforcement began</span>
        </div>
      </header>

      {/* Filter */}
      <div className="mb-6 flex items-center gap-4">
        <label className="text-sm text-slate-400">Filter by age group:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="bg-slate-700 border border-slate-600 rounded px-3 py-1 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All patients</option>
          <option value="children">Children (0-17)</option>
          <option value="adults">Adults (18+)</option>
        </select>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {metrics.map((metric, i) => (
          <StatCard key={i} metric={metric} />
        ))}
      </div>

      {/* Secondary sections: Table and Age Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table takes 2/3 */}
        <div className="lg:col-span-2 bg-slate-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-4">Monthly Screening Results</h2>
          <DataTable data={screeningHistory} />
        </div>

        {/* Age breakdown card */}
        <div className="bg-slate-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-4">Age Group Breakdown</h2>
          {ageGroupBreakdown.map((group) => (
            <div key={group.group} className="mb-4 last:mb-0">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">{group.group}</span>
                <span className="text-slate-400">{group.anxietyRate}% anxiety</span>
              </div>
              {/* Simple bar chart representation */}
              <div className="w-full bg-slate-700 rounded-full h-2 mb-1">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: `${group.anxietyRate}%` }}></div>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Depression: {group.depressionRate}%</span>
                <span>Suicidal: {group.suicidalRate}%</span>
              </div>
            </div>
          ))}
          <p className="text-xs text-slate-500 mt-4 italic">
            Rates based on screenings in Q1 2026. Children show highest suicidal ideation rate.
          </p>
        </div>
      </div>

      {/* Additional context from news */}
      <div className="mt-8 bg-slate-800 rounded-lg p-4 border-l-4 border-blue-500">
        <h3 className="text-sm font-semibold text-blue-400 mb-2">From the News</h3>
        <p className="text-sm text-slate-300">
          &ldquo;As the Trump administration&apos;s immigration crackdown stretches into its second year, researchers and health care workers say that it is creating a mental health crisis in immigrant communities. Data from Zócalo Health, shared exclusively with NPR, shows a sharp rise in anxiety, depression and suicidal thoughts among patients.&rdquo;
        </p>
        <a href={clinicInfo.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 underline mt-2 inline-block">
          Read full NPR article →
        </a>
      </div>
    </div>
  );
}
