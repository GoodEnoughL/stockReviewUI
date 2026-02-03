import React from 'react';
import { Star } from 'lucide-react';

const tableData = [
  {
    address: '0x0467sd099db9...',
    labels: ['₿', 'Ξ', '+2'],
    transactionCount: 1,
    volumeSwapped: '$1101.64',
    pnl: '$168.55',
    pnlColor: 'text-green-400',
    roi: '+5.00%',
    roiColor: 'text-green-400',
    investmentUseRate: '1.87',
    exposureTokenCount: 5,
    assetVolatility: 'Low',
    assetPopularity: 'Medium',
    starred: true
  },
  {
    address: '0x0467sd099db9...',
    labels: ['', ''],
    transactionCount: 2,
    volumeSwapped: '$1101.64',
    pnl: '$160.34',
    pnlColor: 'text-green-400',
    roi: '+8.00%',
    roiColor: 'text-green-400',
    investmentUseRate: '2.11',
    exposureTokenCount: 8,
    assetVolatility: 'Medium',
    assetPopularity: 'High',
    starred: false
  },
  {
    address: '0x0467sd099db9...',
    labels: [''],
    transactionCount: 3,
    volumeSwapped: '$1101.64',
    pnl: '$1101.64',
    pnlColor: 'text-green-400',
    roi: '+14.00%',
    roiColor: 'text-green-400',
    investmentUseRate: '3.27',
    exposureTokenCount: 14,
    assetVolatility: 'High',
    assetPopularity: 'High',
    starred: false
  },
  {
    address: '0x0467sd099db9...',
    labels: [],
    transactionCount: 4,
    volumeSwapped: '$1101.64',
    pnl: '$335.28',
    pnlColor: 'text-green-400',
    roi: '+3.00%',
    roiColor: 'text-blue-400',
    investmentUseRate: '0.88',
    exposureTokenCount: 3,
    assetVolatility: 'High',
    assetPopularity: 'Low',
    starred: true
  },
  {
    address: '0x0467sd099db9...',
    labels: ['', ''],
    transactionCount: 5,
    volumeSwapped: '$1101.64',
    pnl: '$2899.28',
    pnlColor: 'text-green-400',
    roi: '+12.00%',
    roiColor: 'text-green-400',
    investmentUseRate: '1.32',
    exposureTokenCount: 12,
    assetVolatility: 'Low',
    assetPopularity: 'Low',
    starred: false
  },
  {
    address: '0x0467sd099db9...',
    labels: [''],
    transactionCount: 6,
    volumeSwapped: '$1101.64',
    pnl: '$168.55',
    pnlColor: 'text-green-400',
    roi: '+2.00%',
    roiColor: 'text-blue-400',
    investmentUseRate: '1.87',
    exposureTokenCount: 5,
    assetVolatility: 'Medium',
    assetPopularity: 'Medium',
    starred: false
  }
];

const labelColors = ['bg-orange-500', 'bg-blue-500', 'bg-slate-700', 'bg-purple-500', 'bg-pink-500', 'bg-green-500', 'bg-indigo-500', 'bg-cyan-500', 'bg-teal-500'];

function AccountsTable() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-white">Available accounts</h3>
      </div>
      
      <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#050A14]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 text-[10px] uppercase tracking-wider text-slate-500">
              <th className="py-4 pl-6 pr-4 font-medium">Address (truncated)</th>
              <th className="py-4 px-4 font-medium">Labels</th>
              <th className="py-4 px-4 font-medium text-right">Transaction count</th>
              <th className="py-4 px-4 font-medium text-right">Volume swapped</th>
              <th className="py-4 px-4 font-medium text-right">P&amp;L</th>
              <th className="py-4 px-4 font-medium text-right">ROI</th>
              <th className="py-4 px-4 font-medium text-right">Investment use rate</th>
              <th className="py-4 px-4 font-medium text-right">Exposure token count</th>
              <th className="py-4 px-4 font-medium">Asset volatility</th>
              <th className="py-4 px-4 font-medium">Asset popularity</th>
              <th className="py-4 px-4 font-medium text-center w-16">
                <span className="sr-only">Add</span>
              </th>
            </tr>
          </thead>
          <tbody className="text-xs font-light text-slate-300 divide-y divide-white/5">
            {tableData.map((row, index) => (
              <tr key={index} className="hover:bg-white/[0.02] transition-colors group">
                <td className="py-3 pl-6 pr-4 text-blue-400 font-mono">{row.address}</td>
                <td className="py-3 px-4">
                  <div className="flex -space-x-1">
                    {row.labels.map((label, labelIndex) => (
                      <div 
                        key={labelIndex}
                        className={`w-5 h-5 rounded-full border border-[#050A14] flex items-center justify-center text-[8px] text-white ${labelColors[labelIndex % labelColors.length]}`}
                      >
                        {label}
                      </div>
                    ))}
                    {row.labels.length === 0 && (
                      <span className="text-slate-500 text-[10px]">No Label</span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 text-right">{row.transactionCount}</td>
                <td className="py-3 px-4 text-right">{row.volumeSwapped}</td>
                <td className={`py-3 px-4 text-right ${row.pnlColor}`}>{row.pnl}</td>
                <td className={`py-3 px-4 text-right ${row.roiColor}`}>{row.roi}</td>
                <td className="py-3 px-4 text-right">{row.investmentUseRate}</td>
                <td className="py-3 px-4 text-right">{row.exposureTokenCount}</td>
                <td className="py-3 px-4 text-slate-400">{row.assetVolatility}</td>
                <td className="py-3 px-4 text-slate-400">{row.assetPopularity}</td>
                <td className="py-3 px-4 text-center">
                  <Star 
                    className={`w-3.5 h-3.5 cursor-pointer ${
                      row.starred 
                        ? 'text-blue-500 fill-blue-500/20' 
                        : 'text-slate-600 hover:text-blue-500'
                    }`} 
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AccountsTable;