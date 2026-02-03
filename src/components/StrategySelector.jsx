import React from 'react';
import { Anchor, Bot, Wallet, BarChart2, Flame, ShieldCheck } from 'lucide-react';

const strategies = [
  {
    name: 'Whale',
    icon: Anchor,
    color: 'blue',
    description: 'Account with a lot of money, and high volume'
  },
  {
    name: 'Bot',
    icon: Bot,
    color: 'blue',
    description: 'Bot has high trading frequency',
    active: true
  },
  {
    name: 'Holder',
    icon: Wallet,
    color: 'purple',
    description: 'Holder invests and waits'
  },
  {
    name: 'Trader',
    icon: BarChart2,
    color: 'green',
    description: 'Someone with a high investment use rate'
  },
  {
    name: 'Risk prone',
    icon: Flame,
    color: 'red',
    description: 'Someone that takes risk'
  },
  {
    name: 'Risk averse',
    icon: ShieldCheck,
    color: 'teal',
    description: 'Someone that avoids risk'
  }
];

function StrategySelector() {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-400">Quickly define your investment strategy</h3>
      </div>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        {strategies.map((strategy, index) => (
          <div 
            key={index}
            className={`flex-shrink-0 w-44 p-4 rounded-xl border cursor-pointer transition-all group ${
              strategy.active 
                ? 'border-blue-500/50 bg-blue-900/10 relative shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                : 'border-white/5 bg-[#050A14] hover:border-white/10'
            }`}
          >
            {strategy.active && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-[#020408]"></div>
            )}
            
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 ${
              strategy.active 
                ? 'bg-blue-500 shadow-lg shadow-blue-500/40' 
                : `bg-${strategy.color}-900/20 group-hover:bg-${strategy.color}-900/30`
            }`}>
              {React.createElement(strategy.icon, {
                className: `w-4 h-4 ${strategy.active ? 'text-white' : `text-${strategy.color}-400`}`,
                strokeWidth: "1.5"
              })}
            </div>
            
            <div className={`text-sm font-medium ${
              strategy.active ? 'text-white' : 'text-slate-200'
            }`}>
              {strategy.name}
            </div>
            
            <div className={`text-[10px] mt-1 leading-tight ${
              strategy.active ? 'text-blue-200/70' : 'text-slate-500'
            }`}>
              {strategy.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StrategySelector;