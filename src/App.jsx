import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StrategySelector from './components/StrategySelector';
import AdvancedFilter from './components/AdvancedFilter';
import AccountsTable from './components/AccountsTable';

function App() {
  return (
    <div className="App">
      <div className="bg-[#020408] text-slate-300 antialiased selection:bg-blue-500/30 selection:text-blue-200 overflow-hidden h-screen flex">
        <Sidebar />
        
        <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#020408] to-[#020408]">
          <Header />
          
          <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar p-8">
            <StrategySelector />
            <AdvancedFilter />
            <AccountsTable />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;