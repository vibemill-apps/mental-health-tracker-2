'use client';
import { useState, useMemo } from 'react';
import { ScreeningRecord } from '@/lib/data';
import { formatDate } from '@/lib/utils';

interface DataTableProps {
  data: ScreeningRecord[];
}

export default function DataTable({ data }: DataTableProps) {
  const [sortKey, setSortKey] = useState<keyof ScreeningRecord>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];
      if (typeof aVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
      }
      return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
  }, [data, sortKey, sortDir]);

  const toggleSort = (key: keyof ScreeningRecord) => {
    if (sortKey === key) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sortIndicator = (key: keyof ScreeningRecord) => {
    if (sortKey !== key) return '';
    return sortDir === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left text-slate-300">
        <thead className="text-xs uppercase bg-slate-700 text-slate-400">
          <tr>
            <th scope="col" className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => toggleSort('date')}>
              Month{sortIndicator('date')}
            </th>
            <th scope="col" className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => toggleSort('totalScreened')}>
              Screened{sortIndicator('totalScreened')}
            </th>
            <th scope="col" className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => toggleSort('anxietyPositive')}>
              Anxiety +{sortIndicator('anxietyPositive')}
            </th>
            <th scope="col" className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => toggleSort('depressionPositive')}>
              Depression +{sortIndicator('depressionPositive')}
            </th>
            <th scope="col" className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => toggleSort('suicidalIdeation')}>
              Suicidal Ideation{sortIndicator('suicidalIdeation')}
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((record, i) => (
            <tr key={i} className="border-b border-slate-700 hover:bg-slate-700/50">
              <td className="px-4 py-3 font-medium text-white">{formatDate(record.date)}</td>
              <td className="px-4 py-3">{record.totalScreened}</td>
              <td className="px-4 py-3 text-red-400">{record.anxietyPositive}</td>
              <td className="px-4 py-3 text-amber-400">{record.depressionPositive}</td>
              <td className="px-4 py-3 text-red-400">{record.suicidalIdeation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
