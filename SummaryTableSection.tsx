import React, { useState } from 'react';
import { SummaryTableRow } from '../types';
import { Table, Search, Volume2, Copy, Check, Info } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface SummaryTableSectionProps {
  data: SummaryTableRow[];
}

export const SummaryTableSection: React.FC<SummaryTableSectionProps> = ({ data }) => {
  const [filterText, setFilterText] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const filteredData = data.filter((row) =>
    row.pattern.toLowerCase().includes(filterText.toLowerCase()) ||
    row.meaning.toLowerCase().includes(filterText.toLowerCase()) ||
    row.rule.toLowerCase().includes(filterText.toLowerCase()) ||
    row.commonUsage.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleCopyRow = (row: SummaryTableRow, index: number) => {
    const text = `${row.pattern} | ${row.meaning} | ${row.rule} | ${row.commonUsage}`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center space-x-2">
          <Table className="w-5 h-5 text-indigo-400" />
          <h2 className="text-base font-bold text-white">Grammar Summary Matrix</h2>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Filter matrix..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-800/80 border-b border-slate-700/80 text-slate-300 uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Grammar Pattern</th>
                <th className="py-3.5 px-4">Meaning</th>
                <th className="py-3.5 px-4">Rule</th>
                <th className="py-3.5 px-4">Common Usage</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500">
                    No matching patterns found in summary matrix.
                  </td>
                </tr>
              ) : (
                filteredData.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-800/40 transition-colors group"
                  >
                    <td className="py-3.5 px-4 font-bold font-mono text-indigo-300 whitespace-nowrap">
                      {row.pattern}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-200 max-w-xs">
                      {row.meaning}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300 text-[11px] max-w-xs">
                      {row.rule}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 max-w-sm">
                      {row.commonUsage}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => speakRomaji(row.pattern)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
                          title="Listen Pronunciation"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleCopyRow(row, idx)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
                          title="Copy Row"
                        >
                          {copiedIndex === idx ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
